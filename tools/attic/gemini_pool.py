"""Spread Gemini translation over several API keys.

Gemini's free quota is per key, so the pool is expressed as configuration
rather than code: each key becomes its own provider and engine, and the routing
lane lists them in order. When one key starts answering 429 for longer than a
throttle, the translator benches that provider and falls through to the next
engine in the lane. Three keys from three Google Cloud projects therefore give
three times the daily budget, and one exhausted key no longer stops a run.

The file written is the same sparse overlay the translator dashboard saves, so
the dashboard keeps working and every non-Gemini provider already configured
survives untouched.

    python scripts/gemini_pool.py --keys-file keys.txt
    python scripts/gemini_pool.py --key AIza... --key AIza... --rpm 15
    python scripts/gemini_pool.py --clear

Keys passed with ``--key`` land in your shell history; prefer ``--keys-file``
or ``--keys-env``. Nothing here prints a key.
"""

import argparse
import os
from pathlib import Path
import re
import sys

from translator.config import (
    EngineConfig,
    ProviderConfig,
    load_config,
    resolve_config_path,
    save_config,
)

GEMINI_BASE = "https://generativelanguage.googleapis.com/v1beta/openai"
GEMINI_PROVIDER = re.compile(r"^gemini(-\d+)?$")

DEFAULT_MODEL = "gemini-flash-latest"
DEFAULT_RPM = 10
DEFAULT_CONCURRENCY = 2
MAX_INPUT_TOKENS = 250_000


def read_keys(args) -> list[str]:
    keys: list[str] = []
    if args.keys_file:
        for line in Path(args.keys_file).read_text(encoding="utf-8").splitlines():
            line = line.split("#", 1)[0].strip()
            if line:
                keys.append(line)
    if args.keys_env:
        keys.extend(
            part.strip() for part in os.getenv(args.keys_env, "").split(",") if part.strip()
        )
    keys.extend(args.key or [])

    seen, unique = set(), []
    for key in keys:
        if key in seen:
            continue
        seen.add(key)
        if len(key) < 20:
            raise SystemExit("A key you passed is too short to be a Gemini API key.")
        unique.append(key)
    return unique


def clear_gemini(config) -> list[str]:
    """Drop the providers this script owns and the engines pointing at them."""
    owned = {p.id for p in config.providers if GEMINI_PROVIDER.match(p.id)}
    config.providers = [p for p in config.providers if p.id not in owned]
    dropped = {e.id for e in config.engines if e.provider in owned}
    config.engines = [e for e in config.engines if e.provider not in owned]
    for lane in ("chapter", "short_text"):
        setattr(
            config.routing, lane, [i for i in getattr(config.routing, lane) if i not in dropped]
        )
    return sorted(owned)


def apply_keys(config, keys, *, model: str, rpm: float, concurrency: int) -> list[str]:
    clear_gemini(config)
    engines: list[str] = []
    for index, key in enumerate(keys, 1):
        provider_id = "gemini" if index == 1 else f"gemini-{index}"
        engine_id = model if index == 1 else f"{model}-{index}"
        config.providers.append(
            ProviderConfig(
                id=provider_id,
                kind="openai",
                base_url=GEMINI_BASE,
                api_key=key,
                rpm=rpm,
                max_concurrency=concurrency,
            )
        )
        config.engines.append(
            EngineConfig(
                id=engine_id,
                provider=provider_id,
                model=model,
                max_input_tokens=MAX_INPUT_TOKENS,
            )
        )
        engines.append(engine_id)
    config.routing.chapter = list(engines)
    config.routing.short_text = list(engines)
    return engines


def main() -> int:
    parser = argparse.ArgumentParser(
        description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter
    )
    parser.add_argument("--key", action="append", help="a Gemini API key (repeatable)")
    parser.add_argument("--keys-file", help="file with one key per line, # comments allowed")
    parser.add_argument("--keys-env", help="environment variable holding comma-separated keys")
    parser.add_argument(
        "--model", default=DEFAULT_MODEL, help=f"model for every key (default {DEFAULT_MODEL})"
    )
    parser.add_argument(
        "--rpm",
        type=float,
        default=DEFAULT_RPM,
        help=f"requests per minute per key (default {DEFAULT_RPM})",
    )
    parser.add_argument(
        "--concurrency", type=int, default=DEFAULT_CONCURRENCY, help="parallel requests per key"
    )
    parser.add_argument("--config", help="translator.yml to edit (default: the app's own path)")
    parser.add_argument(
        "--clear", action="store_true", help="remove every Gemini provider and engine instead"
    )
    parser.add_argument(
        "--dry-run", action="store_true", help="print the result instead of writing it"
    )
    args = parser.parse_args()

    path = resolve_config_path(args.config)
    config = load_config(path)

    if args.clear:
        removed = clear_gemini(config)
        summary = f"removed {len(removed)} Gemini provider(s): {', '.join(removed) or 'none'}"
    else:
        keys = read_keys(args)
        if not keys:
            parser.error("no keys given: use --key, --keys-file or --keys-env")
        engines = apply_keys(
            config, keys, model=args.model, rpm=args.rpm, concurrency=args.concurrency
        )
        summary = (
            f"{len(keys)} key(s) -> {len(engines)} engine(s) on {args.model}, "
            f"{args.rpm:g} rpm each, {args.concurrency} at a time:\n  " + "\n  ".join(engines)
        )

    if args.dry_run:
        from translator.config import build_overlay
        from yaml import safe_dump

        print(safe_dump(build_overlay(config), sort_keys=False, allow_unicode=True))
    else:
        save_config(config, path)
        print(f"wrote {path}")
    print(summary)
    return 0


if __name__ == "__main__":
    sys.exit(main())
