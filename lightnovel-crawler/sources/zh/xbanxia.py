import logging
import re
from typing import List

from lncrawl.core import Chapter, LegacyCrawler, SearchResult, Volume

logger = logging.getLogger(__name__)

search_url = "https://www.xbanxia.com/modules/article/search_t.php"
headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:128.0) Gecko/20100101 Firefox/128.0",
    "Content-Type": "application/x-www-form-urlencoded",
    "Origin": "https://www.xbanxia.com",
    "Referer": "https://www.xbanxia.com/",
    "Cookie": "jieqiUserCharset=utf-8;",
}


class Xbanxia(LegacyCrawler):
    base_url = [
        "https://www.xbanxia.com/",
    ]
    has_manga = False
    has_mtl = False

    @staticmethod
    def _canonical_url(url: str) -> str:
        return re.sub(
            r"^https?://(?:www\.)?xbanxia\.com",
            "https://www.xbanxia.com",
            url.strip(),
        )

    def search_novel(self, query: str) -> List[SearchResult]:
        logger.debug(f"Searching {query} on Xbanxia")

        data = {"searchkey": f"{query}", "Submit": ""}
        soup = self.post_soup(
            search_url,
            data,
            headers=headers,
        )

        # The search page lists every match; it used to redirect to the closest one.
        results: List[SearchResult] = []
        for item in soup.select("div.pop-books2 ol li.pop-book2"):
            link = item.select_one("a[href*='/books/']")
            title = item.select_one("h2.pop-tit")
            if not (link and title):
                continue
            author = item.select_one("span.pop-intro")
            results.append(
                SearchResult(
                    title=title.get_text().strip(),
                    url=self._canonical_url(link["href"]),
                    info=f"Author: {author.get_text().strip()}" if author else "",
                )
            )
        return results

    def read_novel_info(self):
        logger.debug("Visiting %s", self.novel_url)
        soup = self.get_soup(self.novel_url)

        possible_title = soup.select_one("div.book-describe h1")
        assert possible_title, "No novel title"
        self.novel_title = possible_title.text
        logger.info("Novel title: %s", self.novel_title)

        author = soup.find_all(href=re.compile("author"))
        if len(author) == 2:
            self.novel_author = author[0].text + " (" + author[1].text + ")"
        else:
            self.novel_author = author[0].text
        logger.info("Novel author: %s", self.novel_author)

        self.novel_cover = self.absolute_url(soup.select_one("div.book-img img")["data-original"])
        logger.info("Novel cover: %s", self.novel_cover)

        for possible_genre in soup.select("div.book-describe p"):
            if possible_genre.text.startswith("類型︰"):
                self.novel_tags.append(possible_genre.text.replace("類型︰", "").strip())
        logger.info("Novel tags: %s", self.novel_tags)

        possible_synopsis = soup.select_one("div.book-describe .describe-html")
        if possible_synopsis:
            self.novel_synopsis = self.cleaner.extract_contents(possible_synopsis)
        logger.info("Novel synopsis: %s", self.novel_synopsis)

        for div in soup.select("div.book-list ul li"):
            vol_id = len(self.chapters) // 100 + 1
            if len(self.chapters) % 100 == 0:
                self.volumes.append(Volume(id=vol_id))

            for a in div.select("a"):
                ch_id = len(self.chapters) + 1
                self.chapters.append(
                    Chapter(
                        id=ch_id,
                        volume=vol_id,
                        title=a.text,
                        url=self.absolute_url(a["href"]),
                    )
                )

        logger.debug("%d chapters and %d volumes found", len(self.chapters), len(self.volumes))

    def download_chapter_body(self, chapter):
        soup = self.get_soup(chapter["url"])

        contents = soup.select_one("div#nr1")
        if not contents:
            return ""
        return self.cleaner.extract_contents(contents)
