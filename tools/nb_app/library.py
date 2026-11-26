"""Novels and chapters in SQLite, plus the hash-based translation cache."""
from __future__ import annotations

import json
import time

STATUS_ORDER = {"raw": 0, "translated": 1, "glossary": 2}
STATUS_LABEL = {"raw": "Raw", "translated": "Translated", "glossary": "Translated with glossary"}


class SqliteCache:
    """Same get/set API as translate.DictCache, but persistent (survives disconnects)."""
    def __init__(self, db):
        self.db = db

    def get(self, key):
        r = self.db.read().execute("SELECT response FROM translation_cache WHERE hash=?", (key,)).fetchone()
        return r[0] if r else None

    def set(self, key, value):
        with self.db.write() as c:
            c.execute("INSERT OR REPLACE INTO translation_cache VALUES(?,?,?)", (key, value, time.time()))


class Library:
    def __init__(self, db):
        self.db = db

    # ---------------------------------------------------------------- novels
    def create_novel(self, title):
        with self.db.write() as c:
            return c.execute("INSERT INTO novels(title, created) VALUES(?,?)", (title, time.time())).lastrowid

    def list_novels(self):
        return [dict(r) for r in self.db.read().execute(
            "SELECT n.id, n.title, COUNT(c.id) AS chapters FROM novels n "
            "LEFT JOIN chapters c ON c.novel_id=n.id GROUP BY n.id ORDER BY n.id")]

    def find_novel(self, title):
        r = self.db.read().execute("SELECT id FROM novels WHERE title=?", (title,)).fetchone()
        return r[0] if r else None

    def get_or_create_novel(self, title):
        return self.find_novel(title) or self.create_novel(title)

    def get_setting(self, novel_id, key, default=None):
        r = self.db.read().execute("SELECT value FROM novel_settings WHERE novel_id=? AND key=?", (novel_id, key)).fetchone()
        return r[0] if r else default

    def set_setting(self, novel_id, key, value):
        with self.db.write() as c:
            c.execute("INSERT OR REPLACE INTO novel_settings VALUES(?,?,?)", (novel_id, key, str(value)))

    # ---------------------------------------------------------------- chapters
    def next_number(self, novel_id):
        r = self.db.read().execute("SELECT COALESCE(MAX(number),0) FROM chapters WHERE novel_id=?", (novel_id,)).fetchone()
        return r[0] + 1

    def add_chapters(self, novel_id, items):
        """items: [{'number','title','text'}]. Existing numbers are skipped, so re-importing is safe.
        One transaction. Returns (added, skipped)."""
        added = skipped = 0
        with self.db.write() as c:
            for it in items:
                cur = c.execute(
                    "INSERT OR IGNORE INTO chapters(novel_id,number,title_raw,raw_text,updated) VALUES(?,?,?,?,?)",
                    (novel_id, int(it["number"]), it.get("title", ""), it["text"], time.time()))
                if cur.rowcount:
                    added += 1
                else:
                    skipped += 1
        return added, skipped

    def list_chapters(self, novel_id, status=None):
        q, a = ("SELECT id, number, title_raw, title_en, status, model, error, "
                "length(raw_text) AS raw_len FROM chapters WHERE novel_id=?"), [novel_id]
        if status:
            q += " AND status=?"
            a.append(status)
        return [dict(r) for r in self.db.read().execute(q + " ORDER BY number", a)]

    def get_chapter(self, novel_id, number):
        r = self.db.read().execute("SELECT * FROM chapters WHERE novel_id=? AND number=?", (novel_id, number)).fetchone()
        return dict(r) if r else None

    def get_chapter_by_id(self, chapter_id):
        r = self.db.read().execute("SELECT * FROM chapters WHERE id=?", (chapter_id,)).fetchone()
        return dict(r) if r else None

    def pending(self, novel_id, target="translated"):
        """Chapter ids below the target status, in reading order (includes ones that errored)."""
        need = STATUS_ORDER[target]
        return [r["id"] for r in self.db.read().execute(
            "SELECT id, status FROM chapters WHERE novel_id=? ORDER BY number", (novel_id,))
            if STATUS_ORDER[r["status"]] < need]

    def save_translation(self, chapter_id, title_en, text_en, status="translated", model="",
                         mode="", terms_used=None, warn=""):
        with self.db.write() as c:
            c.execute("UPDATE chapters SET title_en=?, text_en=?, status=?, model=?, error='', glossary_mode=?,"
                      " terms_used=?, warn=?, updated=? WHERE id=?",
                      (title_en or "", text_en, status, model, mode, json.dumps(terms_used or {}), warn[:300],
                       time.time(), chapter_id))

    def raw_chapters(self, novel_id):
        """[(number, title + raw text)] in reading order, for the free local glossary pass (titles hold names too)."""
        return [(r[0], (r[1] + "\n" + r[2]).strip()) for r in self.db.read().execute(
            "SELECT number, title_raw, raw_text FROM chapters WHERE novel_id=? ORDER BY number", (novel_id,))]

    def mark_error(self, chapter_id, message):
        with self.db.write() as c:
            c.execute("UPDATE chapters SET error=?, updated=? WHERE id=?", (message[:300], time.time(), chapter_id))

    def counts(self, novel_id):
        d = {"raw": 0, "translated": 0, "glossary": 0, "errors": 0}
        for r in self.db.read().execute(
                "SELECT status, COUNT(*) n, SUM(error<>'') e FROM chapters WHERE novel_id=? GROUP BY status", (novel_id,)):
            d[r["status"]] = r["n"]
            d["errors"] += r["e"] or 0
        d["total"] = d["raw"] + d["translated"] + d["glossary"]
        return d
