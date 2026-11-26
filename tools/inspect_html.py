"""Dump HTML of selected elements from a URL using the crawler's own scraper session.

Usage: python tools/inspect_html.py URL SELECTOR [LIMIT] [--encoding gb2312] [--attr name]
"""

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "lightnovel-crawler"))

from scraper import extract_base  # noqa: E402

from lncrawl.context import ctx  # noqa: E402

url = sys.argv[1]
selector = sys.argv[2]
limit = 5
enc = None
attr = None
args = sys.argv[3:]
i = 0
while i < len(args):
    if args[i] == "--encoding":
        enc = args[i + 1]
        i += 2
    elif args[i] == "--attr":
        attr = args[i + 1]
        i += 2
    else:
        limit = int(args[i])
        i += 1

origin = extract_base(url)
scraper = ctx.scraper.open(origin)
soup = scraper.get_soup(url, encoding=enc) if enc else scraper.get_soup(url)
nodes = soup.select(selector)
print(f"matched {len(nodes)} for {selector!r} on {url}")
for n in nodes[:limit]:
    if attr:
        print(f"[{attr}] = {n.get_attr(attr)!r}")
    else:
        print("----")
        print(str(n)[:1500])
