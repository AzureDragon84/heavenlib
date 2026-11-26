"""Scrape a novel from a web page into the library.

The site list is lifted from lightnovel-crawler, which cannot travel into a notebook (its package
boots a web server, a database and Alembic), so only what a notebook needs is here: one request per
page, the chapter list, the text of a chapter.

An entry earns its place only when selectors are not enough - a URL that has to be rewritten before
it lists the chapters, a chapter list that has to be built or reordered, or text a script injects.
Everything else, and every site not listed, goes through the generic reader: the biggest group of
links that share a URL shape is the chapter list, the biggest block of text is a chapter. It also
takes over when a listed site's selectors stop matching, so a redesign degrades instead of
breaking. Adding a site is one `Site(...)` row in SITES.
"""
import re
import time
from urllib.parse import urljoin, urlparse

import requests
from bs4 import BeautifulSoup

from importers import HEADING, clean_text

USER_AGENT = ("Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) "
              "Chrome/124.0.0.0 Safari/537.36")
TIMEOUT = 30
ATTEMPTS = 3
REFUSED = (401, 403, 404, 410)          # retrying a refusal only wastes the site's time
CJK = re.compile(r"[\u4e00-\u9fff]")
DROP = "script, style, nav, footer, aside, iframe, ins"
# Lines that are the site talking, not the novel.
JUNK = re.compile(r"笔趣阁|请记住本站|最新网址|首发域名|手机版阅读网址|天才一秒记住|本章未完|记住网址"
                  r"|一秒记住|无弹窗|全文阅读|加入书签|投推荐票|上一章|下一章|返回目录|章节错误")


class ScrapeError(Exception):
    pass


def text_of(node, drop=DROP):
    """A container's text: one line per paragraph, without scripts, ads or site notices."""
    for tag in node.select(drop):
        tag.decompose()
    lines = node.get_text("\n").replace("\xa0", " ").splitlines()
    kept = [line.strip() for line in lines if line.strip() and not JUNK.search(line)]
    return clean_text("\n".join(kept))


def numbered(links):
    """Order chapter links by the last number in their URL, when they all have one."""
    tails = [re.search(r"(\d+)(?=\D*$)", urlparse(href).path) for _, href in links]
    if not links or not all(tails):
        return links
    return [links[i] for i in sorted(range(len(links)), key=lambda i: int(tails[i].group(1)))]


def generic_chapters(soup, url):
    """The biggest group of links that share a URL shape - on a book page that is its chapters."""
    host = urlparse(url).netloc
    groups = {}
    for anchor in soup.select("a[href]"):
        href = urljoin(url, anchor["href"])
        title = anchor.get_text(" ", strip=True)
        if urlparse(href).netloc != host or len(CJK.findall(title)) < 2:
            continue
        groups.setdefault(re.sub(r"\d+", "N", urlparse(href).path), []).append((title, href))
    if not groups:
        return []
    best = max(groups.values(), key=len)
    links, seen = [], set()
    for title, href in best:
        if href not in seen:
            seen.add(href)
            links.append((title, href))
    return numbered(links) if len(links) >= 3 else []


def generic_body(soup):
    """The block holding the most Chinese text that is not a pile of links."""
    best, score = None, 0
    for node in soup.select("div, article, section, td"):
        cjk = len(CJK.findall(node.get_text("", strip=True)))
        if cjk < 120:
            continue
        link_cjk = len(CJK.findall("".join(a.get_text("", strip=True) for a in node.select("a"))))
        if cjk - 4 * link_cjk > score:
            best, score = node, cjk - 4 * link_cjk
    return text_of(best) if best is not None else ""


