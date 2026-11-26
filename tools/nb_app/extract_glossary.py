"""Token-minimal glossary building into ONE master glossary per novel.

1. Free local pass over ALL chapters (jieba, or an n-gram fallback if jieba is missing) finds
   candidate names/places/skills and keeps those seen >= min_freq times.
2. Candidates are grouped into batches by the chapter where each first appears
   (batch_size chapters per batch, default 10), so early chapters' names are settled first.
3. Each batch sends only candidates plus two short snippets, with the master glossary entries that
   touch those snippets as context, and asks for compact TSV. Output is merged into the master
   glossary right away and the batch is recorded, so a disconnect loses at most one batch.
4. Names assigned in earlier batches are never changed by later ones (see glossary.py).
"""
from __future__ import annotations

import hashlib
import re
from collections import Counter

from llm_pool import estimate_tokens
from translate import DictCache, cache_key

CJK_RUN = re.compile(r"[\u4e00-\u9fff]+")
CJK_WORD = re.compile(r"[\u4e00-\u9fff]{2,8}")
BRACKET_RE = re.compile(r"[【《]([^】》\n]{2,16})[】》]")
PROPER_FLAGS = {"nr", "ns", "nt", "nz"}
STOP_EDGE = set("的了是在我你他她它们这那有不就也都和与着过吗呢吧啊之而但把被让对从向给说道")

SYSTEM = ("You are an expert Chinese-to-English web novel translator building a consistent "
          "translation glossary. Answer in the exact compact format requested, with no commentary.")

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

