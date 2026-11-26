"""Prompt text. Censorship toggle changes both the system prompt and the safety settings."""

_BASE = (
    "You are a professional translator of Chinese web novels into natural, fluent English for "
    "readers of the genre. Translate faithfully and completely: do not summarize, skip, or add "
    "content, and add no translator notes or commentary. Keep the author's tone, humor and "
    "paragraph breaks. Prefer natural English phrasing over word-for-word literalism. Put "
    "dialogue in English quotation marks."
)

SYSTEM_UNCENSORED = _BASE + (
    " Do not soften, omit or euphemize violence, profanity or mature themes; render them at the "
    "same intensity as the source."
)

SYSTEM_CENSORED = _BASE + (
    " Keep the content suitable for a general audience: render explicit sexual content and "
    "extreme gore in tasteful, non-graphic language, and avoid slurs, while keeping the plot "
    "events intact."
)


def system_prompt(censor: bool) -> str:
    return SYSTEM_CENSORED if censor else SYSTEM_UNCENSORED


CHUNK_RULES = (
    "RULES\n"
    "- Keep every paragraph break.\n"
    "- Output only the English translation, nothing before or after it."
)

TITLE_RULE = (
    "- The first line of your output must be exactly: TITLE: <English title for: {title}>\n"
    "  then a blank line, then the translated text."
)


def chunk_prompt(text: str, title: str | None = None) -> str:
    parts = ["Translate the following Chinese text into English.", CHUNK_RULES]
    if title:
        parts[-1] += "\n" + TITLE_RULE.format(title=title)
    parts.append("TEXT\n" + text)
    return "\n\n".join(parts)


# ----------------------------------------------------------------------------- glossary injection
TAGS_RULE = (
    "GLOSSARY TAGS\n"
    "The text contains the terms listed below. Wherever one of these terms appears, write its tag "
    "exactly as shown (for example {{12}}) instead of any English or Chinese name for it. Never invent "
    "tags and never put anything but the number inside the braces. Each tag is replaced by the English "
    "name afterwards, so write the words around it naturally (articles, possessives like {{12}}'s) as if "
    "the tag were the English name given. If a longer listed term contains a shorter one, use the "
    "longer term's tag for the whole phrase. Use the gender shown for pronouns.")

PLAIN_RULE = (
    "GLOSSARY\n"
    "Always render these Chinese terms with exactly the English given, every time, with no other "
    "rendering and no pinyin variants:")


def glossary_block(terms, mode):
    gender = {"m": "male", "f": "female"}
    lines = []
    for t in terms:
        if mode == "tags":
            meta = t["type"] + (", " + gender[t["gender"]] if t.get("gender") in gender else "")
            lines.append("{{" + str(t["id"]) + "}} = " + t["zh"] + " [" + meta + "] (English: " + t["en"] + ")")
        else:
            lines.append(t["zh"] + " = " + t["en"])
    return (TAGS_RULE if mode == "tags" else PLAIN_RULE) + "\n" + "\n".join(lines)


def glossary_chunk_prompt(text, title, terms, mode):
    parts = ["Translate the following Chinese text into English.", glossary_block(terms, mode), CHUNK_RULES]
    if title:
        parts[-1] += "\n" + TITLE_RULE.format(title=title)
    parts.append("TEXT\n" + text)
    return "\n\n".join(parts)
