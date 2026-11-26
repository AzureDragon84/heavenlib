"""Multi-model, multi-key LLM pool with per-key RPM/TPM/RPD limits.

Design (adapted from the reference llm_pool.py):
- One *unit* per (model, project). Keys from the same Google Cloud project share one quota, so
  they are grouped into one unit and rotated inside it. Keys from separate projects become
  separate units, which is what actually multiplies free-tier capacity.
- Each unit has a requests-per-minute token bucket, a tokens-per-minute token bucket and a
  requests-per-day counter. The daily counter rolls over at midnight Pacific time (Google's
  reset) and is persisted to disk, so a Colab disconnect does not make the pool overspend.
- A task names a fallback chain of models (A -> B -> C). The scheduler walks the chain in order
  and, inside the first model that has capacity right now, picks the unit with the most free
  quota. Failed requests are requeued to a different unit or model.
- When every unit is out of daily quota, workers pause until the reset and resume on their own.
Secrets are only ever passed to the backend; they are never logged or placed in status().
"""
from __future__ import annotations

import json
import math
import os
import re
import threading
import time
from collections import deque
from dataclasses import dataclass
from datetime import datetime, timedelta
from pathlib import Path
from typing import Callable, Optional

try:
    from zoneinfo import ZoneInfo
except ImportError:  # pragma: no cover
    ZoneInfo = None

CJK_RE = re.compile(r"[\u3400-\u9fff]")
RETRY_RE = re.compile(r"retry(?:\s+in|Delay[\"':\s]+)\s*([0-9.]+)\s*s", re.I)


def estimate_tokens(text: str) -> int:
    cjk = len(CJK_RE.findall(text))
    return int(cjk * 0.9 + (len(text) - cjk) / 3.5) + 20


class PoolError(RuntimeError):
    pass


class NoUsableUnits(PoolError):
    """Every key/model for this task was rejected or is unavailable."""


class PoolStopped(PoolError):
    """The stop event was set while waiting."""


class BlockedByFilter(PoolError):
    pass


class AllAttemptsFailed(PoolError):
    pass


@dataclass
class LLMResult:
    text: str
    model: str
    key_name: str
    tokens_in: int
    tokens_out: int
    attempts: int


# ----------------------------------------------------------------------------- errors

def classify(e: Exception):
    """Returns (kind, retry_delay_seconds_or_None).
    kinds: daily, rate, auth, model, server, other"""
    msg = str(e)
    low = msg.lower()
    code = getattr(e, "code", None) or getattr(e, "status_code", None)
    m = RETRY_RE.search(msg)
    delay = float(m.group(1)) if m else None
    if (code in (401, 403) or "api key not valid" in low or "api_key_invalid" in low
            or "permission_denied" in low):
        return "auth", None
    if code == 404 or "not_found" in low or "no longer available" in low or "is not found" in low:
        return "model", None
    if code == 429 or "resource_exhausted" in low or "quota" in low:
        if "perday" in low or "per day" in low or "requestsperday" in low:
            return "daily", None
        return "rate", delay
    if (isinstance(code, int) and code >= 500) or any(
            s in low for s in ("unavailable", "overloaded", "deadline", "timeout", "timed out",
                               "connection", "internal")):
        return "server", None
    return "other", None



# ----------------------------------------------------------------------------- units

class Unit:
    """Quota bucket for one (model, project)."""

    def __init__(self, model, project, key_names, rpm, tpm, rpd, now, burst=0.34):
        self.model, self.project, self.key_names = model, project, list(key_names)
        self.uid = f"{model}|{project}"
        self.burst = burst
        self.set_limits(rpm, tpm, rpd)
        self.rpm_tokens = float(self.rpm_cap)
        self.tpm_tokens = float(self.tpm)
        self.stamp = now
        self.day = None
        self.used = 0
        self.tokens_today = 0
        self.dead = None            # reason string when the whole unit is unusable
        self.day_exhausted = False  # set when the server says the daily quota is gone
        self.cool_until = 0.0
        self.rr = 0
        self.errors = 0
        self.last_error = ""

    def set_limits(self, rpm, tpm, rpd):
        self.rpm, self.tpm, self.rpd = max(1, int(rpm)), max(1, int(tpm)), int(rpd or 0)
        self.rpm_cap = max(1, min(self.rpm, math.ceil(self.rpm * self.burst)))

    def refill(self, now):
        dt = max(0.0, now - self.stamp)
        self.rpm_tokens = min(self.rpm_cap, self.rpm_tokens + dt * self.rpm / 60.0)
        self.tpm_tokens = min(self.tpm, self.tpm_tokens + dt * self.tpm / 60.0)
        self.stamp = now

    def out_of_day(self):
        return self.day_exhausted or (self.rpd > 0 and self.used >= self.rpd)

    def wait(self, now, est, reset_at):
        w = max(0.0, self.cool_until - now)
        if self.out_of_day():
            return max(w, reset_at - now)
        if self.rpm_tokens < 1:
            w = max(w, (1 - self.rpm_tokens) * 60.0 / self.rpm)
        need = min(est, self.tpm)
        if self.tpm_tokens < need:
            w = max(w, (need - self.tpm_tokens) * 60.0 / self.tpm)
        return w

    def score(self):
        s = [self.rpm_tokens / self.rpm_cap, max(0.0, self.tpm_tokens) / self.tpm]
        if self.rpd:
            s.append(max(0.0, 1 - self.used / self.rpd))
        return min(s)


