# -*- coding: utf-8 -*-
import logging
import re
from typing import Dict, List, Tuple

from lncrawl.core import Chapter, LegacyCrawler
from lncrawl.exceptions import LNException

logger = logging.getLogger(__name__)

CHAPTER_NUMBER = re.compile(r"/chapter-(\d+)")


class NovelrareCrawler(LegacyCrawler):
    base_url = "https://novelrare.com/"

    def read_novel_info(self):
        soup = self.get_soup(self.novel_url)

        possible_title = soup.select_one("h1.ne-novel-title, #manga-title h1, .post-title h1")
        if possible_title:
            self.novel_title = possible_title.get_text(strip=True)

        logger.info("Novel title: %s", self.novel_title)

        possible_synopsis = soup.select_one("div[aria-labelledby='manga-info'] p")
        if possible_synopsis:
            self.novel_synopsis = possible_synopsis.get_text()

        img_src = soup.select_one("div.summary_image img")
        if img_src:
            self.novel_cover = self.absolute_url(img_src["src"])

        chapters: Dict[str, str] = {}
        for a in soup.select("ul.ne-chapter-list li a[href]"):
            self._collect(chapters, a)

        # The novel page lists only the latest chapters. The archive page behind
        # "All Chapters" prints the first fifty; the theme exposes no pager and no
        # REST route for the rest, so this is the whole table of contents the site
        # hands out.
        all_link = soup.select_one("a.ne-all-chapters-link[href]")
        if all_link:
            try:
                archive = self.get_soup(self.absolute_url(all_link["href"]))
                for a in archive.select("ul.ne-chapter-list li a[href]"):
                    self._collect(chapters, a)
            except Exception:
                logger.warning("Failed to fetch the chapter archive", exc_info=True)

        if not chapters:
            raise LNException("Failed to parse chapter list")

        ordered: List[Tuple[int, str, str]] = []
        for index, (url, title) in enumerate(chapters.items()):
            match = CHAPTER_NUMBER.search(url)
            ordered.append((int(match[1]) if match else index, title, url))
        ordered.sort(key=lambda item: item[0])

        for chap_id, (_, title, url) in enumerate(ordered, start=1):
            self.chapters.append(Chapter(id=chap_id, title=title, url=url))

        logger.info("Found %d chapters", len(self.chapters))

    def _collect(self, chapters: Dict[str, str], tag):
        url = self.absolute_url(tag["href"])
        title = tag.get_text(" ", strip=True)
        if url and title:
            chapters[url] = title

    def download_chapter_body(self, chapter):
        soup = self.get_soup(chapter["url"])
        content = soup.select_one("div.text-left")
        return self.cleaner.extract_contents(content)
