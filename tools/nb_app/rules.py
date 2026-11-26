"""Per-novel text replacement rules, applied AFTER translation (at read/export time, so edits are instant)."""
from __future__ import annotations

import re


def apply_rules(text, rules):
    """rules: dicts with find, replace, is_regex, ignore_case, enabled; applied in order."""
    for r in rules:
        if not r.get("enabled", 1) or not r["find"]:
            continue
        flags = re.I if r.get("ignore_case") else 0
        try:
            if r.get("is_regex"):
                text = re.sub(r["find"], r["replace"], text, flags=flags)
            else:
                rep = r["replace"]
                text = re.sub(re.escape(r["find"]), lambda m: rep, text, flags=flags)
        except re.error:
            continue
    return text


class RuleStore:
    def __init__(self, db):
        self.db = db

    def list(self, novel_id, enabled_only=False):
        q = "SELECT * FROM replace_rules WHERE novel_id=?" + (" AND enabled=1" if enabled_only else "")
        return [dict(r) for r in self.db.read().execute(q + " ORDER BY position, id", (novel_id,))]

    @staticmethod
    def _check(find, is_regex):
        if not find:
            raise ValueError("'Find' can't be empty")
        if is_regex:
            try:
                re.compile(find)
            except re.error as e:
                raise ValueError(f"Invalid regex: {e}")

    def add(self, novel_id, find, replace="", is_regex=False, ignore_case=False):
        self._check(find, is_regex)
        with self.db.write() as c:
            pos = c.execute("SELECT COALESCE(MAX(position),0)+1 FROM replace_rules WHERE novel_id=?", (novel_id,)).fetchone()[0]
            return c.execute("INSERT INTO replace_rules(novel_id,find,replace,is_regex,ignore_case,position) VALUES(?,?,?,?,?,?)",
                             (novel_id, find, replace, int(is_regex), int(ignore_case), pos)).lastrowid

    def update(self, rule_id, find=None, replace=None, is_regex=None, ignore_case=None, enabled=None):
        cur = self.db.read().execute("SELECT * FROM replace_rules WHERE id=?", (rule_id,)).fetchone()
        if cur is None:
            raise KeyError(rule_id)
        new = {"find": cur["find"] if find is None else find, "replace": cur["replace"] if replace is None else replace,
               "is_regex": cur["is_regex"] if is_regex is None else int(is_regex),
               "ignore_case": cur["ignore_case"] if ignore_case is None else int(ignore_case),
               "enabled": cur["enabled"] if enabled is None else int(enabled)}
        self._check(new["find"], new["is_regex"])
        with self.db.write() as c:
            c.execute("UPDATE replace_rules SET find=?, replace=?, is_regex=?, ignore_case=?, enabled=? WHERE id=?",
                      (new["find"], new["replace"], new["is_regex"], new["ignore_case"], new["enabled"], rule_id))

    def delete(self, rule_id):
        with self.db.write() as c:
            c.execute("DELETE FROM replace_rules WHERE id=?", (rule_id,))

    def move(self, rule_id, delta):
        """delta -1 = earlier, +1 = later (order matters: rules run top to bottom)."""
        r = self.db.read().execute("SELECT novel_id FROM replace_rules WHERE id=?", (rule_id,)).fetchone()
        if not r:
            return
        rules = self.list(r[0])
        ids = [x["id"] for x in rules]
        i = ids.index(rule_id)
        j = i + delta
        if 0 <= j < len(ids):
            ids[i], ids[j] = ids[j], ids[i]
            with self.db.write() as c:
                for pos, rid in enumerate(ids, 1):
                    c.execute("UPDATE replace_rules SET position=? WHERE id=?", (pos, rid))
