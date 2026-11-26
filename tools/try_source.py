"""Try a specific crawler against a specific URL or search query.

Usage: python tools/try_source.py --class NovelrareCrawler --url https://...
       python tools/try_source.py --class WtrLab --search "shadow slave"
"""

import argparse
import sys
import traceback
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "lightnovel-crawler"))

from lncrawl.context import ctx  # noqa: E402
from lncrawl.core import Novel  # noqa: E402
from lncrawl.services.sources.helper import batch_import  # noqa: E402

ROOT = Path(__file__).resolve().parents[1] / "lightnovel-crawler"

ap = argparse.ArgumentParser()
ap.add_argument("--class", dest="cls", required=True)
ap.add_argument("--url")
ap.add_argument("--search")
ap.add_argument("--show", default=None, help="CSS selector to dump from the fetched page")
ap.add_argument("--limit", type=int, default=5)
args = ap.parse_args()

files = sorted(p for p in (ROOT / "sources").glob("**/*.py") if not p.name.startswith("_"))
cls = next(c for c in batch_import(*files) if c.__name__ == args.cls)
base = cls.base_url[0]
crawler = cls(origin=base, scraper=ctx.scraper.open(base, rate_limit=cls.request_rate_limit))
crawler.initialize()
print("class:", cls.__name__, "base:", base)

try:
    if args.show:
        soup = crawler.scraper.get_soup(args.url or base)
        nodes = soup.select(args.show)
        print(f"selector {args.show!r} -> {len(nodes)}")
        for n in nodes[: args.limit]:
            print("----", str(n)[:600])
        title = soup.select_one("title")
        print("page title:", title.text.strip()[:80] if title else None)
    elif args.search:
        hits = list(crawler.search(args.search))
        print("search hits:", len(hits))
        for h in hits[:5]:
            print("  ", h.title, "|", h.url)
        if hits:
            novel = Novel(url=str(hits[0].url))
            crawler.read_novel(novel)
            crawler.format_novel(novel)
            print("novel:", novel.title, "| chapters:", len(novel.chapters))
            print("titles:", [str(c.title) for c in novel.chapters[:5]])
    elif args.url:
        novel = Novel(url=args.url)
        crawler.read_novel(novel)
        crawler.format_novel(novel)
        print("novel:", novel.title, "| author:", novel.author, "| chapters:", len(novel.chapters))
        print("titles:", [str(c.title) for c in novel.chapters[:5]])
        print("last:", [str(c.title) for c in novel.chapters[-2:]])
    else:
        soup = crawler.scraper.get_soup(base)
        print("homepage links:", len(soup.select("a[href]")))
        print("page title:", (soup.select_one("title").text.strip()[:80] if soup.select_one("title") else None))
        for a in soup.select("a[href]")[: args.limit]:
            print("  ", (a.text or "").strip()[:40], "|", a.get_attr("href"))
except Exception as e:
    print("FAILED:", type(e).__name__, e)
    print(traceback.format_exc()[-1500:])
finally:
    crawler.close()
