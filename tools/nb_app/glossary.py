"""Master glossary per novel, with a lock system and alternate names.

One master glossary per novel; every extraction batch merges into it.
Rules (the whole point of the lock system):
- A term's main English is assigned once. Later proposals for the same Chinese term can only add
  *alternates*; they never replace the main name on their own.
- status 'locked' = approved. Automation (extraction, LLM conflict resolution) can never touch a
  locked term's main name, type, gender or notes. Only a user action can change it.
- Any user edit locks the term automatically (user edits are never overwritten).
- Alternates carry a source, shown as a colour in the popup:
    glossary (green)  = names the glossary itself produced
    user     (black)  = names you added or picked
    machine  (blue)   = other renderings the model proposed in later batches
"""
from __future__ import annotations

import csv
import io
import re
import time

VALID_TYPES = ("character", "place", "skill", "item", "other")
SOURCE_COLOR = {"glossary": "green", "user": "black", "machine": "blue"}
SOURCE_ORDER = {"user": 0, "glossary": 1, "machine": 2}
STATUS_LABEL = {"auto": "Proposed", "locked": "Approved (locked)"}


class LockedError(RuntimeError):
    pass


def _clean(en):
    return re.sub(r"\s+", " ", (en or "").strip())[:120]


class GlossaryStore:
    def __init__(self, db):
        self.db = db

    # ------------------------------------------------------------------ novels
    def create_novel(self, title):
        with self.db.write() as c:
            return c.execute("INSERT INTO novels(title, created) VALUES(?,?)",
                             (title, time.time())).lastrowid

    # ------------------------------------------------------------------ reads
    def get(self, term_id):
        r = self.db.read().execute("SELECT * FROM glossary_terms WHERE id=?", (term_id,)).fetchone()
        return dict(r) if r else None

    def by_zh(self, novel_id, zh):
        r = self.db.read().execute("SELECT * FROM glossary_terms WHERE novel_id=? AND zh=?",
                                   (novel_id, zh)).fetchone()
        return dict(r) if r else None

    def list_terms(self, novel_id, search=None, status=None, type=None, conflicts_only=False):
        q, a = "SELECT * FROM glossary_terms WHERE novel_id=?", [novel_id]
        if search:
            q += " AND (zh LIKE ? OR en LIKE ? OR notes LIKE ?)"
            a += [f"%{search}%"] * 3
        if status:
            q += " AND status=?"
            a.append(status)
        if type:
            q += " AND type=?"
            a.append(type)
        if conflicts_only:
            q += " AND conflict=1"
        return [dict(r) for r in self.db.read().execute(q + " ORDER BY freq DESC, zh", a)]

    def known_zh(self, novel_id):
        return {r[0] for r in self.db.read().execute(
            "SELECT zh FROM glossary_terms WHERE novel_id=?", (novel_id,))}

    def rejected(self, novel_id):
        return {r[0] for r in self.db.read().execute(
            "SELECT zh FROM glossary_rejects WHERE novel_id=?", (novel_id,))}

    def variants(self, term_id):
        t = self.get(term_id)
        rows = [dict(r) for r in self.db.read().execute(
            "SELECT en, source, count FROM glossary_variants WHERE term_id=?", (term_id,))]
        for r in rows:
            r["is_main"] = bool(t) and r["en"].lower() == t["en"].lower()
            r["color"] = SOURCE_COLOR[r["source"]]
        rows.sort(key=lambda r: (not r["is_main"], SOURCE_ORDER[r["source"]], -r["count"], r["en"]))
        return rows

    def popup(self, novel_id, zh):
        """Everything the click-a-term popup needs: the Chinese term, status, and all names."""
        t = self.by_zh(novel_id, zh)
        if not t:
            return None
        return {"id": t["id"], "zh": t["zh"], "main": t["en"], "type": t["type"],
                "status": t["status"], "status_label": STATUS_LABEL[t["status"]],
                "conflict": bool(t["conflict"]), "variants": self.variants(t["id"])}

    def terms_in_text(self, novel_id, text, locked_only=False):
        """Glossary entries whose Chinese appears in this text (what Pass 2 injects), longest first."""
        out = []
        for t in self.list_terms(novel_id, status="locked" if locked_only else None):
            if t["zh"] in text:
                out.append({k: t[k] for k in ("id", "zh", "en", "type", "gender", "status")})
        out.sort(key=lambda t: -len(t["zh"]))
        return out

    def stats(self, novel_id):
        r = self.db.read()
        return {"total": r.execute("SELECT COUNT(*) FROM glossary_terms WHERE novel_id=?", (novel_id,)).fetchone()[0],
                "locked": r.execute("SELECT COUNT(*) FROM glossary_terms WHERE novel_id=? AND status='locked'", (novel_id,)).fetchone()[0],
                "conflicts": r.execute("SELECT COUNT(*) FROM glossary_terms WHERE novel_id=? AND conflict=1", (novel_id,)).fetchone()[0]}

    # ------------------------------------------------------------------ automation (never touches locked main names)
    @staticmethod
    def _bump(c, term_id, en, source, n=1):
        c.execute("INSERT INTO glossary_variants(term_id,en,source,count) VALUES(?,?,?,?) "
                  "ON CONFLICT(term_id,en) DO UPDATE SET count=count+?", (term_id, en, source, n, n))

    def upsert_proposal(self, novel_id, zh, en, type="other", gender="", notes="", freq=0):
        """Merge one extracted term into the master glossary.
        Returns: added | confirmed | variant | variant_locked | skipped."""
        zh, en = (zh or "").strip(), _clean(en)
        if not zh or not en:
            return "skipped"
        type = type if type in VALID_TYPES else "other"
        now = time.time()
        with self.db.write() as c:
            t = c.execute("SELECT * FROM glossary_terms WHERE novel_id=? AND zh=?", (novel_id, zh)).fetchone()
            if t is None:
                tid = c.execute(
                    "INSERT INTO glossary_terms(novel_id,zh,en,type,gender,notes,status,source,freq,created,updated)"
                    " VALUES(?,?,?,?,?,?,'auto','llm',?,?,?)",
                    (novel_id, zh, en, type, gender, notes, freq, now, now)).lastrowid
                self._bump(c, tid, en, "glossary")
                return "added"
            tid = t["id"]
            if t["status"] == "auto":       # fill blanks only; never overwrite
                if not t["gender"] and gender:
                    c.execute("UPDATE glossary_terms SET gender=? WHERE id=?", (gender, tid))
                if not t["notes"] and notes:
                    c.execute("UPDATE glossary_terms SET notes=? WHERE id=?", (notes, tid))
            if freq > t["freq"]:
                c.execute("UPDATE glossary_terms SET freq=? WHERE id=?", (freq, tid))
            if en.lower() == t["en"].lower():
                self._bump(c, tid, t["en"], "glossary", 1)
                return "confirmed"
            self._bump(c, tid, en, "machine")
            if t["status"] == "locked":
                return "variant_locked"
            rival = c.execute("SELECT count FROM glossary_variants WHERE term_id=? AND en=?", (tid, en)).fetchone()[0]
            main = c.execute("SELECT count FROM glossary_variants WHERE term_id=? AND en=?", (tid, t["en"])).fetchone()
            if rival >= 2 and rival > (main[0] if main else 0):
                c.execute("UPDATE glossary_terms SET conflict=1 WHERE id=?", (tid,))
            return "variant"

    def auto_set_main(self, term_id, en):
        """Automation (LLM conflict resolution) picking a main name. Refused for locked terms."""
        en = _clean(en)
        with self.db.write() as c:
            t = c.execute("SELECT * FROM glossary_terms WHERE id=?", (term_id,)).fetchone()
            if t is None:
                raise KeyError(term_id)
            if t["status"] == "locked":
                raise LockedError(f"{t['zh']} is locked")
            if en.lower() != t["en"].lower():
                self._bump(c, term_id, en, "machine", 0)
                c.execute("UPDATE glossary_terms SET en=?, main_version=main_version+1, conflict=0, updated=? WHERE id=?",
                          (en, time.time(), term_id))
            else:
                c.execute("UPDATE glossary_terms SET conflict=0 WHERE id=?", (term_id,))

    def reject(self, novel_id, zhs):
        with self.db.write() as c:
            c.executemany("INSERT OR IGNORE INTO glossary_rejects(novel_id,zh) VALUES(?,?)",
                          [(novel_id, z) for z in zhs])

    def batch_done(self, novel_id, key):
        return self.db.read().execute("SELECT 1 FROM glossary_batches WHERE novel_id=? AND batch_key=?",
                                      (novel_id, key)).fetchone() is not None

    def mark_batch(self, novel_id, key, n_terms):
        with self.db.write() as c:
            c.execute("INSERT OR REPLACE INTO glossary_batches VALUES(?,?,?,?)", (novel_id, key, time.time(), n_terms))

    # ------------------------------------------------------------------ user actions (these lock)
    def _set_main(self, c, tid, en, force_user=False):
        t = c.execute("SELECT en FROM glossary_terms WHERE id=?", (tid,)).fetchone()
        self._bump(c, tid, en, "user", 0)
        # a name the user picks counts as user-sourced even if it started as a model alternate
        if force_user:
            c.execute("UPDATE glossary_variants SET source='user' WHERE term_id=? AND en=?", (tid, en))
        else:
            c.execute("UPDATE glossary_variants SET source='user' WHERE term_id=? AND en=? AND source='machine'", (tid, en))
        if t["en"].lower() != en.lower():
            c.execute("UPDATE glossary_terms SET en=?, main_version=main_version+1 WHERE id=?", (en, tid))
            return True
        return False

    def add_user_term(self, novel_id, zh, en, type="other", notes="", gender=""):
        zh, en = (zh or "").strip(), _clean(en)
        if not zh or not en:
            raise ValueError("Chinese term and English are both required")
        type = type if type in VALID_TYPES else "other"
        now = time.time()
        with self.db.write() as c:
            t = c.execute("SELECT id FROM glossary_terms WHERE novel_id=? AND zh=?", (novel_id, zh)).fetchone()
            if t is None:
                tid = c.execute("INSERT INTO glossary_terms(novel_id,zh,en,type,gender,notes,status,source,created,updated)"
                                " VALUES(?,?,?,?,?,?,'locked','user',?,?)",
                                (novel_id, zh, en, type, gender, notes, now, now)).lastrowid
                self._bump(c, tid, en, "user")
            else:
                tid = t["id"]
                self._set_main(c, tid, en, force_user=True)
                c.execute("UPDATE glossary_terms SET type=?, notes=?, gender=?, status='locked', source='user',"
                          " conflict=0, updated=? WHERE id=?", (type, notes, gender, now, tid))
            c.execute("DELETE FROM glossary_rejects WHERE novel_id=? AND zh=?", (novel_id, zh))
            return tid

    def edit_term(self, term_id, en=None, type=None, notes=None, gender=None):
        """Any edit approves and locks the term. Returns True if the main English changed."""
        changed = False
        with self.db.write() as c:
            if en is not None and _clean(en):
                changed = self._set_main(c, term_id, _clean(en))
            for col, val in (("type", type if type in VALID_TYPES else None), ("notes", notes), ("gender", gender)):
                if val is not None:
                    c.execute(f"UPDATE glossary_terms SET {col}=? WHERE id=?", (val, term_id))
            c.execute("UPDATE glossary_terms SET status='locked', source='user', conflict=0, updated=? WHERE id=?",
                      (time.time(), term_id))
        return changed

    def set_main(self, term_id, en):
        """Pick one of the alternates (or a new name) as the main name; locks the term."""
        return self.edit_term(term_id, en=en)

    def add_variant(self, term_id, en):
        with self.db.write() as c:
            self._bump(c, term_id, _clean(en), "user", 1)

    def remove_variant(self, term_id, en):
        t = self.get(term_id)
        if t and t["en"].lower() == en.lower():
            raise ValueError("Can't remove the main name; pick another main name first")
        with self.db.write() as c:
            c.execute("DELETE FROM glossary_variants WHERE term_id=? AND en=?", (term_id, en))

    def lock(self, term_id):
        with self.db.write() as c:
            c.execute("UPDATE glossary_terms SET status='locked' WHERE id=?", (term_id,))

    def unlock(self, term_id):
        with self.db.write() as c:
            c.execute("UPDATE glossary_terms SET status='auto' WHERE id=?", (term_id,))

    def delete_term(self, term_id):
        """Deleting also stops extraction from proposing the term again."""
        t = self.get(term_id)
        if not t:
            return
        with self.db.write() as c:
            c.execute("DELETE FROM glossary_terms WHERE id=?", (term_id,))
            c.execute("INSERT OR IGNORE INTO glossary_rejects(novel_id,zh) VALUES(?,?)", (t["novel_id"], t["zh"]))

    # ------------------------------------------------------------------ conflicts
    def duplicate_english(self, novel_id):
        """Different Chinese terms that ended up with the same English name (e.g. two 'Zhao Hai')."""
        rows = self.db.read().execute(
            "SELECT lower(en) AS e, group_concat(zh, ' / ') AS zhs, COUNT(*) AS n FROM glossary_terms "
            "WHERE novel_id=? GROUP BY lower(en) HAVING n>1", (novel_id,))
        return [{"en": r["e"], "zh": r["zhs"], "n": r["n"]} for r in rows]

    # ------------------------------------------------------------------ CSV
    def export_csv(self, novel_id, path=None):
        buf = io.StringIO()
        w = csv.writer(buf)
        w.writerow(["zh", "en", "type", "status", "gender", "notes", "alternates"])
        for t in self.list_terms(novel_id):
            alts = "|".join(v["en"] for v in self.variants(t["id"]) if not v["is_main"])
            w.writerow([t["zh"], t["en"], t["type"], t["status"], t["gender"], t["notes"], alts])
        if path:
            with open(path, "w", encoding="utf-8-sig", newline="") as f:
                f.write(buf.getvalue())
        return buf.getvalue()

    def import_csv(self, novel_id, path_or_text):
        """Import is a user action: rows override existing entries and are locked unless status=auto."""
        text = path_or_text
        if "\n" not in text and len(text) < 500:
            with open(text, encoding="utf-8-sig") as f:
                text = f.read()
        n = 0
        for row in csv.DictReader(io.StringIO(text.lstrip("\ufeff"))):
            zh, en = (row.get("zh") or "").strip(), (row.get("en") or "").strip()
            if not zh or not en:
                continue
            tid = self.add_user_term(novel_id, zh, en, (row.get("type") or "other").strip(),
                                     row.get("notes") or "", row.get("gender") or "")
            for alt in (row.get("alternates") or "").split("|"):
                if alt.strip():
                    self.add_variant(tid, alt)
            if (row.get("status") or "").strip() == "auto":
                self.unlock(tid)
            n += 1
        return n
