"""Export the translated novel to TXT or EPUB on Drive.
Text goes through the same path as the reader: glossary tags become the CURRENT names, then the novel's
replacement rules run. Untranslated chapters are skipped."""
from __future__ import annotations

import re
import time
import uuid
import zipfile
from html import escape
from pathlib import Path

from glossary_apply import view_chapter


class _FrozenView:
    """Names loaded once, so exporting 1000 chapters doesn't query the glossary 1000 times."""
    def __init__(self, view):
        self._names = view.names()

    def names(self):
        return self._names


def heading(ch):
    t = (ch.get("title_view") or "").strip()
    if not t:
        return f"Chapter {ch['number']}"
    return t if re.match(r"(?i)\s*chapter\s*\d+", t) else f"Chapter {ch['number']}: {t}"


def collect(lib, view, rules, novel_id, start=None, end=None):
    frozen = _FrozenView(view)
    out = []
    for c in lib.list_chapters(novel_id):
        if c["status"] == "raw" or (start and c["number"] < start) or (end and c["number"] > end):
            continue
        v = view_chapter(lib, frozen, novel_id, c["number"], rules)
        if v and v["text_view"].strip():
            out.append({"number": v["number"], "title": heading(v), "text": v["text_view"]})
    return out


def _safe(name):
    return re.sub(r'[\\/:*?"<>|]+', "_", name).strip() or "novel"


def export_txt(path, book_title, author, chapters):
    parts = [book_title + (f"\nby {author}" if author else ""), ""]
    for c in chapters:
        body = "\n\n".join(p.strip() for p in re.split(r"\n+", c["text"]) if p.strip())
        parts += ["=" * 40, c["title"], "=" * 40, "", body, ""]
    Path(path).write_text("\n".join(parts), encoding="utf-8")
    return str(path)


CSS = ("body{font-family:serif;line-height:1.6;margin:5%;}h2{margin:1.2em 0 .8em;}"
       "p{margin:0 0 .9em;text-indent:0;}")
XHTML_HEAD = ('<?xml version="1.0" encoding="utf-8"?>\n<!DOCTYPE html>\n'
              '<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="en" lang="en">\n')


def _chapter_xhtml(c):
    paras = "\n".join(f"<p>{escape(p.strip())}</p>" for p in re.split(r"\n+", c["text"]) if p.strip())
    return (XHTML_HEAD + f'<head><title>{escape(c["title"])}</title><link rel="stylesheet" type="text/css" href="style.css"/></head>\n'
            f'<body><h2>{escape(c["title"])}</h2>\n{paras}\n</body></html>')


def export_epub(path, book_title, author, chapters, language="en"):
    uid = "urn:uuid:" + str(uuid.uuid4())
    now = time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime())
    files = [(f"ch{i:04d}.xhtml", c) for i, c in enumerate(chapters, 1)]
    manifest = ('<item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>'
                '<item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>'
                '<item id="css" href="style.css" media-type="text/css"/>'
                + "".join(f'<item id="c{i}" href="{fn}" media-type="application/xhtml+xml"/>' for i, (fn, _) in enumerate(files, 1)))
    spine = "".join(f'<itemref idref="c{i}"/>' for i in range(1, len(files) + 1))
    creator = f"<dc:creator>{escape(author)}</dc:creator>" if author else ""
    opf = ('<?xml version="1.0" encoding="utf-8"?>\n<package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="uid">'
           f'<metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="uid">{uid}</dc:identifier>'
           f'<dc:title>{escape(book_title)}</dc:title><dc:language>{language}</dc:language>{creator}'
           f'<meta property="dcterms:modified">{now}</meta></metadata><manifest>{manifest}</manifest>'
           f'<spine toc="ncx">{spine}</spine></package>')
    nav_items = "".join(f'<li><a href="{fn}">{escape(c["title"])}</a></li>' for fn, c in files)
    nav = (XHTML_HEAD + f'<head><title>Contents</title></head><body><nav epub:type="toc" id="toc"><h1>Contents</h1><ol>{nav_items}</ol></nav></body></html>')
    points = "".join(f'<navPoint id="n{i}" playOrder="{i}"><navLabel><text>{escape(c["title"])}</text></navLabel><content src="{fn}"/></navPoint>'
                     for i, (fn, c) in enumerate(files, 1))
    ncx = ('<?xml version="1.0" encoding="utf-8"?>\n<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1">'
           f'<head><meta name="dtb:uid" content="{uid}"/></head><docTitle><text>{escape(book_title)}</text></docTitle>'
           f'<navMap>{points}</navMap></ncx>')
    container = ('<?xml version="1.0"?>\n<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">'
                 '<rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>')
    with zipfile.ZipFile(path, "w") as z:
        z.writestr(zipfile.ZipInfo("mimetype"), "application/epub+zip", compress_type=zipfile.ZIP_STORED)  # must be first, uncompressed
        z.writestr("META-INF/container.xml", container, compress_type=zipfile.ZIP_DEFLATED)
        z.writestr("OEBPS/content.opf", opf, compress_type=zipfile.ZIP_DEFLATED)
        z.writestr("OEBPS/nav.xhtml", nav, compress_type=zipfile.ZIP_DEFLATED)
        z.writestr("OEBPS/toc.ncx", ncx, compress_type=zipfile.ZIP_DEFLATED)
        z.writestr("OEBPS/style.css", CSS, compress_type=zipfile.ZIP_DEFLATED)
        for fn, c in files:
            z.writestr(f"OEBPS/{fn}", _chapter_xhtml(c), compress_type=zipfile.ZIP_DEFLATED)
    return str(path)


def export_novel(lib, view, rules, novel_id, book_title, out_dir, fmt="epub", author="", start=None, end=None):
    chapters = collect(lib, view, rules, novel_id, start, end)
    if not chapters:
        raise ValueError("No translated chapters in that range.")
    out_dir = Path(out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    span = f"_{chapters[0]['number']}-{chapters[-1]['number']}"
    path = out_dir / f"{_safe(book_title)}{span}.{fmt}"
    (export_epub if fmt == "epub" else export_txt)(path, book_title, author, chapters)
    return str(path), len(chapters)
