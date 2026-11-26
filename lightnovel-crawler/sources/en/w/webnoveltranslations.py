# -*- coding: utf-8 -*-
"""wntl.net (formerly webnoveltranslations.com).

The site moved to wntl.net and was rebuilt as a JavaScript app, so the old
Madara template no longer matches. It exposes the same data as JSON through
/api/novels, /api/chapters/<novel> and /api/chapter-content/<novel>/<file>.
"""

import html
import logging
from urllib.parse import quote

from lncrawl.core import Chapter, LegacyCrawler, SearchResult

logger = logging.getLogger(__name__)


class WebNovelTranslationsCrawler(LegacyCrawler):
    base_url = "https://wntl.net/"
    can_search = True
    request_rate_limit = 2

    @property
    def api_url(self) -> str:
        return self.scraper.origin.rstrip("/") + "/api"

    def novel_id_from_url(self, url: str) -> str:
        path = url.split("?")[0].split("#")[0].strip("/")
        if "/series/" in path:
            return path.split("/series/")[-1].split("/")[0]
        return path.split("/")[-1]

    def search_novel(self, query: str):
        data = self.get_json(f"{self.api_url}/novels?search={quote(query)}")
        results = []
        for novel in data.get("novels", []):
            info = "Author: %s | Chapters: %s" % (
                novel.get("author") or "Unknown",
                novel.get("chapterCount") or "?",
            )
            results.append(
                SearchResult(
                    title=novel["title"],
                    url=f"{self.scraper.origin.rstrip('/')}/series/{novel['id']}",
                    info=info,
                )
            )
        return results

    def read_novel_info(self):
        self.novel_id = self.novel_id_from_url(self.novel_url)
        logger.debug("Novel id: %s", self.novel_id)

        novels = self.get_json(f"{self.api_url}/novels").get("novels", [])
        data = next((novel for novel in novels if novel["id"] == self.novel_id), None)
        if not data:
            raise Exception("Novel not found: %s" % self.novel_id)

        self.novel_title = data["title"]
        self.novel_author = data.get("author") or ""
        self.novel_synopsis = data.get("description") or ""
        logger.info("Novel title: %s", self.novel_title)

        if data.get("cover"):
            self.novel_cover = self.absolute_url(data["cover"])
        genre = data.get("genre")
        if isinstance(genre, str) and genre.strip():
            self.novel_tags = [genre.strip()]
        elif isinstance(genre, list):
            self.novel_tags = [tag for tag in genre if isinstance(tag, str)]

        chapters = self.get_json(f"{self.api_url}/chapters/{self.novel_id}")
        for item in chapters.get("chapters", []):
            self.chapters.append(
                Chapter(
                    id=int(item["number"]),
                    title=item["title"],
                    url=f"{self.scraper.origin.rstrip('/')}/read/{self.novel_id}/{item['number']}",
                    file_name=item["file"],
                )
            )

    def download_chapter_body(self, chapter):
        file_name = chapter.get("file_name") or f"{chapter['id']}.md"
        url = f"{self.api_url}/chapter-content/{self.novel_id}/{file_name}"
        text = self.get_response(url).text

        paragraphs = [
            html.escape(line.strip()) for line in text.split("\n\n") if line.strip()
        ]
        return "\n".join(f"<p>{paragraph}</p>" for paragraph in paragraphs)
