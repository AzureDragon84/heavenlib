#!/usr/bin/env python3
"""Translate exported chapters into English with Gemini.

This is the other half of the handoff: `export_for_translator.py` writes the
chapters, `build_glossary.py` decides the names, and this turns the text into
English using both. Nothing here imports lncrawl.

What it does per chapter:

  * splits the text into chunks on paragraph boundaries (a chunk is never cut
    mid-sentence unless a single paragraph is longer than --max-chars);
  * injects only the glossary terms that appear in that chunk, so a 400-term
    glossary costs a handful of lines per request;
  * asks for the title on the first chunk only, as a `TITLE:` line;
  * retries a chunk whose English is implausibly short, which is what a
    truncated or refused answer looks like;
  * writes one file per chapter and records it in `manifest.json`, so an
    interrupted run resumes where it stopped.

    python scripts/translate_chapters.py exports/<novel>.json
    python scripts/translate_chapters.py exports/<novel>.json --limit 3 --censor
"""

from __future__ import annotations

import argparse
import json
from pathlib import Path
import re
import sys

from gemini_client import ChatError, Gemini, add_key_args, pipeline_settings, read_keys

CJK_RE = re.compile(r"[\u3400-\u9fff]")
TITLE_RE = re.compile(r"^\s*TITLE:[ \t]*(.*?)\s*(?:\n|$)", re.I)

# English runs longer than Chinese for the same content; anything far below this
# is a refusal or a truncated answer, not a translation.
MIN_LEN_RATIO = 1.2

_BASE = (
    "You are a professional translator of Chinese web novels into natural, fluent English for "
    "readers of the genre. Translate faithfully and completely: do not summarize, skip, or add "
    "content, and add no translator notes or commentary. Keep the author's tone, humor and "
    "paragraph breaks. Prefer natural English phrasing over word-for-word literalism. Put "
    "dialogue in English quotation marks."
)

SYSTEM_UNCENSORED = _BASE + (
    " Do not soften, omit or euphemize violence, profanity or mature themes; render them at the "
    "same intensity as the source."
)

SYSTEM_CENSORED = _BASE + (
    " Keep the content suitable for a general audience: render explicit sexual content and "
    "extreme gore in tasteful, non-graphic language, and avoid slurs, while keeping the plot "
    "events intact."
)

CHUNK_RULES = (
    "RULES\n"
    "- Keep every paragraph break.\n"
    "- Output only the English translation, nothing before or after it."
)

TITLE_RULE = (
    "- The first line of your output must be exactly: TITLE: <English title for: {title}>\n"
    "  then a blank line, then the translated text."
)

PLAIN_RULE = (
    "GLOSSARY\n"
    "Always render these Chinese terms with exactly the English given, every time, with no other "
    "rendering and no pinyin variants:"
)


def split_paragraphs(text: str, max_chars: int) -> list[str]:
    """Paragraph-aligned chunks of at most `max_chars`, splitting long ones on sentences."""
    paragraphs = [p for p in re.split(r"\n+", text.strip()) if p.strip()]
    pieces: list[str] = []
    for paragraph in paragraphs:
        while len(paragraph) > max_chars:
            cut = max(paragraph.rfind(mark, 0, max_chars) for mark in "。！？!?；")
            cut = cut + 1 if cut > max_chars // 3 else max_chars
            pieces.append(paragraph[:cut])
            paragraph = paragraph[cut:]
        if paragraph:
            pieces.append(paragraph)

    chunks: list[str] = []
    current: list[str] = []
    size = 0
    for piece in pieces:
        if current and size + len(piece) > max_chars:
            chunks.append("\n".join(current))
            current, size = [], 0
        current.append(piece)
        size += len(piece) + 1
    if current:
        chunks.append("\n".join(current))
    return chunks


def terms_in(chunk: str, glossary: dict[str, str], cap: int = 40) -> dict[str, str]:
    """The glossary entries this chunk actually mentions, longest first."""
    found = [zh for zh in glossary if zh in chunk]
    found.sort(key=len, reverse=True)
    return {zh: glossary[zh] for zh in found[:cap]}


def chunk_prompt(chunk: str, title: str | None, terms: dict[str, str]) -> str:
    parts = ["Translate the following Chinese text into English."]
    if terms:
        block = PLAIN_RULE + "\n" + "\n".join(f"{zh} = {en}" for zh, en in terms.items())
        parts.append(block)
    rules = CHUNK_RULES
    if title:
        rules += "\n" + TITLE_RULE.format(title=title)
    parts.append(rules)
    parts.append("TEXT\n" + chunk)
    return "\n\n".join(parts)


