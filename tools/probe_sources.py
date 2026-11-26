"""Probe every bundled source crawler: find one novel, read its metadata, inspect chapter titles.

Usage: python tools/probe_sources.py [--only NAME ...] [--workers N]
Writes tools/probe_results.json and a readable log.
"""

from __future__ import annotations

import argparse
import json
import logging
import re
import sys
import threading
import time
import traceback
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import urlsplit

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "lightnovel-crawler"))

from scraper import extract_host  # noqa: E402

from lncrawl.context import ctx  # noqa: E402
from lncrawl.core import Novel  # noqa: E402
from lncrawl.services.sources.helper import batch_import  # noqa: E402

ROOT = Path(__file__).resolve().parents[1] / "lightnovel-crawler"
OUT = Path(__file__).resolve().parent / "probe_results.json"

logging.basicConfig(level=logging.CRITICAL)
for name in ("lncrawl", "scraper", "httpx", "httpcore"):
    logging.getLogger(name).setLevel(logging.CRITICAL)

SKIP_WORDS = (
    "login", "signin", "sign-in", "signup", "sign-up", "register", "password", "logout",
    "search", "genre", "genres", "tag", "tags", "author", "authors", "privacy", "terms",
    "contact", "dmca", "about", "faq", "policy", "cookie", "user", "account", "profile",
    "donate", "discord", "facebook", "twitter", "reddit", "telegram", "patreon", "rss",
    "sitemap", "feed", "api/", "javascript:", "mailto:", "page/", "/page", "comment",
    "advertise", "report", "request", "ranking", "rank", "list", "library", "browse",
)

HINT_WORDS = (
    "novel", "book", "series", "read", "story", "fic", "chapter", "manga", "comic",
    "xiaoshuo", "shu", "wen", "txt",
)

# Novel pages the homepage crawler cannot guess (single-page apps, chapter-shaped links).
KNOWN_URLS = {
    "AllNovelFullCrawler": "https://novgo.net/falling-in-love-to-escape-the-original-book-plot-bl.html",
    "DdxSss": "https://www.ddtxt8.cc/book/2521/",
    "NovelrareCrawler": "https://novelrare.com/novel/divinity-against-the-godly-system/",
    "WtrLab": "https://www.wtr-lab.com/en/serie-114150/freeblade-emblem-of-the-dead",
    "WuxiaworldComCrawler": "https://www.wuxiaworld.com/novel/against-the-gods",
}

GENERIC_PATTERNS = [
    re.compile(r"^(chapter|chap|ch|cap[íi]tulo|capitolo|episode|ep|part|volume|vol)\b[\s.:#\-–—]*\d+$", re.I),
    re.compile(r"^(第\s*[0-9零一二三四五六七八九十百千两]+\s*[章节話话回卷集])+$"),
    re.compile(r"^[0-9０-９]+$"),
    re.compile(r"^[\s\-–—.:#]*(chapter|chap)?[\s\-–—.:#]*\d+[\s\-–—.:#]*$", re.I),
]


def is_generic(title: str) -> bool:
    t = (title or "").strip()
    if not t:
        return True
    return any(p.match(t) for p in GENERIC_PATTERNS)


def same_site(base: str, url: str) -> bool:
    a = urlsplit(base).netloc.lower().removeprefix("www.")
    b = urlsplit(url).netloc.lower().removeprefix("www.")
    if not b:
        return True
    return a == b or a.split(".")[-2:] == b.split(".")[-2:]


def candidate_links(crawler, base_url: str):
    soup = crawler.scraper.get_soup(base_url)
    scored = []
    seen = set()
    for a in soup.select("a[href]"):
        href = str(a.get_attr("href") or "").strip()
        if not href or href.startswith("#"):
            continue
        try:
            url = crawler.absolute_url(href)
        except Exception:
            continue
        if not url.startswith("http"):
            continue
        if not same_site(base_url, url):
            continue
        low = url.lower()
        if any(w in low for w in SKIP_WORDS):
            continue
        path = urlsplit(url).path.strip("/")
        if not path:
            continue
        text = " ".join((a.text or "").split())
        score = 0
        if any(w in low for w in HINT_WORDS):
            score += 4
        score += min(path.count("/"), 3)
        if len(text) > 12:
            score += 2
        if text and is_generic(text):
            score -= 1
        key = "/".join(path.split("/")[:2])
        if key in seen:
            continue
        seen.add(key)
        scored.append((score, url, text))
    scored.sort(key=lambda x: -x[0])
    return scored[:8]


def novel_page(url: str) -> str:
    """Turn a chapter link into the novel page it belongs to."""
    path = urlsplit(url).path
    for marker in ("/chapter-", "/chapter/"):
        if marker in path:
            head = path.split(marker)[0].rstrip("/")
            if url.endswith(".html") and marker == "/chapter-":
                head += ".html"
            return f"{urlsplit(url).scheme}://{urlsplit(url).netloc}{head}"
    return url