# ----------------------------------------------------------------------------- pool

class Pool:
    def __init__(self, config: dict, backend, resolve_key: Callable[[str], str],
                 state_path=None, clock=time.time, sleep=time.sleep,
                 on_log: Optional[Callable[[str], None]] = None):
        self.cfg = json.loads(json.dumps(config))   # private copy
        self.backend, self.resolve_key = backend, resolve_key
        self.clock, self.sleep, self.on_log = clock, sleep, on_log
        self.state_path = Path(state_path) if state_path else None
        self.lock = threading.RLock()
        self.logs = deque(maxlen=500)
        self.dead_keys = {}                 # key_name -> reason
        self.key_usage = {}                 # (model, key_name) -> {"calls", "in", "out", "day"}
        self.paused_until = None
        self.auto_pause = bool(self.cfg.get("auto_pause_on_daily", True))
        tz = self.cfg.get("reset_tz", "America/Los_Angeles")
        self.tz = ZoneInfo(tz) if ZoneInfo else None
        self.units, self.by_model = {}, {}
        self._dirty, self._last_save = 0, 0.0
        now = self.clock()
        for m in self.cfg.get("models", []):
            groups = {}
            for ks in m.get("keys", []):
                name, proj = (ks, ks) if isinstance(ks, str) else (ks["name"], ks.get("project", ks["name"]))
                groups.setdefault(proj, []).append(name)
            for proj, names in groups.items():
                u = Unit(m["model"], proj, names, m.get("rpm", 5), m.get("tpm", 250000),
                         m.get("rpd", 0), now)
                self.units[u.uid] = u
                self.by_model.setdefault(u.model, []).append(u)
        self._roll_day(now)
        self._load_state(now)

    # ------------------------------------------------------------ helpers
    def log(self, msg):
        line = f"{datetime.fromtimestamp(self.clock()).strftime('%H:%M:%S')} {msg}"
        self.logs.append(line)
        if self.on_log:
            try:
                self.on_log(line)
            except Exception:
                pass

    def _dt(self, now):
        return datetime.fromtimestamp(now, self.tz) if self.tz else datetime.fromtimestamp(now)

    def day_key(self, now):
        return self._dt(now).strftime("%Y-%m-%d")

    def reset_at(self, now):
        dt = self._dt(now)
        nxt = (dt + timedelta(days=1)).replace(hour=0, minute=0, second=0, microsecond=0)
        return nxt.timestamp()

    def _roll_day(self, now):
        key = self.day_key(now)
        for u in self.units.values():
            if u.day != key:
                u.day, u.used, u.tokens_today, u.day_exhausted = key, 0, 0, False
                self._dirty += 1
        for ku in self.key_usage.values():
            if ku.get("day") != key:
                ku.update(day=key, calls=0, tin=0, tout=0)

    def chain(self, task):
        t = (self.cfg.get("tasks") or {}).get(task)
        models = [m for m in (t or []) if m in self.by_model]
        return models or [m["model"] for m in self.cfg.get("models", [])]

    def max_request_tokens(self, task):
        """Largest input (tokens) that fits the smallest TPM in the task's chain; use for batching."""
        tpms = [u.tpm for m in self.chain(task) for u in self.by_model.get(m, [])]
        return int(min(tpms) * 0.6) if tpms else 8000

    def _live_keys(self, u):
        return [k for k in u.key_names if k not in self.dead_keys]

    # ------------------------------------------------------------ persistence
    def _load_state(self, now):
        if not self.state_path or not self.state_path.exists():
            return
        try:
            data = json.loads(self.state_path.read_text(encoding="utf-8"))
        except Exception:
            return
        day = self.day_key(now)
        for uid, s in (data.get("units") or {}).items():
            u = self.units.get(uid)
            if u and s.get("day") == day:
                u.used, u.tokens_today = int(s.get("used", 0)), int(s.get("tokens", 0))
                u.day_exhausted = bool(s.get("exhausted", False))
        for k, s in (data.get("keys") or {}).items():
            if s.get("day") == day:
                model, name = k.split("|", 1)
                self.key_usage[(model, name)] = dict(s)

    def _save_state(self, force=False):
        if not self.state_path:
            return
        now = self.clock()
        if not force and (self._dirty < 5 and now - self._last_save < 5):
            return
        data = {"units": {uid: {"day": u.day, "used": u.used, "tokens": u.tokens_today,
                                "exhausted": u.day_exhausted} for uid, u in self.units.items()},
                "keys": {f"{m}|{n}": v for (m, n), v in self.key_usage.items()}}
        try:
            tmp = self.state_path.with_suffix(".tmp")
            tmp.write_text(json.dumps(data), encoding="utf-8")
            os.replace(tmp, self.state_path)
            self._dirty, self._last_save = 0, now
        except Exception:
            pass

    def flush(self):
        with self.lock:
            self._save_state(force=True)

    # ------------------------------------------------------------ limits (editable in UI)
    def update_limits(self, model, rpm=None, tpm=None, rpd=None):
        with self.lock:
            for m in self.cfg["models"]:
                if m["model"] == model:
                    for k, v in (("rpm", rpm), ("tpm", tpm), ("rpd", rpd)):
                        if v is not None:
                            m[k] = int(v)
            for u in self.by_model.get(model, []):
                u.set_limits(rpm if rpm is not None else u.rpm, tpm if tpm is not None else u.tpm,
                             rpd if rpd is not None else u.rpd)
                u.rpm_tokens = min(u.rpm_tokens, u.rpm_cap)
                u.tpm_tokens = min(u.tpm_tokens, u.tpm)
            self.log(f"limits updated for {model}")

    def export_config(self):
        with self.lock:
            return json.loads(json.dumps(self.cfg))

    def revive(self):
        """Forget dead keys/units and daily-exhausted flags (after fixing keys or a quota reset)."""
        with self.lock:
            self.dead_keys.clear()
            for u in self.units.values():
                u.dead, u.day_exhausted, u.cool_until = None, False, 0.0
            self.log("pool revived")

    # ------------------------------------------------------------ scheduling
    def _acquire(self, models, est, exclude, stop):
        while True:
            if stop is not None and stop.is_set():
                raise PoolStopped("stopped")
            with self.lock:
                now = self.clock()
                self._roll_day(now)
                reset_at = self.reset_at(now)
                tiers = []
                for m in models:
                    tier = []
                    for u in self.by_model.get(m, []):
                        if u.dead:
                            continue
                        if not self._live_keys(u):
                            u.dead = "no live keys"
                            continue
                        u.refill(now)
                        tier.append(u)
                    tiers.append(tier)
                alive = [u for t in tiers for u in t]
                if not alive:
                    raise NoUsableUnits("No usable key/model left for this task (keys rejected or "
                                        "models unavailable). Check keys, then pool.revive().")
                skip = set(exclude) if any(u.uid not in exclude for u in alive) else set()
                for tier in tiers:
                    ready = [u for u in tier if u.uid not in skip and u.wait(now, est, reset_at) <= 0]
                    if ready:
                        u = max(ready, key=lambda x: x.score())
                        live = self._live_keys(u)
                        key = live[u.rr % len(live)]
                        u.rr += 1
                        u.rpm_tokens -= 1
                        u.tpm_tokens -= min(est, u.tpm)
                        u.used += 1
                        self._dirty += 1
                        self.paused_until = None
                        return u, key
                soonest = min(u.wait(now, est, reset_at) for u in alive if u.uid not in skip)
                long_wait = soonest > 120
                if long_wait and not self.auto_pause:
                    raise PoolError(f"Daily quota used up; resumes at "
                                    f"{datetime.fromtimestamp(now + soonest)}")
                if long_wait and self.paused_until is None:
                    self.paused_until = now + soonest
                    self.log(f"All quota used up. Pausing until reset "
                             f"({datetime.fromtimestamp(self.paused_until).strftime('%H:%M')}).")
            self.sleep(min(max(soonest, 0.05), 5.0 if long_wait else 1.0))

    def _on_error(self, u, key, kind, delay, e, attempt):
        with self.lock:
            now = self.clock()
            u.errors += 1
            u.last_error = f"{kind}: {str(e)[:120]}"
            if kind == "daily":
                u.day_exhausted = True
                self.log(f"{u.model}/{key}: daily quota exhausted")
            elif kind == "rate":
                u.cool_until = max(u.cool_until, now + (delay or 60))
                u.rpm_tokens = 0
                self.log(f"{u.model}/{key}: rate limited, cooling {int(delay or 60)}s")
            elif kind == "auth":
                self.dead_keys[key] = "rejected"
                self.log(f"{key}: key rejected, switched off")
            elif kind == "model":
                u.dead = "model unavailable"
                self.log(f"{u.model}: model unavailable (check the model ID); switched off")
            elif kind == "server":
                u.cool_until = max(u.cool_until, now + min(30, 2 ** min(attempt, 5)))
                u.used = max(0, u.used - 1)
                self.log(f"{u.model}/{key}: server error, backing off")
            else:
                u.cool_until = max(u.cool_until, now + 5)
                self.log(f"{u.model}/{key}: error {str(e)[:100]}")
            self._save_state()

    def generate(self, task, system, prompt, *, max_tokens=8000,
                 retries=8, stop=None, models=None) -> LLMResult:
        chain = models or self.chain(task)
        est = estimate_tokens(system + prompt)
        exclude, last = set(), None
        for attempt in range(1, retries + 1):
            u, key = self._acquire(chain, est, exclude, stop)
            try:
                api_key = self.resolve_key(key)
                text, tin, tout = self.backend.generate(
                    model=u.model, api_key=api_key, system=system, prompt=prompt,
                    max_tokens=max_tokens)
            except KeyError as e:
                self._on_error(u, key, "auth", None, e, attempt)
                exclude.add(u.uid)
                last = e
                continue
            except Exception as e:
                kind, delay = classify(e)
                self._on_error(u, key, kind, delay, e, attempt)
                exclude.add(u.uid)
                last = e
                continue
            if not (text or "").strip():
                last = BlockedByFilter(f"{u.model} returned no text (blocked or empty)")
                exclude.add(u.uid)
                self.log(f"{u.model}/{key}: empty response")
                continue
            with self.lock:
                if tin:
                    u.tpm_tokens -= max(0, tin - min(est, u.tpm))
                u.tokens_today += tin + tout
                ku = self.key_usage.setdefault((u.model, key), {"day": u.day, "calls": 0, "in": 0, "out": 0})
                ku["calls"] += 1
                ku["in"] += tin
                ku["out"] += tout
                self._save_state()
            return LLMResult(text, u.model, key, tin, tout, attempt)
        raise AllAttemptsFailed(f"LLM call failed after {retries} tries: {last}")

    # ------------------------------------------------------------ status for the UI
    def status(self):
        with self.lock:
            now = self.clock()
            self._roll_day(now)
            reset_at = self.reset_at(now)
            units = []
            for u in self.units.values():
                u.refill(now)
                if u.dead:
                    state = f"OFF ({u.dead})"
                elif u.out_of_day():
                    state = "daily quota used"
                elif u.cool_until > now:
                    state = f"cooling {int(u.cool_until - now)}s"
                else:
                    state = "ok"
                units.append({"model": u.model, "project": u.project,
                              "keys": [k + (" (dead)" if k in self.dead_keys else "") for k in u.key_names],
                              "state": state, "used_today": u.used, "rpd": u.rpd, "rpm": u.rpm,
                              "tpm": u.tpm, "tokens_today": u.tokens_today,
                              "free_rpm": round(u.rpm_tokens, 1), "free_tpm": int(max(0, u.tpm_tokens)),
                              "errors": u.errors, "last_error": u.last_error})
            keys = [{"model": m, "key": n, "calls_today": v["calls"], "tokens_in": v["in"],
                     "tokens_out": v["out"]} for (m, n), v in sorted(self.key_usage.items())]
            return {"resets_at": reset_at, "paused_until": self.paused_until, "units": units,
                    "keys": keys, "log": list(self.logs)[-60:]}
