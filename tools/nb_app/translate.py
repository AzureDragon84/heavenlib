"""Stage 1: translate one chapter through the pool (chunked, cached, length-checked)."""
from __future__ import annotations

import hashlib
import re

from llm_pool import CJK_RE
from prompts import chunk_prompt, system_prompt

MIN_LEN_RATIO = 1.2      # English chars must be at least this x the Chinese chars, else retry
TITLE_RE = re.compile(r"^\s*TITLE:[ \t]*(.*?)\s*(?:\n|$)", re.I)


class DictCache:
    """In-memory stand-in. Stage 2 swaps in a SQLite-backed cache with the same get/set API."""
    def __init__(self):
        self.d = {}

    def get(self, k):
        return self.d.get(k)

    def set(self, k, v):
        self.d[k] = v


def split_paragraphs(text: str, max_chars: int):
    """Groups paragraphs into chunks <= max_chars; splits oversize paragraphs on sentence ends."""
    paras = [p for p in re.split(r"\n+", text.strip()) if p.strip()]
    pieces = []
    for p in paras:
        while len(p) > max_chars:
            cut = max(p.rfind(c, 0, max_chars) for c in "。！？!?；")
            cut = cut + 1 if cut > max_chars // 3 else max_chars
            pieces.append(p[:cut])
            p = p[cut:]
        if p:
            pieces.append(p)
    chunks, cur, size = [], [], 0
    for p in pieces:
        if cur and size + len(p) > max_chars:
            chunks.append("\n".join(cur))
            cur, size = [], 0
        cur.append(p)
        size += len(p) + 1
    if cur:
        chunks.append("\n".join(cur))
    return chunks


def cache_key(system, prompt):
    return hashlib.sha256((system + "\x00" + prompt).encode("utf-8")).hexdigest()


class NoReadCache:
    """Wraps a cache so a re-translate really calls the model (results are still written)."""
    def __init__(self, inner):
        self.inner = inner

    def get(self, k):
        return None

    def set(self, k, v):
        self.inner.set(k, v)


def _generate(pool, system, prompt, cjk, cache, stop, task, st):
    key = cache_key(system, prompt)
    body = cache.get(key)
    if body is not None:
        st["hits"] += 1
        return body
    for _ in range(3):
        res = pool.generate(task, system, prompt, max_tokens=16000, stop=stop)
        st["calls"] += 1
        st["models"].append(res.model)
        body = res.text.strip()
        if len(body) >= MIN_LEN_RATIO * cjk:
            break
        pool.log(f"{res.model}: output looks truncated ({len(body)} chars for {cjk} CJK); retrying")
    else:
        raise RuntimeError("Chunk came back too short after 3 tries.")
    cache.set(key, body)
    return body


def translate_chapter(pool, raw_text, title_raw=None, *, censor=False, max_chars=6000,
                      cache=None, stop=None, task="translate", progress=None, glossary=None):
    """Returns {"title_en","text","models","calls","cache_hits","mode","terms_used","warnings"}.

    With glossary=None this is plain translation (mode 'none').
    With a GlossaryView: per chunk, only the terms found in that chunk are injected as {{id}} tags
    (mode 'tags'). If the model mangles the tags or ignores terms, that chunk is redone with the plain
    English names injected instead. If any chunk needed the fallback, the whole chapter is stored as
    plain text (mode 'plain') and renamed terms later mark it stale."""
    from glossary_apply import normalize_tags, render_tags, validate
    from prompts import glossary_chunk_prompt

    cache = cache if cache is not None else DictCache()
    system = system_prompt(censor)
    max_chars = max(800, min(max_chars, int(pool.max_request_tokens(task) / 0.9)))
    chunks = split_paragraphs(raw_text, max_chars)
    st = {"calls": 0, "hits": 0, "models": []}
    out, title_en, warnings, used, fell_back = [], None, [], {}, False
    for i, chunk in enumerate(chunks):
        title = title_raw if i == 0 else None
        cjk = len(CJK_RE.findall(chunk))
        terms = glossary.terms_for(chunk + (title_raw or "" if i == 0 else "")) if glossary else []
        if not terms:
            body = _generate(pool, system, chunk_prompt(chunk, title), cjk, cache, stop, task, st)
        else:
            for t in terms:
                used[t["id"]] = t["main_version"]
            body = normalize_tags(_generate(pool, system, glossary_chunk_prompt(chunk, title, terms, "tags"),
                                            cjk, cache, stop, task, st))
            issues = validate(body, terms, chunk, "tags")
            if issues:
                pool.log(f"chunk {i + 1}: tags failed ({'; '.join(issues)}); redoing with plain names")
                fell_back = True
                body = render_tags(_generate(pool, system, glossary_chunk_prompt(chunk, title, terms, "plain"),
                                             cjk, cache, stop, task, st),
                                   {t["id"]: t["en"] for t in terms})
                issues = validate(body, terms, chunk, "plain")
                if issues:
                    warnings.append(f"chunk {i + 1}: " + "; ".join(issues))
        if i == 0 and title_raw:
            m = TITLE_RE.match(body)
            if m:
                title_en, body = m.group(1).strip(), body[m.end():].strip()
        out.append(body)
        if progress:
            progress(i + 1, len(chunks))
    text = "\n\n".join(out)
    mode = "none" if glossary is None or not used else ("plain" if fell_back else "tags")
    if mode == "plain":     # tags from the chunks that did work become plain names too
        names = glossary.names()
        text, title_en = render_tags(text, names), render_tags(title_en or "", names) or None
    return {"title_en": title_en, "text": text, "models": st["models"], "calls": st["calls"],
            "cache_hits": st["hits"], "mode": mode, "terms_used": used, "warnings": warnings}