Output one line per KEPT term, tab-separated: id<TAB>English<TAB>type<TAB>gender
type is one of: character, place, skill, item, other. gender is m, f or - (characters only, else -).
Omit rejected candidates. If nothing is kept, output NONE."""


def _snip(text, i, n, s=24):
    return text[max(0, i - s): i + n + s].replace("\n", " ")


# ----------------------------------------------------------------------------- local pass
def _count_jieba(chapters, progress):
    import jieba.posseg as pseg
    counts, first = Counter(), {}
    for k, (idx, text) in enumerate(chapters):
        for pair in pseg.cut(text):
            w = pair.word
            if pair.flag in PROPER_FLAGS and CJK_WORD.fullmatch(w):
                counts[w] += 1
                first.setdefault(w, k)
        for m in BRACKET_RE.finditer(text):
            counts[m.group(1)] += 1
            first.setdefault(m.group(1), k)
        if progress and k % 50 == 0:
            progress(k, len(chapters))
    return counts, first


def _count_ngrams(chapters, min_freq, progress):
    """Fallback when jieba is unavailable: frequent 2-4 character runs, longest-first pruning."""
    counts, first = Counter(), {}
    for k, (idx, text) in enumerate(chapters):
        for m in BRACKET_RE.finditer(text):
            counts[m.group(1)] += min_freq     # bracketed names are almost always terms
            first.setdefault(m.group(1), k)
        for run in CJK_RUN.findall(text):
            L = len(run)
            for n in (2, 3, 4):
                for i in range(L - n + 1):
                    g = run[i:i + n]
                    if g[0] in STOP_EDGE or g[-1] in STOP_EDGE:
                        continue
                    counts[g] += 1
                    first.setdefault(g, k)
        if progress and k % 50 == 0:
            progress(k, len(chapters))
    kept = {w: c for w, c in counts.items() if c >= min_freq}
    drop = set()                               # drop a gram if a longer one containing it is nearly as frequent
    by_len = sorted(kept, key=len, reverse=True)
    for w in by_len:
        for v in by_len:
            if len(v) <= len(w):
                break
            if w in v and kept[v] >= 0.9 * kept[w]:
                drop.add(w)
                break
    return Counter({w: c for w, c in kept.items() if w not in drop}), first


def find_candidates(chapters, known=(), rejected=(), min_freq=5, max_candidates=800,
                    use_jieba=True, progress=None):
    """chapters: list of (chapter_id, text) in reading order.
    Returns [{'zh','freq','first','snips'}] sorted by first appearance, then frequency."""
    counts = first = None
    if use_jieba:
        try:
            counts, first = _count_jieba(chapters, progress)
        except Exception:
            counts = None
    if counts is None:
        counts, first = _count_ngrams(chapters, min_freq, progress)
    skip = set(known) | set(rejected)
    ranked = [(w, c) for w, c in counts.most_common() if c >= min_freq and w not in skip][:max_candidates]
    snips = {w: [None, None] for w, _ in ranked}
    for idx, text in chapters:
        for w in snips:
            i = text.find(w)
            if i != -1:
                s = _snip(text, i, len(w))
                if snips[w][0] is None:
                    snips[w][0] = s
                snips[w][1] = s
    out = []
    for w, c in ranked:
        sn = [s for s in dict.fromkeys(snips[w]) if s]
        out.append({"zh": w, "freq": c, "first": first[w], "snips": sn})
    out.sort(key=lambda d: (d["first"], -d["freq"]))
    return out


# ----------------------------------------------------------------------------- batching
def make_batches(cands, batch_size=10, max_terms_per_request=150):
    groups = {}
    for c in cands:
        groups.setdefault(c["first"] // max(1, batch_size), []).append(c)
    batches = []
    for g in sorted(groups):
        items = groups[g]
        for p in range(0, len(items), max_terms_per_request):
            batches.append({"window": g, "part": p // max_terms_per_request,
                            "cands": items[p:p + max_terms_per_request]})
    return batches


def _batch_key(b):
    h = hashlib.sha1("\n".join(c["zh"] for c in b["cands"]).encode("utf-8")).hexdigest()[:10]
    return f"w{b['window']}p{b['part']}:{h}"


def _known_lines(store, novel_id, cands, cap=60):
    blob = "".join(c["zh"] + "".join(c["snips"]) for c in cands)
    lines = []
    for t in store.list_terms(novel_id):
        if t["zh"] in blob:
            lines.append(f"{t['zh']}={t['en']}")
            if len(lines) >= cap:
                break
    return "\n".join(lines) or "(none yet)"


def parse_tsv(text, valid_ids):
    """Returns ({id: (en, type, gender)}, said_none). Tolerates | or tabs, stray prose and fences."""
    out, none = {}, False
    for line in (text or "").replace("```", "").splitlines():
        line = line.strip()
        if not line:
            continue
        if line.upper() == "NONE":
            none = True
            continue
        parts = [p.strip() for p in (line.split("\t") if "\t" in line else line.split("|"))]
        if len(parts) < 2 or not parts[0].isdigit():
            continue
        i = int(parts[0])
        if i in valid_ids and parts[1] and len(parts[1]) <= 80:
            typ = parts[2].lower() if len(parts) > 2 else "other"
            gen = parts[3].lower() if len(parts) > 3 else ""
            out[i] = (parts[1], typ, "" if gen in ("-", "") else gen[:1])
    return out, none


# ----------------------------------------------------------------------------- run
def build_glossary(pool, store, novel_id, chapters, *, batch_size=10, min_freq=5, max_candidates=800,
                   max_terms_per_request=150, use_jieba=True, cache=None, stop=None,
                   progress=None, log=print):
    """Resumable. Re-running skips finished batches and never re-sends rejected candidates."""
    cache = cache if cache is not None else DictCache()
    cands = find_candidates(chapters, store.known_zh(novel_id), store.rejected(novel_id),
                            min_freq, max_candidates, use_jieba)
    batches = make_batches(cands, batch_size, max_terms_per_request)
    log(f"{len(cands)} candidates in {len(batches)} batches")
    stats = {"batches": len(batches), "skipped": 0, "calls": 0, "cache_hits": 0,
             "added": 0, "confirmed": 0, "variants": 0, "rejected": 0}
    for n, b in enumerate(batches, 1):
        key = _batch_key(b)
        if store.batch_done(novel_id, key):
            stats["skipped"] += 1
            continue
        known = store.known_zh(novel_id)
        live = [c for c in b["cands"] if c["zh"] not in known]      # earlier batches may have covered some
        if live:
            ids = {i: c for i, c in enumerate(live, 1)}
            lines = [f"{i} | {c['zh']} | {c['freq']} | " + " ¦ ".join(c["snips"]) for i, c in ids.items()]
            prompt = PROMPT.format(known=_known_lines(store, novel_id, live), cands="\n".join(lines))
            ck = cache_key(SYSTEM, prompt)
            raw = cache.get(ck)
            if raw is None:
                raw = pool.generate("extract", SYSTEM, prompt, max_tokens=8000, stop=stop).text
                stats["calls"] += 1
            else:
                stats["cache_hits"] += 1
            kept, said_none = parse_tsv(raw, set(ids))
            if not kept and not said_none:
                log(f"batch {n}: unparseable answer, will retry on next run")
                continue
            cache.set(ck, raw)
            with store.db.write():           # merge + record in one commit
                for i, (en, typ, gen) in kept.items():
                    r = store.upsert_proposal(novel_id, ids[i]["zh"], en, typ, gen, freq=ids[i]["freq"])
                    stats["added" if r == "added" else "confirmed" if r == "confirmed" else "variants"] += 1
                dropped = [ids[i]["zh"] for i in ids if i not in kept]
                store.reject(novel_id, dropped)
                stats["rejected"] += len(dropped)
                store.mark_batch(novel_id, key, len(kept))
        else:
            store.mark_batch(novel_id, key, 0)
        if progress:
            progress(n, len(batches))
    return stats


# ----------------------------------------------------------------------------- LLM only for conflicts
CONFLICT_SYSTEM = "You pick one consistent English rendering for Chinese web novel terms. Output only the requested lines."


def resolve_conflicts(pool, store, novel_id, stop=None):
    """Asks the model to choose between existing alternates for AUTO terms flagged as conflicts.
    Locked terms are never touched."""
    items = [t for t in store.list_terms(novel_id, status="auto", conflicts_only=True)]
    if not items:
        return 0
    lines, ids = [], {}
    for i, t in enumerate(items, 1):
        opts = " / ".join(v["en"] for v in store.variants(t["id"]))
        lines.append(f"{i} | {t['zh']} | {opts}")
        ids[i] = t
    prompt = ("For each line choose the best single English rendering FROM THE OPTIONS GIVEN "
              "(id | term | options). Output one line per id: id<TAB>chosen option.\n" + "\n".join(lines))
    raw = pool.generate("conflicts", CONFLICT_SYSTEM, prompt, max_tokens=4000, stop=stop).text
    picked, _ = parse_tsv(raw, set(ids))
    n = 0
    for i, (en, _, _) in picked.items():
        t = ids[i]
        if en.lower() in {v["en"].lower() for v in store.variants(t["id"])}:
            store.auto_set_main(t["id"], en)
            n += 1
    return n
