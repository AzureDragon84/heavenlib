"""Pluggable chapter importers: paste, TXT file(s), EPUB, or a Drive folder.
Every importer is `fn(lib, novel_id, source, **opts) -> (added, skipped)` and is safe to re-run
(chapters whose number already exists are skipped). A scraper later plugs in with register_importer()."""
from __future__ import annotations

import posixpath
import re
import zipfile
from pathlib import Path
from xml.etree import ElementTree as ET

HEADING = re.compile(
    r"^[ \t\u3000]*(第[ \t\u3000]*([零〇一二两三四五六七八九十百千万0-9０-９]+)[ \t\u3000]*[章节回话])"
    r"[ \t\u3000:：、.\-—]*(.*)$", re.M)
_D = {"零": 0, "〇": 0, "一": 1, "二": 2, "两": 2, "三": 3, "四": 4, "五": 5, "六": 6, "七": 7, "八": 8, "九": 9}
_U = {"十": 10, "百": 100, "千": 1000}


def cn2int(s):
    s = s.strip()
    if s.isdigit():
        return int(s)
    total = section = num = 0
    for ch in s:
        if ch in _D:
            num = _D[ch]
        elif ch in _U:
            section += (num or 1) * _U[ch]
            num = 0
        elif ch == "万":
            total += (section + num) * 10000
            section = num = 0
        else:
            return None
    return total + section + num


def clean_text(t):
    t = t.replace("\ufeff", "").replace("\r\n", "\n").replace("\r", "\n")
    t = re.sub(r"[ \t\u3000]+\n", "\n", t)
    return re.sub(r"\n{3,}", "\n\n", t).strip()


def read_text_file(path):
    raw = Path(path).read_bytes()
    for enc in ("utf-8-sig", "gb18030", "big5"):
        try:
            return raw.decode(enc)
        except UnicodeDecodeError:
            continue
    return raw.decode("utf-8", errors="replace")


def split_chapters(text, start_number=1, fallback_title=""):
    """Splits a big text on 第N章-style headings. Returns [{'number','title','text'}]."""
    text = clean_text(text)
    ms = list(HEADING.finditer(text))
    if not ms:
        return [{"number": start_number, "title": fallback_title, "text": text}] if text else []
    nums = [cn2int(m.group(2)) for m in ms]
    use_parsed = all(n is not None for n in nums) and all(a < b for a, b in zip(nums, nums[1:]))
    out = []
    for i, m in enumerate(ms):
        end = ms[i + 1].start() if i + 1 < len(ms) else len(text)
        body = text[m.end():end].strip()
        if not body:
            continue
        out.append({"number": nums[i] if use_parsed else start_number + len(out),
                    "title": m.group(0).strip(), "text": body})
    return out


# ------------------------------------------------------------------------- importers
def import_paste(lib, novel_id, text, start_number=None, title=""):
    start = start_number or lib.next_number(novel_id)
    return lib.add_chapters(novel_id, split_chapters(text, start, title))


def import_txt_files(lib, novel_id, paths, start_number=None):
    added = skipped = 0
    nxt = start_number or lib.next_number(novel_id)
    for p in sorted(map(str, paths), key=_natural):
        items = split_chapters(read_text_file(p), nxt, Path(p).stem)
        a, s = lib.add_chapters(novel_id, items)
        added, skipped = added + a, skipped + s
        if items:
            nxt = max(it["number"] for it in items) + 1
    return added, skipped


def _strip_html(html):
    try:
        from bs4 import BeautifulSoup
        soup = BeautifulSoup(html, "html.parser")
        for t in soup(["script", "style"]):
            t.decompose()
        head = soup.find(["h1", "h2", "h3"])
        title = head.get_text(" ", strip=True) if head else ""
        paras = [p.get_text(" ", strip=True) for p in soup.find_all(["p", "div"]) if not p.find(["p", "div"])]
        return title, "\n".join(x for x in paras if x) or soup.get_text("\n", strip=True)
    except ImportError:
        m = re.search(r"<h[1-3][^>]*>(.*?)</h[1-3]>", html, re.S | re.I)
        title = re.sub(r"<[^>]+>", "", m.group(1)).strip() if m else ""
        body = re.sub(r"(?is)<(script|style).*?</\1>", "", html)
        body = re.sub(r"(?i)</(p|div|h\d|br)\s*>|<br\s*/?>", "\n", body)
        return title, re.sub(r"<[^>]+>", "", body)


def read_epub_chapters(path, min_chars=80):
    """Reads the spine of an EPUB with zipfile (no extra dependency). Yields (title, text)."""
    out = []
    with zipfile.ZipFile(path) as z:
        cont = ET.fromstring(z.read("META-INF/container.xml"))
        opf_path = next(e.get("full-path") for e in cont.iter() if e.tag.endswith("rootfile"))
        opf = ET.fromstring(z.read(opf_path))
        base = posixpath.dirname(opf_path)
        manifest = {e.get("id"): e.get("href") for e in opf.iter() if e.tag.endswith("}item") or e.tag == "item"}
        for ref in (e for e in opf.iter() if e.tag.endswith("itemref")):
            href = manifest.get(ref.get("idref"))
            if not href or not href.lower().endswith((".xhtml", ".html", ".htm")):
                continue
            name = posixpath.normpath(posixpath.join(base, href.split("#")[0]))
            try:
                html = z.read(name).decode("utf-8", errors="replace")
            except KeyError:
                continue
            title, text = _strip_html(html)
            text = clean_text(text)
            if len(text) >= min_chars:
                out.append((title, text))
    return out


def import_epub(lib, novel_id, path, start_number=None):
    """Each spine document with real text becomes a chapter; headings, if present, set the numbers."""
    nxt = start_number or lib.next_number(novel_id)
    items = []
    for title, text in read_epub_chapters(path):
        m = HEADING.match(title) or HEADING.match(text.splitlines()[0] if text else "")
        n = cn2int(m.group(2)) if m else None
        items.append({"number": n, "title": title or (m.group(0) if m else ""), "text": text})
    parsed = [i["number"] for i in items]
    if not (all(n is not None for n in parsed) and all(a < b for a, b in zip(parsed, parsed[1:]))):
        for k, it in enumerate(items):
            it["number"] = nxt + k
    return lib.add_chapters(novel_id, items)


def import_folder(lib, novel_id, folder, start_number=None):
    """All .txt and .epub files under a folder (e.g. on Drive), in natural filename order."""
    files = sorted((p for p in Path(folder).rglob("*") if p.suffix.lower() in (".txt", ".epub")),
                   key=lambda p: _natural(str(p)))
    added = skipped = 0
    for p in files:
        if p.suffix.lower() == ".epub":
            a, s = import_epub(lib, novel_id, p)
        else:
            a, s = import_txt_files(lib, novel_id, [p])
        added, skipped = added + a, skipped + s
    return added, skipped


def _natural(s):
    return [int(t) if t.isdigit() else t.lower() for t in re.split(r"(\d+)", s)]


IMPORTERS = {"paste": import_paste, "txt": import_txt_files, "epub": import_epub, "folder": import_folder}


def register_importer(name, fn):
    """Plug in a scraper later: fn(lib, novel_id, source, **opts) -> (added, skipped)."""
    IMPORTERS[name] = fn
