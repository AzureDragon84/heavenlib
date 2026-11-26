"""Applying the master glossary to translations: tags, validation, rendering, staleness."""
from __future__ import annotations

import json
import re

CJK = re.compile(r"[\u3400-\u9fff]")
TAG_NORM = re.compile(r"\{+\s*(\d+)\s*\}+")
TAG = re.compile(r"\{\{(\d+)\}\}")


def normalize_tags(text):
    """Repairs harmless mangling such as {12}, {{ 12 }} or {{12}."""
    return TAG_NORM.sub(lambda m: "{{" + m.group(1) + "}}", text)


def render_tags(text, names, missing="[?]"):
    return TAG.sub(lambda m: names.get(int(m.group(1)), missing), text or "")


class GlossaryView:
    """What the translator and reader use: current terms for a novel, always read fresh."""

    def __init__(self, store, novel_id, max_terms=120):
        self.store, self.novel_id, self.max_terms = store, novel_id, max_terms

    def all_terms(self):
        return self.store.list_terms(self.novel_id)

    def names(self):
        return {t["id"]: t["en"] for t in self.all_terms()}

    def versions(self):
        return {t["id"]: t["main_version"] for t in self.all_terms()}

    def terms_for(self, text):
        """Only entries whose Chinese appears in this text; capped, locked and frequent first."""
        found = [(t, text.count(t["zh"])) for t in self.all_terms() if t["zh"] in text]
        if len(found) > self.max_terms:
            found.sort(key=lambda x: (x[0]["status"] != "locked", -x[1]))
            found = found[:self.max_terms]
        out = [dict(t, count=n) for t, n in found]
        out.sort(key=lambda t: -len(t["zh"]))
        return out

    def render(self, text):
        return render_tags(text, self.names())


def validate(text, terms, raw, mode):
    """Problems that justify falling back to the plain-English mode. Empty list = fine."""
    issues = []
    legend = {t["id"] for t in terms}
    if mode == "tags":
        bad = {int(i) for i in TAG.findall(text)} - legend
        if bad:
            issues.append(f"unknown tags {sorted(bad)}")
    left = len(CJK.findall(TAG.sub("", text)))
    if left > 5:
        issues.append(f"{left} Chinese characters left in the output")
    low = text.lower()
    missing = [t["zh"] for t in terms
               if raw.count(t["zh"]) >= 3 and ("{{" + str(t["id"]) + "}}") not in text and t["en"].lower() not in low]
    if missing:
        issues.append(f"frequent terms missing: {missing[:5]}")
    return issues


def chapter_update_reason(ch, terms):
    """Why a translated chapter (full row incl. raw_text) is behind the glossary, or '' if it is current."""
    if ch["status"] == "raw":
        return ""
    if ch["status"] == "translated":
        return "no glossary yet"
    used = {int(k): v for k, v in json.loads(ch["terms_used"] or "{}").items()}
    source = ch["raw_text"] + "\n" + ch["title_raw"]          # titles are translated with the glossary too
    cur = {t["id"]: t["main_version"] for t in terms if t["zh"] in source}
    new = set(cur) - set(used)
    if new:
        return f"{len(new)} new glossary term(s)"
    renamed = [i for i, v in used.items() if ch["glossary_mode"] == "plain" and i in cur and cur[i] != v]
    return f"{len(renamed)} term(s) renamed" if renamed else ""


def chapters_needing_update(lib, view):
    """Chapters that are behind the glossary: no glossary yet, a term appears that the translation was not
    made with, or (plain-mode only) a used term was renamed. Tag-mode chapters follow renames for free."""
    terms = view.all_terms()
    out = []
    for ch in lib.list_chapters(view.novel_id):
        if ch["status"] == "raw":
            continue
        full = lib.get_chapter_by_id(ch["id"]) if ch["status"] == "glossary" else ch
        reason = chapter_update_reason(full, terms)
        if reason:
            out.append({"id": ch["id"], "number": ch["number"], "reason": reason})
    return out


def view_chapter(lib, view, novel_id, number, rules=None):
    """Reader output: glossary tags become the CURRENT names, then the novel's replacement rules run."""
    from rules import apply_rules
    ch = lib.get_chapter(novel_id, number)
    if not ch:
        return None
    names = view.names() if ch["glossary_mode"] == "tags" or "{{" in ch["text_en"] + ch["title_en"] else {}
    title = render_tags(ch["title_en"], names) if names else ch["title_en"]
    text = render_tags(ch["text_en"], names) if names else ch["text_en"]
    if rules:
        title, text = apply_rules(title, rules), apply_rules(text, rules)
    ch["title_view"], ch["text_view"] = title, text
    return ch
