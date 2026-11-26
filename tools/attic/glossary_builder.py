"""Builds a novel's translation glossary before any chapter is translated.

The chapter translator learns terms as it goes: each chapter's `new_terms` are
merged into `NovelGlossary` after the fact, so a name first seen in chapter 5
can still be rendered three different ways in chapter 1. This service settles
the names up front: it scans every chapter locally for candidate names, asks
the LLM to choose one English rendering per candidate, and writes the result
into the same glossary row the chapter translator reads.

Ported from the standalone Colab notebook's `extract_glossary.py`, with the
parts that notebook relies on (its own SQLite store, batch bookkeeping, jieba)
removed: storage is `NovelGlossary`, progress is the glossary itself, and the
local scan is a plain n-gram pass so no extra dependency is needed.

Only CJK source novels are handled; the candidate scan looks for Chinese names
and the prompt asks for Chinese-to-English renderings.
"""

from hashlib import sha1
import logging
import os
import re
import time
from typing import Dict, Iterable, List, Optional, Tuple

from bs4 import BeautifulSoup
import httpx

from ..context import ctx
from ..enums import LanguageCode
from ..exceptions import AbortedException

logger = logging.getLogger(__name__)

CJK_TEXT = re.compile(r"[\u3400-\u9fff]")
CJK_RUN = re.compile(r"[\u4e00-\u9fff]+")
CJK_WORD = re.compile(r"[\u4e00-\u9fff]{2,8}")
BRACKET_RE = re.compile(r"[【《]([^】》\n]{2,16})[】》]")
# "第1章", "第二百零三节": the marker repeats on every chapter and is never a
# name. Only the marker goes, so a chapter that opens with "第一章 青云宗…" keeps
# its text (and a name in the title still counts).
HEADING_MARK = re.compile(r"第[0-9零一二三四五六七八九十百千万两]+[章节回卷]")

# Characters that never start or end a name, so grams touching them are cuts.
STOP_EDGE = set("的了是在我你他她它们这那有不就也都和与着过吗呢吧啊之而但把被让对从向给说道")

# Gemini's OpenAI-compatible endpoint. Requests carry only these fields: an
# unknown one is itself a 400 that names the field, never a wrong key.
GEMINI_BASE = "https://generativelanguage.googleapis.com/v1beta/openai"
GEMINI_MODELS = "https://generativelanguage.googleapis.com/v1beta/models"

SYSTEM = (
    "You are an expert Chinese-to-English web novel translator building a "
    "consistent translation glossary. Answer in the exact compact format "
    "requested, with no commentary."
)

PROMPT = """Below are candidate terms found automatically in a Chinese web novel.
Keep a candidate only if it is a character name, place, sect/organization, skill/technique, item, title/rank, or a recurring invented term. Omit ordinary words, word fragments and bad cuts.

KNOWN GLOSSARY (already decided; reuse these renderings for any part of a term, never change them):
{known}

CANDIDATES (id | term | count | context snippets):
{cands}

Rules:
- Personal names: pinyin, family name first (e.g. Li Wei). Do not translate their meaning.
- Techniques, items, ranks, titles: natural English in Title Case.
- Sects, places, realms: translate clear phrases, otherwise pinyin. Keep suffixes consistent with KNOWN.

Output one line per KEPT term, tab-separated: id<TAB>English<TAB>type
type is one of: character, place, skill, item, other.
Omit rejected candidates. If nothing is kept, output NONE."""


def _code(lang) -> str:
    return lang.value if isinstance(lang, LanguageCode) else str(lang)


def _plain_text(html: str) -> str:
    return BeautifulSoup(html or "", "html.parser").get_text("\n", strip=True)


# --------------------------------------------------------------------- candidates


def find_candidates(
    texts: List[str],
    known: Iterable[str] = (),
    *,
    min_freq: int = 3,
    max_candidates: int = 800,
) -> List[Dict]:
    """Candidate terms from the whole book, in first-appearance order.

    A name that is bracketed (`【青云宗】`) counts as if it appeared `min_freq`
    times, since the author is marking it as a term. Frequent 2-4 character runs
    fill in everything else; a run contained in a longer run of nearly the same
    count is a cut of that longer term and is dropped.
    """
    counts: Dict[str, int] = {}
    first: Dict[str, int] = {}

    for index, text in enumerate(texts):
        text = HEADING_MARK.sub(" ", text)

        for match in BRACKET_RE.finditer(text):
            term = match.group(1)
            counts[term] = counts.get(term, 0) + min_freq
            first.setdefault(term, index)

        for run in CJK_RUN.findall(text):
            size = len(run)
            for width in (2, 3, 4):
                if size < width:
                    break
                for start in range(size - width + 1):
                    gram = run[start : start + width]
                    if gram[0] in STOP_EDGE or gram[-1] in STOP_EDGE:
                        continue
                    counts[gram] = counts.get(gram, 0) + 1
                    first.setdefault(gram, index)

    kept = {term: n for term, n in counts.items() if n >= min_freq and term not in known}
    dropped = set()
    by_length = sorted(kept, key=len, reverse=True)
    for short in by_length:
        for long in by_length:
            if len(long) <= len(short):
                break
            if short in long and kept[long] >= 0.9 * kept[short]:
                dropped.add(short)
                break

    ranked = [(t, n) for t, n in kept.items() if t not in dropped]
    ranked.sort(key=lambda item: (first[item[0]], -item[1]))
    ranked = ranked[:max_candidates]

    snippets: Dict[str, List[str]] = {term: [] for term, _ in ranked}
    for text in texts:
        for term in snippets:
            if len(snippets[term]) >= 2:
                continue
            position = text.find(term)
            if position < 0:
                continue
            window = text[max(0, position - 24) : position + len(term) + 24]
            window = " ".join(window.split())
            if window and window not in snippets[term]:
                snippets[term].append(window)

    return [
        {"zh": term, "freq": freq, "first": first[term], "snips": snippets[term]}
        for term, freq in ranked
    ]