def translate_chapter(
    chat: Gemini,
    chapter: dict,
    glossary: dict[str, str],
    *,
    max_chars: int = 6000,
    censor: bool = False,
    tries: int = 3,
) -> dict:
    system = SYSTEM_CENSORED if censor else SYSTEM_UNCENSORED
    title_zh = (chapter.get("title") or "").strip()
    chunks = split_paragraphs(chapter.get("text") or "", max_chars)
    if not chunks:
        raise ValueError(f"chapter {chapter.get('number')} has no text")

    out: list[str] = []
    title_en = None
    used: dict[str, str] = {}
    for index, chunk in enumerate(chunks):
        terms = terms_in(chunk, glossary)
        used.update(terms)
        prompt = chunk_prompt(chunk, title_zh if index == 0 else None, terms)
        cjk = len(CJK_RE.findall(chunk))

        body = ""
        for attempt in range(tries):
            body = chat.ask(system, prompt, max_tokens=16000).strip()
            if len(body) >= MIN_LEN_RATIO * cjk:
                break
            print(
                f"    chunk {index + 1}: short answer ({len(body)} chars for {cjk} CJK), retrying",
                file=sys.stderr,
            )
        else:
            raise ChatError(f"chunk {index + 1} stayed too short after {tries} tries")

        if index == 0 and title_zh:
            match = TITLE_RE.match(body)
            if match:
                title_en, body = match.group(1).strip(), body[match.end() :].strip()
        out.append(body)

    return {
        "number": chapter.get("number"),
        "title_zh": title_zh,
        "title_en": title_en,
        "text": "\n\n".join(out),
        "chunks": len(chunks),
        "terms": used,
    }


def main() -> int:
    settings = pipeline_settings()
    parser = argparse.ArgumentParser(
        description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter
    )
    parser.add_argument("novel", type=Path, help="the .json written by export_for_translator.py")
    parser.add_argument(
        "-o", "--out", type=Path, help="output directory (default: alongside the export)"
    )
    parser.add_argument(
        "--glossary", type=Path, help="glossary file (default: the sibling .glossary.json)"
    )
    parser.add_argument(
        "--model", default=settings.get("model", "gemini-flash-latest"), help="model id"
    )
    parser.add_argument(
        "--max-chars",
        type=int,
        default=int(settings.get("max_chars", 6000)),
        help="characters per request (default %(default)s)",
    )
    parser.add_argument("--start", type=int, default=0, help="skip chapters numbered below this")
    parser.add_argument("--limit", type=int, default=0, help="translate at most N chapters")
    parser.add_argument(
        "--censor",
        action="store_true",
        default=bool(settings.get("censor", False)),
        help="soften explicit content",
    )
    parser.add_argument(
        "--overwrite", action="store_true", help="re-translate chapters already done"
    )
    add_key_args(parser)
    args = parser.parse_args()

    keys = read_keys(args)
    if not keys:
        parser.error("no Gemini key: set GEMINI_API_KEY (or GEMINI_KEYS) or pass --keys-file")

    payload = json.loads(args.novel.read_text(encoding="utf-8"))
    chapters = sorted(payload.get("chapters") or [], key=lambda c: c.get("number") or 0)
    chapters = [c for c in chapters if (c.get("number") or 0) >= args.start]
    if args.limit:
        chapters = chapters[: args.limit]
    if not chapters:
        raise SystemExit(f"No chapters to translate in {args.novel}")

    glossary_path = args.glossary or args.novel.with_suffix(".glossary.json")
    glossary = {}
    if glossary_path.is_file():
        glossary = json.loads(glossary_path.read_text(encoding="utf-8"))
    print(f"glossary: {len(glossary)} terms from {glossary_path.name}")

    out_dir = args.out or args.novel.with_name(args.novel.stem + ".en")
    out_dir.mkdir(parents=True, exist_ok=True)
    manifest_path = out_dir / "manifest.json"
    manifest: list[dict] = []
    if manifest_path.is_file():
        manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    done = {entry["number"] for entry in manifest if (out_dir / entry["file"]).is_file()}

    chat = Gemini(keys, args.model)
    translated = 0
    try:
        for index, chapter in enumerate(chapters, 1):
            number = chapter.get("number")
            name = f"{number:04d}.txt"
            if number in done and not args.overwrite:
                continue
            print(f"[{index}/{len(chapters)}] {chapter.get('title') or f'第{number}章'}")
            result = translate_chapter(
                chat, chapter, glossary, max_chars=args.max_chars, censor=args.censor
            )
            (out_dir / name).write_text(result["text"] + "\n", encoding="utf-8")

            entry = {
                "number": number,
                "file": name,
                "title_zh": result["title_zh"],
                "title_en": result["title_en"],
                "chunks": result["chunks"],
                "chars": len(result["text"]),
                "terms": sorted(result["terms"]),
            }
            manifest = [e for e in manifest if e["number"] != number] + [entry]
            manifest.sort(key=lambda e: e["number"])
            manifest_path.write_text(
                json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8"
            )
            translated += 1
            print(
                f"    {result['chunks']} chunk(s), {len(result['text'])} chars, {len(result['terms'])} terms"
            )
    finally:
        chat.close()

    # One file to read or hand to an e-reader, rebuilt from what is on disk.
    combined = out_dir / "combined.txt"
    with combined.open("w", encoding="utf-8") as file:
        for entry in manifest:
            heading = entry["title_en"] or entry["title_zh"] or f"Chapter {entry['number']}"
            file.write(f"{heading}\n\n")
            file.write((out_dir / entry["file"]).read_text(encoding="utf-8").strip())
            file.write("\n\n")

    print(f"\ntranslated {translated} chapter(s); {len(manifest)} in {out_dir}")
    print(f"combined: {combined}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
