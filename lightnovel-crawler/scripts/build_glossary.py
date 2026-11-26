#!/usr/bin/env python3
"""Build a translation glossary from exported chapters, before translating.

A chapter-by-chapter translator only learns names as it goes, so a sect named in
chapter 5 can still be rendered three ways in chapter 1. This settles the names
first: it scans the book locally for candidate terms, asks Gemini for one
English rendering of each, and writes `{chinese: english}` to a JSON file the
translator can load as its glossary.

It reads the export written by `scripts/export_for_translator.py`, so lncrawl
stays a crawler and the glossary lives with the translator rather than inside
the crawler.

    python scripts/export_for_translator.py <novel> -o exports
    GEMINI_API_KEY=... python scripts/build_glossary.py exports/<novel>.json

Keys are read from GEMINI_API_KEY (one key), GEMINI_KEYS (comma-separated) or
--keys-file; nothing prints a key. Re-running is safe: terms already in the
output file are skipped.
"""

from __future__ import annotations

import argparse
import json
from pathlib import Path
import re
import sys

from gemini_client import ChatError, Gemini, add_key_args, pipeline_settings, read_keys

CJK_TEXT = re.compile(r"[\u3400-\u9fff]")
CJK_RUN = re.compile(r"[\u4e00-\u9fff]+")
BRACKET_RE = re.compile(r"[【《]([^】》\n]{2,16})[】》]")
# "第1章", "第二百零三节": the marker repeats on every chapter and is never a
# name. Only the marker goes, so a chapter that opens with "第一章 青云宗…" keeps
# its text (and a name in the title still counts).
HEADING_MARK = re.compile(r"第[0-9零一二三四五六七八九十百千万两]+[章节回卷]")

# Characters that never start or end a name, so grams touching them are cuts.
STOP_EDGE = set("的了是在我你他她它们这那有不就也都和与着过吗呢吧啊之而但把被让对从向给说道")

SYSTEM = (
    "You are an expert Chinese-to-English web novel translator building a "
    "consistent translation glossary. Answer in the exact compact format "
    "requested, with no commentary."
)

PROMPT = """Below are candidate terms found automatically in a Chinese web novel.
Keep a candidate only if it is a character name, place, sect/organization, skill/technique, item, title/rank, or a recurring invented term. Omit ordinary words, word fragments and bad cuts.

KNOWN GLOSSARY (already decided; reuse these renderings for any part of a term, never change them):
{known}

CANDIDATES (id | term | count | context snippets):
{cands}

Rules:
- Personal names: pinyin, family name first (e.g. Li Wei). Do not translate their meaning.
- Techniques, items, ranks, titles: natural English in Title Case.
- Sects, places, realms: translate clear phrases, otherwise pinyin. Keep suffixes consistent with KNOWN.

Output one line per KEPT term, tab-separated: id<TAB>English
Omit rejected candidates. If nothing is kept, output NONE."""


# ------------------------------------------------------------------ candidates


def find_candidates(
    texts: list[str],
    known=(),
    *,
    min_freq: int = 3,
    max_candidates: int = 800,
) -> list[dict]:
    """Candidate terms from the whole book, in first-appearance order.

    A name that is bracketed (`【青云宗】`) counts as `min_freq` appearances,
    since the author is marking it as a term. Frequent 2-4 character runs fill
    in the rest; a run contained in a longer run of nearly the same count is a
    cut of that longer term and is dropped.
    """
    counts: dict[str, int] = {}
    first: dict[str, int] = {}

    for index, text in enumerate(texts):
        text = HEADING_MARK.sub(" ", text)

        for match in BRACKET_RE.finditer(text):
            term = match.group(1)
            counts[term] = counts.get(term, 0) + min_freq
            first.setdefault(term, index)

        for run in CJK_RUN.findall(text):
            size = len(run)
            for width in (2, 3, 4):
                if size < width:
                    break
                for start in range(size - width + 1):
                    gram = run[start : start + width]
                    if gram[0] in STOP_EDGE or gram[-1] in STOP_EDGE:
                        continue
                    counts[gram] = counts.get(gram, 0) + 1
                    first.setdefault(gram, index)

    kept = {term: n for term, n in counts.items() if n >= min_freq and term not in known}
    dropped = set()
    by_length = sorted(kept, key=len, reverse=True)
    for short in by_length:
        for long in by_length:
            if len(long) <= len(short):
                break
            if short in long and kept[long] >= 0.9 * kept[short]:
                dropped.add(short)
                break

    ranked = [(t, n) for t, n in kept.items() if t not in dropped]
    ranked.sort(key=lambda item: (first[item[0]], -item[1]))
    ranked = ranked[:max_candidates]

    snippets: dict[str, list[str]] = {term: [] for term, _ in ranked}
    for text in texts:
        for term in snippets:
            if len(snippets[term]) >= 2:
                continue
            position = text.find(term)
            if position < 0:
                continue
            window = text[max(0, position - 24) : position + len(term) + 24]
            window = " ".join(window.split())
            if window and window not in snippets[term]:
                snippets[term].append(window)

    return [
        {"zh": term, "freq": freq, "first": first[term], "snips": snippets[term]}
        for term, freq in ranked
    ]


