# Gemini over Google's OpenAI-compatible endpoint, with plain HTTP and no SDK.
#
# The google-genai SDK sends a GenerateContentConfig whose per-model settings Gemini 3.x refused
# with a bare 400 INVALID_ARGUMENT on every key and every model. This module sends the four
# fields that surface documents and nothing else - the shape a working EndlessFiction build uses:
#
#     POST {BASE_URL}/chat/completions      Authorization: Bearer <key>
#     {"model": ..., "messages": [...], "temperature": ..., "max_tokens": ...}
#
# An unknown field is itself a 400 naming the field, so nothing optional is ever added: no
# thinking budget, no safety thresholds (Google's defaults apply, and the translation prompt is
# where the wording is steered). Keys only ever travel in a header, never in a URL, so an error
# text can be shown without leaking one.
import requests

BASE_URL = "https://generativelanguage.googleapis.com/v1beta/openai"
MODELS_URL = "https://generativelanguage.googleapis.com/v1beta/models"
REQUEST_TIMEOUT = 600


class GeminiError(RuntimeError):
    # A refused request or unreadable answer. The status is what `llm_pool.classify` reads.
    def __init__(self, status_code, detail):
        self.status_code = status_code
        super().__init__(f"{status_code} {' '.join(str(detail).split())[:300]}")


def list_models(api_key, timeout=30):
    # The model IDs this key may call. A listing generates nothing, so it spends no quota.
    response = requests.get(MODELS_URL, headers={"x-goog-api-key": api_key}, timeout=timeout)
    if response.status_code >= 400:
        raise GeminiError(response.status_code, response.text)
    entries = (response.json() or {}).get("models") or []
    return sorted({str(e.get("name") or "").split("/")[-1] for e in entries if e.get("name")})


class GeminiBackend:
    # One chat completion per call.
    def generate(self, *, model, api_key, system, prompt, max_tokens):
        messages = [{"role": "user", "content": prompt}]
        if system:
            messages.insert(0, {"role": "system", "content": system})
        body = {"model": model, "messages": messages, "temperature": 0.3,
                "max_tokens": int(max_tokens)}
        response = requests.post(
            f"{BASE_URL}/chat/completions",
            json=body,
            headers={"Authorization": f"Bearer {api_key}"},
            timeout=REQUEST_TIMEOUT,
        )
        if response.status_code >= 400:
            raise GeminiError(response.status_code, response.text)
        try:
            data = response.json()
            text = ((data.get("choices") or [{}])[0].get("message") or {}).get("content") or ""
        except Exception as error:
            raise GeminiError(502, f"unreadable answer ({error}): {response.text}") from error
        usage = data.get("usage") or {}
        return text, int(usage.get("prompt_tokens") or 0), int(usage.get("completion_tokens") or 0)
