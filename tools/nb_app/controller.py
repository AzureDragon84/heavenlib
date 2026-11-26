"""All app logic the UI calls. No gradio here, so everything is testable offline."""
from __future__ import annotations

import json
import shutil
import threading
from pathlib import Path

import config
import extract_glossary as eg
import importers
from db import Database
from glossary import GlossaryStore, VALID_TYPES
from exporter import export_novel
from glossary_apply import GlossaryView, chapter_update_reason, chapters_needing_update, view_chapter
from library import STATUS_LABEL, Library, SqliteCache
from gemini_http import GeminiBackend
from llm_pool import Pool
from rules import RuleStore, apply_rules
from runner import TranslateRunner
import ui_format as fmt

DEFAULTS = {"censor": "0", "workers": "0", "batch_size": "10", "min_freq": "5"}


class GlossaryJob:
    def __init__(self):
        self.thread, self.stop_ev = None, threading.Event()
        self.state = {"running": False, "batch": 0, "total": 0, "stats": None, "error": "", "log": []}

    def log(self, *a):
        self.state["log"] = (self.state["log"] + [" ".join(map(str, a))])[-30:]


class App:
    def __init__(self, root=None, backend=None):
        self.root, self.backend = root, backend
        self.P = config.paths(root)
        self.resolve = config.make_resolver(root)
        self.db = Database(self.P["db"])
        self.lib, self.store = Library(self.db), GlossaryStore(self.db)
        self.cache, self.rules = SqliteCache(self.db), RuleStore(self.db)
        self.pool = self.runner = None
        self.gjob = GlossaryJob()
        novels = self.lib.list_novels()
        self.novel_id = novels[-1]["id"] if novels else None
        self.rebuild_pool()

    # ------------------------------------------------------------------ pool / keys / limits
    def busy(self):
        return bool((self.runner and self.runner.running) or self.gjob.state["running"])

    def rebuild_pool(self):
        if self.busy():
            return "Stop the running job first."
        cfgp = self.P["pool_config"]
        if not cfgp.exists():
            shutil.copy(Path(__file__).with_name("pool_config.sample.json"), cfgp)
            config.sync_pool_config(self.root)
        self.pool = Pool(json.loads(cfgp.read_text(encoding="utf-8")), self.backend or GeminiBackend(),
                         self.resolve, state_path=self.P["pool_state"])
        return "Pool loaded."

    def add_keys(self, text):
        r = config.add_keys(text, self.root)
        msg = self.rebuild_pool()
        return f"Added {len(r['added'])}, duplicates {r['duplicates']}, invalid {r['invalid']}. Keys saved: {len(r['names'])}. {msg}"

    def limits_rows(self):
        return [[m["model"], m["rpm"], m["tpm"], m["rpd"]] for m in self.pool.export_config()["models"]]

    def apply_limits(self, rows):
        for r in rows:
            model, rpm, tpm, rpd = r[0], r[1], r[2], r[3]
            if model and all(str(x).strip() not in ("", "nan") for x in (rpm, tpm, rpd)):
                self.pool.update_limits(model, int(float(rpm)), int(float(tpm)), int(float(rpd)))
        config.save_pool_config(self.pool.export_config(), self.root)
        return "Limits applied and saved to Drive."

    # ------------------------------------------------------------------ novels / settings
    def novels(self):
        return [(f"{n['title']} ({n['chapters']} ch)", n["id"]) for n in self.lib.list_novels()]

    def new_novel(self, title):
        title = (title or "").strip()
        if not title:
            return "Enter a title."
        self.novel_id = self.lib.get_or_create_novel(title)
        return f"Selected '{title}'."

    def select_novel(self, novel_id):
        self.novel_id = int(novel_id) if novel_id else None

    def get_settings(self):
        s = {k: self.lib.get_setting(self.novel_id, k, d) if self.novel_id else d for k, d in DEFAULTS.items()}
        return {"censor": s["censor"] == "1", "workers": int(s["workers"]),
                "batch_size": int(s["batch_size"]), "min_freq": int(s["min_freq"])}

    def save_settings(self, censor, workers, batch_size, min_freq):
        if not self.novel_id:
            return "Select a novel first."
        for k, v in (("censor", "1" if censor else "0"), ("workers", int(workers or 0)),
                     ("batch_size", max(1, int(batch_size or 10))), ("min_freq", max(1, int(min_freq or 5)))):
            self.lib.set_setting(self.novel_id, k, v)
        return "Settings saved (censorship applies to the next translation run)."

    # ------------------------------------------------------------------ import
    def import_text(self, text):
        if not self.novel_id:
            return "Select or create a novel first."
        a, s = importers.import_paste(self.lib, self.novel_id, text or "")
        return f"Imported {a} chapters ({s} already present)."

    def import_files(self, paths):
        if not self.novel_id:
            return "Select or create a novel first."
        a = s = 0
        for p in paths or []:
            p = p if isinstance(p, str) else p.name
            x, y = (importers.import_epub if p.lower().endswith(".epub")
                    else lambda l, n, q: importers.import_txt_files(l, n, [q]))(self.lib, self.novel_id, p)
            a, s = a + x, s + y
        return f"Imported {a} chapters ({s} already present)."

    def import_folder(self, folder):
        if not self.novel_id:
            return "Select or create a novel first."
        a, s = importers.import_folder(self.lib, self.novel_id, folder)
        return f"Imported {a} chapters ({s} already present)."

    # ------------------------------------------------------------------ translate
    def start(self, mode="glossary-first", refresh=False):
        if not self.novel_id:
            return "Select or create a novel first."
        if self.busy():
            return "A job is already running."
        s = self.get_settings()
        view = GlossaryView(self.store, self.novel_id) if str(mode).startswith("glossary") else None
        self.runner = TranslateRunner(self.pool, self.lib, self.cache, self.novel_id, workers=s["workers"] or None,
                                      censor=s["censor"], glossary=view)
        self.runner.start(refresh=bool(refresh))
        return "Started. Press Start again any time to resume what's left."

    def stop(self):
        if self.runner:
            self.runner.stop()
        self.gjob.stop_ev.set()
        return "Stop requested."

    def dashboard(self):
        c = self.lib.counts(self.novel_id) if self.novel_id else {"total": 0, "raw": 0, "translated": 0, "glossary": 0, "errors": 0}
        ps = self.pool.status()
        units = [[u["model"], u["project"], u["state"], f"{u['used_today']}/{u['rpd']}", u["free_rpm"], u["free_tpm"], u["errors"]]
                 for u in ps["units"]]
        keys = [[k["model"], k["key"], k["calls_today"], k["tokens_in"], k["tokens_out"]] for k in ps["keys"]]
        log = (self.runner.status()["log"] if self.runner else []) + ps["log"][-15:] + self.gjob.state["log"][-5:]
        running = bool(self.runner and self.runner.running)
        head = ("RUNNING" if running else "idle") + (f" · working on {self.runner.status()['current_chapters']}" if running else "")
        if ps["paused_until"]:
            head += " · ALL QUOTA USED, paused until reset"
        return fmt.progress_html(c), head, units, keys, "\n".join(log[-40:])

    def chapters_table(self):
        if not self.novel_id:
            return []
        return [[c["number"], c["title_en"] or c["title_raw"], c["status"], c["model"], c["error"]]
                for c in self.lib.list_chapters(self.novel_id)]

    def behind(self):
        if not self.novel_id:
            return []
        return chapters_needing_update(self.lib, GlossaryView(self.store, self.novel_id))

    # ------------------------------------------------------------------ glossary
    def glossary_rows(self, search="", status="All", typ="All"):
        if not self.novel_id:
            return []
        terms = self.store.list_terms(
            self.novel_id, search or None,
            {"Proposed": "auto", "Locked": "locked"}.get(status), None if typ in ("All", None, "") else typ,
            conflicts_only=(status == "Conflicts"))
        alts = {t["id"]: max(0, len(self.store.variants(t["id"])) - 1) for t in terms}
        return fmt.glossary_rows(terms, alts)

    def term_popup(self, term_id):
        t = self.store.get(int(term_id)) if term_id not in (None, "") else None
        return fmt.popup_html(self.store.popup(t["novel_id"], t["zh"]) if t else None), t

    def term_variants(self, term_id):
        return [v["en"] for v in self.store.variants(int(term_id))]

    def save_term(self, term_id, zh, en, typ, gender, notes):
        if term_id not in (None, "", 0):
            self.store.edit_term(int(term_id), en=en, type=typ, notes=notes, gender=gender)
            return "Saved and locked."
        self.store.add_user_term(self.novel_id, zh, en, typ, notes, gender)
        return "Term added (locked)."

    def term_action(self, term_id, action, value=""):
        tid = int(term_id)
        if action == "lock":
            self.store.lock(tid)
        elif action == "unlock":
            self.store.unlock(tid)
        elif action == "delete":
            self.store.delete_term(tid)
        elif action == "main":
            self.store.set_main(tid, value)
        elif action == "alt":
            self.store.add_variant(tid, value)
        return f"{action}: done."

    def export_glossary(self):
        path = self.P["root"] / "glossary.csv"
        self.store.export_csv(self.novel_id, path)
        return str(path)

    def import_glossary(self, path):
        path = path if isinstance(path, str) else path.name
        return f"Imported {self.store.import_csv(self.novel_id, path)} terms (locked)."

    def build_glossary(self):
        if self.busy():
            return "A job is already running."
        s = self.get_settings()
        st = self.gjob.state
        self.gjob.stop_ev.clear()
        st.update(running=True, batch=0, total=0, stats=None, error="")

        def run():
            try:
                st["stats"] = eg.build_glossary(
                    self.pool, self.store, self.novel_id, self.lib.raw_chapters(self.novel_id),
                    batch_size=s["batch_size"], min_freq=s["min_freq"], cache=self.cache, stop=self.gjob.stop_ev,
                    progress=lambda i, n: st.update(batch=i, total=n), log=self.gjob.log)
            except Exception as e:
                st["error"] = f"{type(e).__name__}: {e}"
            finally:
                st["running"] = False
        self.gjob.thread = threading.Thread(target=run, daemon=True)
        self.gjob.thread.start()
        return "Glossary build started (resumable)."

    def glossary_job_text(self):
        st = self.gjob.state
        base = (f"building: batch {st['batch']}/{st['total']}" if st["running"] else "idle")
        return f"{base} | {st['stats'] or ''} {('ERROR ' + st['error']) if st['error'] else ''} | " + str(self.store.stats(self.novel_id)) if self.novel_id else "no novel"

    # ------------------------------------------------------------------ replacement rules
    def rules_rows(self):
        if not self.novel_id:
            return []
        return [[r["id"], r["find"], r["replace"], bool(r["is_regex"]), bool(r["ignore_case"]), bool(r["enabled"])]
                for r in self.rules.list(self.novel_id)]

    def add_rule(self, find, replace, is_regex, ignore_case):
        try:
            self.rules.add(self.novel_id, find, replace or "", bool(is_regex), bool(ignore_case))
            return "Rule added."
        except ValueError as e:
            return str(e)

    def rule_action(self, rule_id, action):
        rid = int(rule_id)
        if action == "delete":
            self.rules.delete(rid)
        elif action in ("enable", "disable"):
            self.rules.update(rid, enabled=(action == "enable"))
        elif action in ("up", "down"):
            self.rules.move(rid, -1 if action == "up" else 1)
        return f"{action}: done."

    def test_rules(self, sample):
        return apply_rules(sample or "", self.rules.list(self.novel_id, enabled_only=True)) if self.novel_id else sample

    # ------------------------------------------------------------------ reader support (stage 5 builds on this)
    def chapter_view(self, number):
        return view_chapter(self.lib, GlossaryView(self.store, self.novel_id), self.novel_id, int(number),
                            self.rules.list(self.novel_id, enabled_only=True))

    # ------------------------------------------------------------------ reader
    def novel_title(self):
        return next((n["title"] for n in self.lib.list_novels() if n["id"] == self.novel_id), "novel")

    def reader_choices(self):
        if not self.novel_id:
            return []
        return [(f"{c['number']}. {c['title_en'] or c['title_raw'] or ''}".strip() + ("" if c["status"] != "raw" else "  (raw)"),
                 c["number"]) for c in self.lib.list_chapters(self.novel_id)]

    def reader_prefs(self):
        g = (lambda k, d: self.lib.get_setting(self.novel_id, k, d)) if self.novel_id else (lambda k, d: d)
        return {"font": int(g("font", "20")), "dark": g("dark", "0") == "1", "last": int(g("last_read", "0"))}

    def save_reader_prefs(self, font, dark):
        if self.novel_id:
            self.lib.set_setting(self.novel_id, "font", int(font))
            self.lib.set_setting(self.novel_id, "dark", "1" if dark else "0")

    def neighbor(self, number, delta):
        nums = [c["number"] for c in self.lib.list_chapters(self.novel_id)] if self.novel_id else []
        if not nums:
            return None
        if number not in nums:
            return nums[0]
        return nums[max(0, min(len(nums) - 1, nums.index(number) + int(delta)))]

    def reader_page(self, number, font=20, dark=False):
        """-> (html, status line, terms-in-this-chapter rows). Tags show CURRENT names; rules are applied."""
        if not self.novel_id or number in (None, ""):
            return fmt.reader_html("", "Pick a chapter.", font, dark), "", []
        number = int(number)
        ch = self.chapter_view(number)
        if not ch:
            return fmt.reader_html("", "Chapter not found.", font, dark), "", []
        self.lib.set_setting(self.novel_id, "last_read", number)
        terms = self.store.list_terms(self.novel_id)
        reason = chapter_update_reason(ch, terms)
        raw = ch["status"] == "raw"
        bits = [f"Chapter {number}", STATUS_LABEL[ch["status"]]]
        if ch["glossary_mode"]:
            bits.append(f"names: {ch['glossary_mode']}")
        if ch["model"]:
            bits.append(ch["model"])
        status = " · ".join(bits)
        if ch["error"]:
            status += f"  ⚠ last error: {ch['error']}"
        if ch["warn"]:
            status += f"  ⚠ {ch['warn']}"
        notice = ""
        if raw:
            notice = "Not translated yet - showing the raw text."
        elif reason:
            notice = f"Behind the glossary ({reason}). Re-translate this chapter to apply it."
        title = ch["title_raw"] if raw else (ch["title_view"] or ch["title_raw"])
        text = ch["raw_text"] if raw else ch["text_view"]
        rows = [[t["id"], t["zh"], t["en"], "locked" if t["status"] == "locked" else "proposed"]
                for t in self.store.terms_in_text(self.novel_id, ch["raw_text"] + "\n" + ch["title_raw"])]
        return fmt.reader_html(title, text, font, dark, notice), status, rows

    def retranslate(self, number):
        """Re-translate exactly one chapter with the current glossary, ignoring the cache."""
        if not self.novel_id or number in (None, ""):
            return "Pick a chapter first."
        if self.busy():
            return "A job is already running; wait for it or press Stop."
        s = self.get_settings()
        self.runner = TranslateRunner(self.pool, self.lib, self.cache, self.novel_id, workers=1, censor=s["censor"],
                                      glossary=GlossaryView(self.store, self.novel_id))
        self.runner.start(only=[int(number)])
        return f"Re-translating chapter {int(number)}… press Reload in a moment."

    # ------------------------------------------------------------------ export
    def export(self, kind, start, end, author):
        if not self.novel_id:
            return None, "Select a novel first."
        try:
            path, n = export_novel(self.lib, GlossaryView(self.store, self.novel_id), self.rules.list(self.novel_id, enabled_only=True),
                                   self.novel_id, self.novel_title(), self.P["exports"], str(kind).lower(), author or "",
                                   int(start) or None if start else None, int(end) or None if end else None)
            return path, f"Exported {n} chapters to {path}"
        except ValueError as e:
            return None, str(e)
