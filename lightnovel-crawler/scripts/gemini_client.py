"""One Gemini chat client, shared by the glossary builder and the translator.

Only four request fields are sent. An unknown field is itself a 400 that names
it, which is how Gemini 3.x refuses richer SDK bodies; the OpenAI-compatible
endpoint is used because it takes the plain `messages` shape.

Keys are tried in order and a key that answers 429 is skipped for the rest of
the run: on a free key that means the daily quota is gone, so waiting is
pointless and the next key is the only useful move. Keys travel in a header,
never a URL, so an error can be printed without leaking one.
"""

from __future__ import annotations

import json
import os
from pathlib import Path
import time

import httpx

GEMINI_BASE = "https://generativelanguage.googleapis.com/v1beta/openai"


class ChatError(RuntimeError):
    """A refused request. The status decides whether a retry is worth it."""

    def __init__(self, message: str, status: int | None = None) -> None:
        self.status = status
        super().__init__(message)


class Gemini:
    def __init__(self, keys: list[str], model: str) -> None:
        if not keys:
            raise ValueError("no API keys")
        self.keys = list(keys)
        self.model = model
        self._next = 0
        self._spent: set[str] = set()
        self._client = httpx.Client(timeout=httpx.Timeout(600.0, connect=30.0))

    def close(self) -> None:
        self._client.close()

    def _post(self, key: str, system: str, prompt: str, max_tokens: int) -> str:
        messages = []
        if system:
            messages.append({"role": "system", "content": system})
        messages.append({"role": "user", "content": prompt})
        response = self._client.post(
            f"{GEMINI_BASE}/chat/completions",
            json={
                "model": self.model,
                "messages": messages,
                "temperature": 0.3,
                "max_tokens": int(max_tokens),
            },
            headers={"Authorization": f"Bearer {key}"},
        )
        if response.status_code >= 400:
            raise ChatError(
                f"Gemini refused the request ({response.status_code}): "
                f"{' '.join(response.text.split())[:300]}",
                status=response.status_code,
            )
        data = response.json()
        content = ((data.get("choices") or [{}])[0].get("message") or {}).get("content") or ""
        if not content.strip():
            raise ChatError("Gemini returned an empty answer (blocked or filtered)")
        return content

    def ask(
        self, system: str, prompt: str, *, max_tokens: int = 8000, retries: int | None = None
    ) -> str:
        last: Exception | None = None
        for attempt in range(retries or max(4, len(self.keys))):
            live = [k for k in self.keys if k not in self._spent] or self.keys
            key = live[self._next % len(live)]
            self._next += 1
            try:
                return self._post(key, system, prompt, max_tokens)
            except ChatError as error:
                last = error
                if error.status == 429:
                    self._spent.add(key)
                    continue
                if error.status not in (500, 502, 503, 504):
                    break
            except httpx.HTTPError as error:
                last = error
            time.sleep(min(5 * (attempt + 1), 65))
        raise ChatError(f"Gemini failed: {last}")


def pipeline_settings() -> dict:
    """Defaults from the web UI's Glossary & Translation settings.

    The app owns `config.json`, so the settings page writes them there; these scripts
    stay standalone and fall back to their own defaults when the file is absent.
    """
    app_dir = Path(os.getenv("LNCRAWL_DATA_PATH") or (Path.home() / ".lncrawl"))
    try:
        data = json.loads((app_dir / "config.json").read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {}
    section = data.get("pipeline")
    return section if isinstance(section, dict) else {}


def add_key_args(parser) -> None:
    """Register the two key options every script here accepts."""
    parser.add_argument(
        "--key", action="append", help="a Gemini API key (repeatable; prefer the env var)"
    )
    parser.add_argument("--keys-file", help="file with one key per line, # comments allowed")


def read_keys(args) -> list[str]:
    """Keys from --keys-file, then GEMINI_KEYS, then GEMINI_API_KEY, then --key."""
    keys: list[str] = []
    keys_file = getattr(args, "keys_file", None)
    if keys_file:
        for line in Path(keys_file).read_text(encoding="utf-8").splitlines():
            line = line.split("#", 1)[0].strip()
            if line:
                keys.append(line)
    for name in ("GEMINI_KEYS", "GEMINI_API_KEY"):
        value = os.getenv(name, "")
        if value.strip():
            keys.extend(part.strip() for part in value.split(",") if part.strip())
    keys.extend(getattr(args, "key", None) or [])
    return list(dict.fromkeys(k for k in keys if k))
