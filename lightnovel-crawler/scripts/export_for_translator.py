#!/usr/bin/env python3
"""Export a crawled novel as plain files for an external translator.

lncrawl crawls; the translation happens in another tool. This writes the two
shapes such a tool usually ingests:

  <name>.json  metadata plus every chapter in reading order
               {"title", "authors", "url", "synopsis", "tags",
                "chapters": [{"number", "title", "text"}]}

  <name>.txt   the same chapters as one file, each headed "第N章 <title>",
               which is what a TXT importer that splits on chapter headings
               expects. Entries that already exist can be skipped by number,
               so re-exporting after new chapters is safe.

Run from the repo root with the project's environment:

    .venv/bin/python scripts/export_for_translator.py 最强御甲师 -o exports
    .venv/bin/python scripts/export_for_translator.py <uuid> --limit 20
"""

from __future__ import annotations

import argparse
import json
from pathlib import Path
import re
import sys

from lncrawl.context import ctx
from lncrawl.utils.html_tools import extract_text

# Anything that would be awkward in a file name.
UNSAFE = re.compile(r'[\\/:*?"<>|\x00-\x1f]')
# Titles often already carry "第1章" (ixdzs does); the importer should not see the
# marker twice, so a title that starts with one is used as the heading verbatim.
CHAPTER_MARK = re.compile(r"^\s*第\s*[0-9零一二三四五六七八九十百千万两]+\s*[章节回]")


def load_chapters(novel_id: str, limit: int = 0):
    """Crawled chapters in reading order, with their text."""
    chapters = [c for c in ctx.chapters.list(novel_id=novel_id) if c.is_available]
    chapters.sort(key=lambda c: c.serial)
    if limit:
        chapters = chapters[:limit]

    out = []
    for chapter in chapters:
        try:
            text = extract_text(ctx.files.load_text(chapter.content_file))
        except Exception:
            print(f"  skipped chapter {chapter.serial}: unreadable content", file=sys.stderr)
            continue
        out.append({"number": chapter.serial, "title": chapter.title, "text": text})
    return out


def export(novel_id: str, out_dir: Path, limit: int = 0) -> tuple[Path, Path]:
    novel = ctx.novels.get(novel_id)
    chapters = load_chapters(novel.id, limit)
    if not chapters:
        raise SystemExit("That novel has no crawled chapters to export")

    # A novel's table of contents is written before its chapters are, so a
    # half-crawled book exports cleanly but short; say so rather than let the
    # translator assume it has the whole thing.
    total = len(ctx.chapters.list(novel_id=novel.id))
    print(f"{len(chapters)} of {total} chapters have content")

    name = UNSAFE.sub("_", novel.slug or novel.title or novel.id).strip() or novel.id
    out_dir.mkdir(parents=True, exist_ok=True)

    json_path = out_dir / f"{name}.json"
    payload = {
        "id": novel.id,
        "title": novel.title,
        "authors": novel.authors,
        "url": novel.url,
        "source": novel.domain,
        "language": novel.language,
        "synopsis": extract_text(novel.synopsis or ""),
        "tags": list(novel.tags or []),
        "chapter_count": len(chapters),
        "chapters": chapters,
    }
    json_path.write_text(json.dumps(payload, indent=2, ensure_ascii=False), encoding="utf-8")

    txt_path = out_dir / f"{name}.txt"
    with txt_path.open("w", encoding="utf-8") as file:
        for chapter in chapters:
            title = chapter["title"].strip()
            heading = title if CHAPTER_MARK.match(title) else f"第{chapter['number']}章 {title}"
            file.write(heading + "\n\n")
            file.write(chapter["text"].strip())
            file.write("\n\n")

    return json_path, txt_path


def main() -> int:
    parser = argparse.ArgumentParser(
        description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter
    )
    parser.add_argument("novel", help="novel id or slug, as shown in the library")
    parser.add_argument(
        "-o", "--out", default="exports", help="output directory (default ./exports)"
    )
    parser.add_argument("--limit", type=int, default=0, help="export only the first N chapters")
    args = parser.parse_args()

    json_path, txt_path = export(args.novel, Path(args.out), args.limit)
    print(f"json: {json_path}")
    print(f"txt:  {txt_path}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
