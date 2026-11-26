"""Background translation workers. The UI stays responsive because everything runs in threads.
Every chapter is committed the moment it finishes, so Resume (calling start() again) only does what's left."""
from __future__ import annotations

import threading
import time
from collections import deque

from llm_pool import PoolStopped
from glossary_apply import chapters_needing_update
from translate import NoReadCache, translate_chapter


class TranslateRunner:
    def __init__(self, pool, lib, cache, novel_id, *, workers=None, censor=False, task="translate", log=None,
                 glossary=None):
        """glossary: a GlossaryView. With it, chapters are translated once WITH the glossary
        (status 'glossary'); without it, plain translation (status 'translated')."""
        self.pool, self.lib, self.cache, self.novel_id = pool, lib, cache, novel_id
        self.glossary = glossary
        self.censor, self.task = censor, task
        n_units = sum(len(pool.by_model.get(m, [])) for m in pool.chain(task))
        self.workers = workers or max(1, min(8, n_units))
        self.stop_ev = threading.Event()
        self.threads, self.queue = [], deque()
        self.lock = threading.Lock()
        self.session = {"done": 0, "errors": 0, "started": None}
        self.current = {}
        self.logs = deque(maxlen=300)
        self._log = log

    def log(self, msg):
        line = f"{time.strftime('%H:%M:%S')} {msg}"
        self.logs.append(line)
        if self._log:
            self._log(line)

    @property
    def running(self):
        return any(t.is_alive() for t in self.threads)

    @property
    def target(self):
        return "glossary" if self.glossary else "translated"

    def start(self, refresh=False, only=None):
        """Start or Resume: queues every chapter below the target status.
        refresh=True also queues chapters that are behind the glossary (new terms, renamed plain-mode terms).
        only=[numbers] re-translates exactly those chapters, ignoring the cache."""
        if self.running:
            return False
        self.stop_ev.clear()
        self.fresh = bool(only)
        if only:
            ids = [c["id"] for c in self.lib.list_chapters(self.novel_id) if c["number"] in set(only)]
        else:
            ids = self.lib.pending(self.novel_id, self.target)
            if refresh and self.glossary:
                extra = [c["id"] for c in chapters_needing_update(self.lib, self.glossary) if c["id"] not in set(ids)]
                ids = sorted(set(ids) | set(extra), key=lambda i: self.lib.get_chapter_by_id(i)["number"])
        self.queue = deque(ids)
        self.session = {"done": 0, "errors": 0, "started": time.time()}
        self.log(f"starting: {len(ids)} chapters to translate with {self.workers} workers")
        self.threads = [threading.Thread(target=self._work, daemon=True, name=f"tr-{i}") for i in range(self.workers)]
        for t in self.threads:
            t.start()
        return True

    def stop(self):
        self.stop_ev.set()
        self.log("stop requested; finishing in-flight chapters")

    def wait(self, timeout=None):
        for t in self.threads:
            t.join(timeout)

    def _next(self):
        with self.lock:
            return self.queue.popleft() if self.queue and not self.stop_ev.is_set() else None

    def _work(self):
        name = threading.current_thread().name
        while True:
            cid = self._next()
            if cid is None:
                return
            ch = self.lib.get_chapter_by_id(cid)
            self.current[name] = ch["number"]
            try:
                cache = NoReadCache(self.cache) if getattr(self, "fresh", False) else self.cache
                r = translate_chapter(self.pool, ch["raw_text"], ch["title_raw"] or None, censor=self.censor,
                                      cache=cache, stop=self.stop_ev, task=self.task, glossary=self.glossary)
                self.lib.save_translation(cid, r["title_en"] or "", r["text"], self.target,
                                          ",".join(dict.fromkeys(r["models"])), r["mode"], r["terms_used"],
                                          "; ".join(r["warnings"]))
                with self.lock:
                    self.session["done"] += 1
                self.log(f"chapter {ch['number']} done ({r['calls']} calls, {r['cache_hits']} cached)")
            except PoolStopped:
                self.current.pop(name, None)
                return
            except Exception as e:      # one bad chapter must not stop the run
                self.lib.mark_error(cid, f"{type(e).__name__}: {e}")
                with self.lock:
                    self.session["errors"] += 1
                self.log(f"chapter {ch['number']} failed: {str(e)[:120]}")
            self.current.pop(name, None)

    def status(self):
        c = self.lib.counts(self.novel_id)
        done = c["translated"] + c["glossary"]
        p = self.pool.status()
        return {"running": self.running, "counts": c,
                "progress": (done / c["total"]) if c["total"] else 0.0,
                "session": dict(self.session), "current_chapters": sorted(self.current.values()),
                "paused_until": p["paused_until"], "pool_units": p["units"], "pool_keys": p["keys"],
                "log": list(self.logs)[-40:]}