def make_batches(candidates: List[Dict], *, window: int = 10, per_request: int = 150):
    """Group by the chapter the term first appears in, so early names settle
    first and later batches can reuse them."""
    groups: Dict[int, List[Dict]] = {}
    for candidate in candidates:
        groups.setdefault(candidate["first"] // max(1, window), []).append(candidate)
    batches = []
    for key in sorted(groups):
        items = groups[key]
        for part in range(0, len(items), per_request):
            batches.append({"cands": items[part : part + per_request]})
    return batches


def batch_key(batch: Dict) -> str:
    raw = "\n".join(candidate["zh"] for candidate in batch["cands"])
    return sha1(raw.encode("utf-8")).hexdigest()[:10]


def parse_tsv(text: str, valid_ids: Iterable[int]) -> Dict[int, str]:
    """`{id: english}` from a reply that may also carry prose or fences."""
    allowed = set(valid_ids)
    picked: Dict[int, str] = {}
    for line in (text or "").replace("```", "").splitlines():
        line = line.strip()
        if not line or line.upper() == "NONE":
            continue
        parts = [p.strip() for p in (line.split("\t") if "\t" in line else line.split("|"))]
        if len(parts) < 2 or not parts[0].isdigit():
            continue
        index = int(parts[0])
        if index in allowed and parts[1] and len(parts[1]) <= 80:
            picked[index] = parts[1]
    return picked


def _known_lines(known: Dict[str, str], candidates: List[Dict], cap: int = 60) -> str:
    blob = "".join(c["zh"] + "".join(c["snips"]) for c in candidates)
    lines = [f"{zh}={en}" for zh, en in known.items() if zh in blob]
    return "\n".join(lines[:cap]) or "(none yet)"


# --------------------------------------------------------------------- transport


class ChatError(RuntimeError):
    """A refused request. The status decides whether a retry is worth it."""

    def __init__(self, message: str, status: Optional[int] = None) -> None:
        self.status = status
        super().__init__(message)


class GlossaryChat:
    """Minimal chat client over Gemini's OpenAI-compatible endpoint.

    Keys come from the translator's own configured providers, so there is no
    second place to keep a Gemini key: every provider whose base URL is Google's
    contributes one lane, and calls rotate across them. Configure several
    providers (one per key) and this both spreads the load and keeps working
    when one key hits its daily cap.
    """

    def __init__(self, signal=None) -> None:
        self.signal = signal
        self._lanes = self._resolve_lanes()
        self._next = 0
        self._client = httpx.Client(timeout=httpx.Timeout(600.0, connect=30.0))

    def close(self) -> None:
        self._client.close()

    @staticmethod
    def _resolve_lanes() -> List[Tuple[str, str, str]]:
        """[(base_url, api_key, model)] for every usable Gemini provider."""
        lanes: List[Tuple[str, str, str]] = []
        try:
            config = ctx.translator.engine.config
            for provider in config.providers:
                base = (provider.base_url or "").rstrip("/")
                if provider.kind != "openai" or not provider.api_key:
                    continue
                if "generativelanguage.googleapis.com" not in base:
                    continue
                models = [
                    engine.model
                    for engine in config.engines
                    if engine.provider == provider.id and engine.enabled and engine.model
                ]
                lanes.append(
                    (base, provider.api_key, models[0] if models else "gemini-flash-latest")
                )
        except Exception:
            logger.debug(
                "Could not read Gemini providers from the translator config", exc_info=True
            )

        fallback = os.getenv("GEMINI_API_KEY", "").strip()
        if fallback:
            lanes.append((GEMINI_BASE, fallback, "gemini-flash-latest"))
        return lanes

    def _post(self, lane: Tuple[str, str, str], system: str, prompt: str, max_tokens: int) -> str:
        base, key, model = lane
        messages = []
        if system:
            messages.append({"role": "system", "content": system})
        messages.append({"role": "user", "content": prompt})
        response = self._client.post(
            f"{base}/chat/completions",
            json={
                "model": model,
                "messages": messages,
                "temperature": 0.3,
                "max_tokens": int(max_tokens),
            },
            headers={"Authorization": f"Bearer {key}"},
        )
        if response.status_code >= 400:
            # The key travels in a header only, so the body is safe to surface.
            raise ChatError(
                f"Gemini refused the request ({response.status_code}): "
                f"{' '.join(response.text.split())[:300]}",
                status=response.status_code,
            )
        data = response.json()
        choices = data.get("choices") or [{}]
        content = (choices[0].get("message") or {}).get("content") or ""
        if not content.strip():
            raise ChatError("Gemini returned an empty answer (blocked or filtered)")
        return content

    @property
    def ready(self) -> bool:
        return bool(self._lanes)

    def ask(self, system: str, prompt: str, *, max_tokens: int = 8000, retries: int = 4) -> str:
        if not self._lanes:
            raise ChatError(
                "No Gemini key is configured. Add one in the translator dashboard "
                "(Providers), or set GEMINI_API_KEY."
            )
        last: Optional[Exception] = None
        for attempt in range(retries):
            if self.signal is not None and self.signal.is_set():
                raise AbortedException()
            lane = self._lanes[self._next % len(self._lanes)]
            self._next += 1
            try:
                return self._post(lane, system, prompt, max_tokens)
            except ChatError as error:
                last = error
                if error.status not in (429, 500, 502, 503, 504):
                    break
                delay = 5
            except httpx.HTTPError as error:
                last = error
                delay = 5
            time.sleep(min(delay * (attempt + 1), 65))
        raise ChatError(f"Glossary build failed: {last}")


# --------------------------------------------------------------------- build


def collect_chapter_texts(novel_id: str, limit: int = 3000) -> List[str]:
    """Plain text of every crawled chapter, in reading order."""
    chapters = [c for c in ctx.chapters.list(novel_id=novel_id) if c.is_available]
    chapters.sort(key=lambda c: c.serial)
    texts = []
    for chapter in chapters[:limit]:
        try:
            texts.append(_plain_text(ctx.files.load_text(chapter.content_file)))
        except Exception:
            logger.debug("Could not read chapter %s", chapter.serial, exc_info=True)
    return texts


def build_glossary(
    novel_id: str,
    target,
    *,
    signal=None,
    min_freq: int = 3,
    batch_size: int = 10,
    max_candidates: int = 800,
    max_terms: int = 400,
) -> Dict[str, int]:
    """Scan, ask, merge. Safe to re-run: terms already in the glossary are
    skipped, so a second run only picks up what the first one missed."""
    language = _code(target)
    texts = collect_chapter_texts(novel_id)
    if not texts:
        raise RuntimeError("This novel has no chapter content to scan")

    joined = "\n".join(texts[:50])
    if not CJK_TEXT.search(joined):
        raise RuntimeError("The local glossary scan only handles CJK source text")

    known = dict(ctx.novels.list_glossaries(novel_id, LanguageCode(language)).get(language) or {})
    before = len(known)
    room = max(0, max_terms - before)
    stats = {"chapters": len(texts), "known": before, "candidates": 0, "batches": 0, "added": 0}

    if room == 0:
        logger.info("Glossary already holds %d terms; nothing to add", before)
        return stats

    candidates = find_candidates(
        texts,
        known,
        min_freq=min_freq,
        max_candidates=min(max_candidates, room * 3),
    )
    batches = make_batches(candidates, window=batch_size)
    stats["candidates"] = len(candidates)
    stats["batches"] = len(batches)
    if not candidates:
        return stats

    chat = GlossaryChat(signal=signal)
    try:
        if not chat.ready:
            raise RuntimeError(
                "No Gemini key is configured. Add one in the translator dashboard "
                "(Providers), or set GEMINI_API_KEY."
            )
        for index, batch in enumerate(batches, 1):
            if signal is not None and signal.is_set():
                raise AbortedException()
            if len(known) >= max_terms:
                break

            live = [c for c in batch["cands"] if c["zh"] not in known]
            if not live:
                continue

            numbered = {i: c for i, c in enumerate(live, 1)}
            lines = [
                f"{i} | {c['zh']} | {c['freq']} | " + " ¦ ".join(c["snips"])
                for i, c in numbered.items()
            ]
            prompt = PROMPT.format(known=_known_lines(known, live), cands="\n".join(lines))
            try:
                raw = chat.ask(SYSTEM, prompt)
            except RuntimeError:
                # One refused batch should not throw away the ones already merged.
                logger.warning("Glossary batch %d/%d failed", index, len(batches), exc_info=True)
                continue

            picked = parse_tsv(raw, numbered)
            if not picked:
                logger.info("Glossary batch %d/%d returned nothing usable", index, len(batches))
                continue

            merged = dict(known)
            for i, english in picked.items():
                term = numbered[i]["zh"]
                if term not in merged and len(merged) < max_terms:
                    merged[term] = english
            added = len(merged) - len(known)
            if added:
                ctx.novels.update_glossary(novel_id, LanguageCode(language), merged)
                known = merged
                stats["added"] += added
            logger.info(
                "Glossary batch %d/%d: +%d terms (%d total)",
                index,
                len(batches),
                added,
                len(known),
            )
    finally:
        chat.close()

    return stats