class Site:
    """Where one site keeps the chapter list and a chapter's text.

    `catalog` rewrites the page the user copied into the page that lists every chapter;
    `prepare` repairs markup before parsing; `chapters` replaces the generic link reading.
    """

    def __init__(self, name, hosts=(), title="", toc="", body="", encoding="", trim="",
                 drop=DROP, reverse=False, catalog=None, prepare=None, chapters=None):
        self.name = name
        self.hosts = tuple(hosts)
        self.title_selector, self.trim = title, trim
        self.toc_selector, self.body_selector = toc, body
        self.encoding, self.drop, self.reverse = encoding, drop, reverse
        self._catalog, self._prepare, self._chapters = catalog, prepare, chapters

    def catalog_url(self, url):
        return self._catalog(url) if self._catalog else url

    def prepare(self, html):
        return self._prepare(html) if self._prepare else html

    def title(self, soup):
        node = soup.select_one(self.title_selector) if self.title_selector else None
        node = node or soup.select_one("h1")
        text = node.get_text(" ", strip=True) if node else ""
        if not text:
            meta = soup.select_one('meta[property="og:title"]') or soup.select_one("meta[name=title]")
            text = ((meta.get("content") or "") if meta else "") or (
                soup.title.get_text(strip=True) if soup.title else "")
        return text.replace(self.trim, "").strip() if self.trim else text.strip()

    def chapters(self, soup, url):
        if self._chapters:
            links = self._chapters(soup, url)
        elif self.toc_selector:
            links = [(a.get_text(" ", strip=True), urljoin(url, a["href"]))
                     for a in soup.select(self.toc_selector) if a.get("href")]
        else:
            links = []
        if not links:                          # these selectors found nothing: read the page blind
            links = generic_chapters(soup, url)
        return links[::-1] if self.reverse else links

    def text(self, soup):
        node = soup.select_one(self.body_selector) if self.body_selector else None
        return (text_of(node, self.drop) if node is not None else "") or generic_body(soup)


def _piaotia_catalog(url):
    # /bookinfo/11/11988.html -> /html/11/11988/
    return re.sub(r"\.html?$", "/", url.replace("/bookinfo/", "/html/"))


def _piaotia_prepare(html):
    # The chapter text is not in the page: a script writes it in, so its tag marks where it starts.
    return html.replace('<script language="javascript">GetFont();</script>', '<div id="content">')


def _69shuba_catalog(url):
    # /txt/123/ or /book/123.html -> /123/, the page that lists every chapter
    return re.sub(r"\.html?$", "/", url.split("?")[0].replace("/txt/", "/")).rstrip("/") + "/"


def _27k_catalog(url):
    # /book/123.html -> /read/123/
    return re.sub(r"\.html?$", "/", url.replace("/book/", "/read/"))


def _shuhaige_catalog(url):
    match = re.search(r"(?:shu_(\d+)\.html|/(\d+)(?:_\d+)?/?$)", url)
    book = (match.group(1) or match.group(2)) if match else ""
    return f"https://www.shuhaige.net/{book}/" if book else url


def _shuhaige_chapters(soup, url):
    # The newest few repeat above the full list, so key each chapter by its id.
    rows = {}
    for anchor in soup.select("a[href]"):
        match = re.search(r"/(\d+)/(\d+)\.html", anchor["href"])
        if match:
            rows[int(match.group(2))] = (anchor.get_text(" ", strip=True), urljoin(url, anchor["href"]))
    return [rows[key] for key in sorted(rows)]


def _ixdzs_chapters(soup, url):
    # Every chapter is /p<N>.html and the page shows only the newest page of links, so the highest
    # number seen is the last chapter - read it from all of them, not from whatever comes first.
    numbers = [int(m.group(1)) for a in soup.select("a[href*='/p']")
               for m in [re.search(r"/p(\d+)\.html", a.get("href") or "")] if m]
    if not numbers:
        return []
    return [(f"第{i}章", f"{url.rstrip('/')}/p{i}.html") for i in range(1, max(numbers) + 1)]