def read_meta(crawler, url: str):
    novel = Novel(url=url)
    crawler.read_novel(novel)
    crawler.format_novel(novel)
    return novel


def probe(cls):
    base_url = cls.base_url[0]
    name = f"{Path(getattr(cls, '__file__', '?')).name}:{cls.__name__}"
    result = {
        "source": name,
        "file": str(Path(getattr(cls, "__file__", "")).relative_to(ROOT)).replace("\\", "/"),
        "class": cls.__name__,
        "base_url": base_url,
        "language": getattr(cls, "language", ""),
        "can_search": bool(getattr(cls, "can_search", False)),
    }
    started = time.time()
    crawler = None
    try:
        crawler = cls(origin=base_url, scraper=ctx.scraper.open(base_url, rate_limit=cls.request_rate_limit))
        crawler.initialize()
    except Exception as e:
        result.update(status="init_error", error=f"{type(e).__name__}: {e}", trace=traceback.format_exc()[-1200:])
        result["elapsed"] = round(time.time() - started, 1)
        return result

    novel = None
    tried = []
    errors = []

    # 1. search, if the source claims it
    if getattr(cls, "can_search", False):
        for q in ("shadow slave", "reincarnation", "系统", "転生", "magic"):
            try:
                hits = list(crawler.search(q))[:3]
            except Exception as e:
                errors.append(f"search({q}): {type(e).__name__}: {e}")
                continue
            if hits:
                result["search_query"] = q
                for hit in hits:
                    try:
                        novel = read_meta(crawler, str(hit.url))
                        if novel.chapters:
                            break
                        novel = None
                    except Exception as e:
                        errors.append(f"read({hit.url}): {type(e).__name__}: {e}")
                if novel:
                    result["discovery"] = "search"
                    break

    # 2. homepage discovery
    if novel is None:
        try:
            cands = candidate_links(crawler, base_url)
        except Exception as e:
            errors.append(f"home: {type(e).__name__}: {e}")
            cands = []
        result["candidates"] = [c[1] for c in cands]
        urls = [KNOWN_URLS[cls.__name__]] if cls.__name__ in KNOWN_URLS else []
        urls += [novel_page(c[1]) for c in cands]
        for url in dict.fromkeys(urls):
            tried.append(url)
            try:
                novel = read_meta(crawler, url)
            except Exception as e:
                errors.append(f"read({url}): {type(e).__name__}: {e}")
                novel = None
                continue
            if novel.chapters:
                result["discovery"] = "homepage"
                break
            novel = None

    result["tried"] = tried
    if novel is None:
        result.update(
            status="no_novel",
            error=errors[-1] if errors else "no candidate links",
            errors=errors[-6:],
            elapsed=round(time.time() - started, 1),
        )
        if crawler:
            try:
                crawler.close()
            except Exception:
                pass
        return result

    titles = [str(c.title or "") for c in novel.chapters]
    generic = [t for t in titles if is_generic(t)]
    result.update(
        status="ok",
        novel_url=str(novel.url),
        title=str(novel.title or ""),
        author=str(novel.author or ""),
        chapters=len(titles),
        volumes=len(novel.volumes),
        generic_count=len(generic),
        generic_ratio=round(len(generic) / max(1, len(titles)), 3),
        first_titles=titles[:6],
        last_titles=titles[-3:],
        sample_generic=generic[:5],
        errors=errors[-3:],
    )
    try:
        crawler.close()
    except Exception:
        pass
    result["elapsed"] = round(time.time() - started, 1)
    return result


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", nargs="*", default=None)
    ap.add_argument("--workers", type=int, default=6)
    args = ap.parse_args()

    files = sorted(p for p in (ROOT / "sources").glob("**/*.py") if not p.name.startswith("_"))
    classes = [c for c in batch_import(*files)]
    if args.only:
        classes = [c for c in classes if any(o.lower() in (c.__name__ + str(getattr(c, "__file__", ""))).lower() for o in args.only)]
    print(f"probing {len(classes)} crawlers", flush=True)

    results = []
    lock = threading.Lock()

    def run(cls):
        try:
            r = probe(cls)
        except BaseException as e:  # noqa: BLE001
            r = {"source": getattr(cls, "__name__", "?"), "status": "crash", "error": f"{type(e).__name__}: {e}"}
        with lock:
            results.append(r)
            print(json.dumps({k: r.get(k) for k in ("source", "status", "chapters", "generic_ratio", "title", "error", "elapsed")}, ensure_ascii=False), flush=True)
        return r

    with ThreadPoolExecutor(max_workers=args.workers) as pool:
        list(pool.map(run, classes))

    results.sort(key=lambda r: r["source"])
    OUT.write_text(json.dumps(results, indent=2, ensure_ascii=False), encoding="utf-8")
    ok = [r for r in results if r.get("status") == "ok"]
    print(f"\n{len(ok)}/{len(results)} read a novel; results -> {OUT}", flush=True)


if __name__ == "__main__":
    main()
