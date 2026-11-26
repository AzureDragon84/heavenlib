# -*- coding: utf-8 -*-
import logging
import urllib.parse

from lncrawl.core import Chapter, LegacyCrawler, Volume

logger = logging.getLogger(__name__)

search_path = "modules/article/search.php"
cover_image_url = "%sfiles/article/image/%s/%s/%ss.jpg"


class PiaoTian(LegacyCrawler):
    base_url = [
        "https://www.piaotian.com/",
        "https://www.ptwxz.com/",
        "https://www.piaotia.com/",
    ]
    can_search = True

    def search_novel(self, query):
        query = urllib.parse.quote(query.encode("gbk"))
        search = urllib.parse.quote(" 搜 索 ".encode("gbk"))
        data = f"searchtype=articlename&searchkey={query}&Submit={search}"
        search_url = self.scraper.origin + search_path
        headers = {
            "Cache-Control": "no-cache",
            "Content-Type": "application/x-www-form-urlencoded",
            "Origin": self.scraper.origin,
            "Referer": search_url,
        }

        response = self.post_response(
            search_url,
            headers=headers,
            data=data,
        )
        soup = self.make_soup(response, "gbk")

        results = []

        # A single match redirects the search page to that book's info page.
        if response.url.startswith("%sbookinfo/" % self.scraper.origin):
            author = soup.select("div#content table tr td[width]")[2].get_text()
            author = author.replace("\xa0", "").replace("作 者：", "")
            results.append(
                {
                    "title": soup.select_one("div#content table table table h1").get_text(),
                    "url": response.url,
                    "info": f"Author: {author}",
                }
            )

        else:
            for row in soup.select("div#content table tr")[1:]:
                title = row.select_one("td a").get_text()
                url = self.absolute_url(row.select_one("td a")["href"])
                author = row.select("td")[2].get_text()

                results.append(
                    {
                        "title": title,
                        "url": url,
                        "info": f"Author: {author}",
                    }
                )
        return results

    def read_novel_info(self):
        # The book info page doubles as the chapter list once it is rewritten:
        # https://www.piaotia.com/bookinfo/8/8866.html -> https://www.piaotia.com/html/8/8866/
        if self.novel_url.startswith("%sbookinfo/" % self.scraper.origin):
            self.novel_url = self.novel_url.replace("/bookinfo/", "/html/").replace(".html", "/")

        if self.novel_url.endswith("index.html"):
            self.novel_url = self.novel_url.replace("/index.html", "/")

        soup = self.get_soup(self.novel_url, encoding="gbk")

        possible_title = soup.select_one("div.title")
        assert possible_title, "No novel title"
        self.novel_title = possible_title.text.replace("最新章节", "").strip()
        logger.info("Novel title: %s", self.novel_title)

        possible_author = soup.select_one("div.list")
        possible_author.select_one("a").decompose()
        self.novel_author = possible_author.text.replace("作者：", "").strip()
        logger.info("Novel author: %s", self.novel_author)

        ids = self.novel_url.replace("%shtml/" % self.scraper.origin, "").split("/")
        self.novel_cover = cover_image_url % (self.scraper.origin, ids[0], ids[1], ids[1])
        logger.info("Novel cover: %s", self.novel_cover)

        for a in soup.select("div.centent ul li a"):
            chap_id = len(self.chapters) + 1
            vol_id = 1 + len(self.chapters) // 100
            if chap_id % 100 == 1:
                self.volumes.append(Volume(id=vol_id))
            self.chapters.append(
                Chapter(
                    id=chap_id,
                    volume=vol_id,
                    title=a.text,
                    url=self.absolute_url(a["href"]),
                )
            )

        logger.info("Found %d chapters", len(self.chapters))

    def download_chapter_body(self, chapter):
        headers = {"Accept": "text/html,application/xhtml+xml,application/xml;q=0.9"}
        response = self.get_response(chapter["url"], headers=headers)
        response.encoding = "gbk"
        # The site injects a font-size script where the content wrapper should be.
        raw_text = response.text.replace(
            '<script language="javascript">GetFont();</script>', '<div id="content">'
        )
        soup = self.make_soup(raw_text)

        body = soup.select_one("div#content")
        for elem in body.select("h1, script, div, table"):
            elem.decompose()

        return self.cleaner.extract_contents(body)