SITES = (
    Site("piaotia", ("piaotia.com", "piaotian.com", "ptwxz.com"), "div.title",
         "div.centent ul li a", "div#content", encoding="gbk", trim="最新章节",
         drop="h1, script, div, table", catalog=_piaotia_catalog, prepare=_piaotia_prepare),
    Site("69shuba", ("69shuba", "69shu.com", "69shu.pro", "69shu.me", "69xinshu"),
         "div.booknav2 h1", "div#catalog li a", "div.txtnav", encoding="gbk", reverse=True,
         drop="h1, div.txtinfo, div#txtright, script", catalog=_69shuba_catalog),
    Site("27k", ("27k.net",), "div.booknav2 h1 a", "div#catalog ul li a", "div.txtnav",
         trim="最新章节", drop="h1, div.txtinfo, div#txtright, div.baocuo, script",
         catalog=_27k_catalog),
    Site("shuhaige", ("shuhaige.net",), "#info h1", "", "#content",
         drop="div.bottem, div.bottem1, div.bottem2, script, style",
         catalog=_shuhaige_catalog, chapters=_shuhaige_chapters),
    Site("ixdzs", ("ixdzs",), "div.n-text h1", "", "article.page-content",
         drop="p.abg, script, style", chapters=_ixdzs_chapters),
)

GENERIC = Site("generic")


def site_for(url):
    """The listed site whose hosts match, else the generic reader, which reads anything."""
    host = urlparse(url).netloc.lower()
    return next((site for site in SITES if any(name in host for name in site.hosts)), GENERIC)


def _decode(site, response):
    """The page as text: the site's charset, else the page's own <meta>, else its best guess."""
    charset = site.encoding
    if not charset:
        match = re.search(rb'(?:char|encoding)set=["\']?([\w-]+)', response.content[:4096])
        charset = match.group(1).decode("ascii", "ignore") if match else response.apparent_encoding
    try:
        return response.content.decode(charset or "utf-8", errors="replace")
    except LookupError:
        return response.content.decode("utf-8", errors="replace")


def page(site, session, url):
    """One page as soup, with a few retries."""
    last = ""
    for attempt in range(ATTEMPTS):
        try:
            response = session.get(url, timeout=TIMEOUT)
            if response.status_code == 200:
                return BeautifulSoup(site.prepare(_decode(site, response)), "html.parser")
            last = f"HTTP {response.status_code}"
            if response.status_code in REFUSED:
                break
        except requests.RequestException as error:
            last = type(error).__name__
        time.sleep(1 + attempt)
    raise ScrapeError(f"{url}: {last}")


def scrape(url, first=1, last=0, delay=0.5, session=None, progress=None):
    """Read the chapter list, then every chapter in [first, last] (last=0: to the end).

    A chapter that will not load is skipped and its number returned in "failed", so one dead page
    cannot lose a 1000-chapter book. Chapter numbers are positions in the full list, so scraping
    the rest of the book later lands on the same numbers.
    """
    site = site_for(url)
    session = session or requests.Session()
    session.headers.setdefault("User-Agent", USER_AGENT)
    catalog = site.catalog_url(url)
    soup = page(site, session, catalog)
    title = site.title(soup)
    links = site.chapters(soup, catalog)
    if not links:
        raise ScrapeError(f"no chapter links on {catalog} - is that the book's page?")

    wanted = links[max(first - 1, 0):(last or len(links))]
    chapters, failed = [], []
    for done, (chapter_title, chapter_url) in enumerate(wanted, start=1):
        number = max(first, 1) + done - 1        # position in the full list, not in this slice
        try:
            text = site.text(page(site, session, chapter_url))
        except ScrapeError:
            text = ""
        if text:
            chapters.append({"number": number, "title": chapter_title, "text": text})
        else:
            failed.append(number)
        if progress:
            progress(done, len(wanted))
        if delay and done < len(wanted):
            time.sleep(delay)
    return {"title": title or "Untitled", "source": site.name,
            "chapters": chapters, "failed": failed, "total": len(links)}


def to_txt(book):
    """The whole novel as one file that importers.import_txt_files reads back unchanged."""
    parts = []
    for chapter in book["chapters"]:
        heading = (chapter["title"] if HEADING.match(chapter["title"])
                   else f"第{chapter['number']}章 {chapter['title']}".strip())
        parts.append(f"{heading}\n\n{chapter['text']}\n")
    return "\n".join(parts)
