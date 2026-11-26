"""Live checks: wtr-lab serie URL shape, hostednovel pagination shape."""

import json
import re
import sys
import urllib.error
import urllib.request

UA = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/126.0 Safari/537.36"
)


def get(url, data=None, headers=None, timeout=30):
    hdrs = {
        "User-Agent": UA,
        "Accept": "text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
    }
    if headers:
        hdrs.update(headers)
    req = urllib.request.Request(url, data=data, headers=hdrs)
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.status, r.geturl(), r.read()
    except urllib.error.HTTPError as e:
        return e.code, url, e.read()
    except Exception as e:  # noqa: BLE001
        return None, url, str(e).encode()


def wtrlab():
    print("=== wtr-lab ===")
    status, _, body = get(
        "https://www.wtr-lab.com/api/search",
        data=json.dumps({"text": "shadow slave"}).encode(),
        headers={"Content-Type": "application/json"},
    )
    print("search api:", status, len(body))
    raw_id = slug = None
    if status == 200:
        try:
            data = json.loads(body)
            item = data["data"][0]
            raw_id = item["raw_id"]
            slug = item["slug"]
            print("first result:", raw_id, slug)
        except Exception as e:  # noqa: BLE001
            print("search parse failed:", e, body[:300])

    if not raw_id:
        # Fall back to a known serie listed on the site front page.
        status, _, body = get("https://www.wtr-lab.com/en/")
        print("front page:", status, len(body))
        m = re.search(rb"/en/serie-(\d+)/([A-Za-z0-9\-_]+)", body)
        if m:
            raw_id, slug = m.group(1).decode(), m.group(2).decode()
            print("from front page:", raw_id, slug)
    if not raw_id:
        print("no serie found; aborting")
        return

    for label, url in [
        ("no /f", f"https://www.wtr-lab.com/en/serie-{raw_id}/{slug}"),
        ("with /f", f"https://www.wtr-lab.com/en/serie-{raw_id}/f/{slug}"),
        ("f glued", f"https://www.wtr-lab.com/en/serie-{raw_id}/f{slug}"),
    ]:
        status, final, body = get(url)
        has_next = b"__NEXT_DATA__" in body
        has_serie = b"serie_data" in body
        title = b""
        m = re.search(rb"<title>(.*?)</title>", body, re.S)
        if m:
            title = m.group(1)[:80]
        print(
            f"{label:9} {status} next_data={has_next} serie_data={has_serie} "
            f"len={len(body)} final={final}"
        )
        if title:
            print(f"          title={title!r}")


def hostednovel():
    print("\n=== hostednovel ===")
    status, _, body = get("https://hostednovel.com/")
    print("front page:", status, len(body))
    links = re.findall(rb'href="(/novel/[^"]+)"', body)
    print("novel links on front page:", len(links), links[:3])
    if not links:
        print("no novel link found; aborting")
        return
    url = "https://hostednovel.com" + links[0].decode()
    status, final, body = get(url)
    print("novel page:", status, len(body), final)

    # What the crawler looks at.
    nav = re.search(
        rb'<nav[^>]*aria-label="Pagination"[^>]*>(.*?)</nav>', body, re.S
    )
    if not nav:
        print("no pagination nav found")
        return
    hrefs = re.findall(rb'href="([^"]+)"', nav.group(1))
    print("pagination hrefs:", [h.decode() for h in hrefs])
    if hrefs:
        last = hrefs[-1].decode()
        print("last href:", last)
        print("page regex match:", re.search(r"[?&]page=(\d+)", last))
        print(
            "old extractor would give:",
            int(re.findall(r"[-+]?\d*\.\d+|\d+", last)[0]),
        )

    # Confirm page 2 actually lists different chapters.
    status2, _, body2 = get(final.split("?")[0] + "?page=2")
    print("page=2:", status2, len(body2))
    first = re.findall(rb'<li[^>]*>.*?</li>', body, re.S)[:1]
    print("page1 first li:", (first[0][:120] if first else b""))


if __name__ == "__main__":
    which = sys.argv[1] if len(sys.argv) > 1 else "all"
    if which in ("all", "wtr"):
        wtrlab()
    if which in ("all", "hosted"):
        hostednovel()