def make_batches(candidates: list[dict], *, window: int = 10, per_request: int = 150) -> list[dict]:
    """Group by the chapter a term first appears in, so early names settle first."""
    groups: dict[int, list[dict]] = {}
    for candidate in candidates:
        groups.setdefault(candidate["first"] // max(1, window), []).append(candidate)
    batches = []
    for key in sorted(groups):
        items = groups[key]
        for part in range(0, len(items), per_request):
            batches.append({"cands": items[part : part + per_request]})
    return batches


def parse_tsv(text: str, valid_ids) -> dict[int, str]:
    """`{id: english}` from a reply that may also carry prose or fences."""
    allowed = set(valid_ids)
    picked: dict[int, str] = {}
    for line in (text or "").replace("```", "").splitlines():
        line = line.strip()
        if not line or line.upper() == "NONE":
            continue
        parts = [p.strip() for p in (line.split("\t") if "\t" in line else line.split("|"))]
        if len(parts) < 2 or not parts[0].isdigit():
            continue
        index = int(parts[0])
        if index in allowed and parts[1] and len(parts[1]) <= 80:
            picked[index] = parts[1]
    return picked


def known_lines(known: dict[str, str], candidates: list[dict], cap: int = 60) -> str:
    blob = "".join(c["zh"] + "".join(c["snips"]) for c in candidates)
    lines = [f"{zh}={en}" for zh, en in known.items() if zh in blob]
    return "\n".join(lines[:cap]) or "(none yet)"


# ----------------------------------------------------------------------- build


def load_chapters(path: Path) -> list[str]:
    data = json.loads(path.read_text(encoding="utf-8"))
    chapters = sorted(data.get("chapters") or [], key=lambda c: c.get("number") or 0)
    return [c.get("text") or "" for c in chapters if (c.get("text") or "").strip()]


def build(
    chapters: list[str],
    known: dict[str, str],
    chat: Gemini,
    *,
    min_freq: int = 3,
    batch_size: int = 10,
    max_candidates: int = 800,
    max_terms: int = 400,
) -> dict[str, int]:
    """Scan, ask, merge. Returns stats; `known` is updated in place."""
    before = len(known)
    stats = {"chapters": len(chapters), "known": before, "candidates": 0, "batches": 0, "added": 0}
    room = max(0, max_terms - before)
    if not room:
        return stats

    candidates = find_candidates(
        chapters, known, min_freq=min_freq, max_candidates=min(max_candidates, room * 3)
    )
    batches = make_batches(candidates, window=batch_size)
    stats["candidates"] = len(candidates)
    stats["batches"] = len(batches)

    for index, batch in enumerate(batches, 1):
        if len(known) >= max_terms:
            break
        live = [c for c in batch["cands"] if c["zh"] not in known]
        if not live:
            continue

        numbered = {i: c for i, c in enumerate(live, 1)}
        lines = [
            f"{i} | {c['zh']} | {c['freq']} | " + " ¦ ".join(c["snips"])
            for i, c in numbered.items()
        ]
        prompt = PROMPT.format(known=known_lines(known, live), cands="\n".join(lines))
        try:
            raw = chat.ask(SYSTEM, prompt)
        except ChatError as error:
            print(f"  batch {index}/{len(batches)} failed: {error}", file=sys.stderr)
            continue

        picked = parse_tsv(raw, numbered)
        if not picked:
            print(f"  batch {index}/{len(batches)}: nothing usable in the reply", file=sys.stderr)
            continue

        added = 0
        for i, english in picked.items():
            term = numbered[i]["zh"]
            if term not in known and len(known) < max_terms:
                known[term] = english
                added += 1
        stats["added"] += added
        print(f"  batch {index}/{len(batches)}: +{added} terms ({len(known)} total)")

    return stats


def main() -> int:
    settings = pipeline_settings()
    parser = argparse.ArgumentParser(
        description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter
    )
    parser.add_argument("novel", type=Path, help="the .json written by export_for_translator.py")
    parser.add_argument(
        "-o", "--out", type=Path, help="glossary file (default: alongside the export)"
    )
    add_key_args(parser)
    parser.add_argument(
        "--model",
        default=settings.get("model", "gemini-flash-latest"),
        help="model id (default %(default)s)",
    )
    parser.add_argument(
        "--min-freq",
        type=int,
        default=int(settings.get("min_frequency", 3)),
        help="ignore names seen fewer times (default %(default)s)",
    )
    parser.add_argument(
        "--batch-size",
        type=int,
        default=int(settings.get("batch_size", 10)),
        help="chapters per batch (default %(default)s)",
    )
    parser.add_argument(
        "--max-candidates",
        type=int,
        default=int(settings.get("max_candidates", 800)),
        help="cap on candidates considered (default %(default)s)",
    )
    parser.add_argument(
        "--max-terms",
        type=int,
        default=int(settings.get("max_terms", 400)),
        help="cap on glossary size (default %(default)s)",
    )
    args = parser.parse_args()

    keys = read_keys(args)
    if not keys:
        parser.error("no Gemini key: set GEMINI_API_KEY or pass --keys-file")

    chapters = load_chapters(args.novel)
    if not chapters:
        raise SystemExit(f"No chapter text in {args.novel}")
    if not CJK_TEXT.search("\n".join(chapters[:50])):
        raise SystemExit("This scan only handles CJK source text")

    out = args.out or args.novel.with_suffix(".glossary.json")
    known = {}
    if out.is_file():
        known = json.loads(out.read_text(encoding="utf-8"))

    chat = Gemini(keys, args.model)
    try:
        stats = build(
            chapters,
            known,
            chat,
            min_freq=args.min_freq,
            batch_size=args.batch_size,
            max_candidates=args.max_candidates,
            max_terms=args.max_terms,
        )
    finally:
        chat.close()

    out.write_text(
        json.dumps(known, indent=2, ensure_ascii=False, sort_keys=True), encoding="utf-8"
    )
    print(json.dumps(stats))
    print(f"glossary: {out} ({len(known)} terms)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
