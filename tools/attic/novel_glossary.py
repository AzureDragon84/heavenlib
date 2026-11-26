from ....enums import JobType
from ...glossary_builder import build_glossary
from ._base import BaseHandler, HandlerException


class GlossaryHandler(BaseHandler):
    @staticmethod
    def can_activate(job) -> bool:
        return job.type == JobType.GLOSSARY

    def run(self) -> None:
        novel_id = self.job.extra.get("novel_id")
        if not novel_id:
            raise HandlerException("No novel id")

        language = self.job.extra.get("language")
        if not language:
            raise HandlerException("No target language")

        if not self.job.is_running:
            self._set_running()

        stats = build_glossary(novel_id, language, signal=self.signal)
        self._set_extra(glossary=stats)
