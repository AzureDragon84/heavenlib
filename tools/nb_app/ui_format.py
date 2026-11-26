"""Pure formatting helpers for the UI (no gradio import, so they are unit-tested)."""
from html import escape

COLORS = {"green": "#00a63e", "black": "#1f2937", "blue": "#2563eb"}


def progress_html(counts):
    total = counts.get("total", 0) or 1
    g, t = counts.get("glossary", 0), counts.get("translated", 0)
    pg, pt = 100 * g / total, 100 * t / total
    done = g + t
    return (f'<div style="font-family:sans-serif"><div style="background:#e5e7eb;border-radius:8px;height:22px;overflow:hidden;display:flex">'
            f'<div style="width:{pg:.1f}%;background:#00a63e"></div><div style="width:{pt:.1f}%;background:#f59e0b"></div></div>'
            f'<div style="margin-top:4px;font-size:14px">{done}/{counts.get("total", 0)} translated '
            f'({100 * done / total:.0f}%) &nbsp;·&nbsp; <span style="color:#00a63e">■</span> with glossary {g} '
            f'&nbsp;<span style="color:#f59e0b">■</span> no glossary {t} &nbsp;<span style="color:#9ca3af">■</span> raw {counts.get("raw", 0)}'
            f' &nbsp;· errors {counts.get("errors", 0)}</div></div>')


def popup_html(p):
    """The click-a-term popup: From <Chinese>, To <names as coloured chips>."""
    if not p:
        return "<i>Select a term in the table to see its names.</i>"
    chips = []
    for v in p["variants"]:
        star = "★ " if v["is_main"] else ""
        weight = "700" if v["is_main"] else "400"
        chips.append(f'<span style="display:inline-block;margin:3px 4px 3px 0;padding:3px 10px;border-radius:10px;'
                     f'background:{COLORS[v["color"]]};color:#fff;font-weight:{weight}">{star}{escape(v["en"])}'
                     f' <small style="opacity:.8">×{v["count"]}</small></span>')
    legend = ('<small><span style="color:#00a63e">■</span> glossary &nbsp;<span style="color:#1f2937">■</span> added by you '
              '&nbsp;<span style="color:#2563eb">■</span> model suggestion</small>')
    flag = " &nbsp;⚠ rival name keeps being proposed" if p["conflict"] else ""
    return (f'<div style="font-family:sans-serif"><div style="font-size:18px"><b>From</b> {escape(p["zh"])} '
            f'<small>({escape(p["type"])}, {escape(p["status_label"])}){flag}</small></div>'
            f'<div style="margin:8px 0"><b>To</b> &nbsp;{"".join(chips)}</div>{legend}</div>')


def glossary_rows(terms, alt_counts=None):
    alt_counts = alt_counts or {}
    return [[t["id"], t["zh"], t["en"], t["type"], "locked" if t["status"] == "locked" else "proposed",
             "!" if t["conflict"] else "", t["freq"], alt_counts.get(t["id"], 0)] for t in terms]


GLOSSARY_HEADERS = ["id", "Chinese", "English", "type", "status", "conflict", "uses", "alternates"]


def reader_html(title, text, font=20, dark=False, notice=""):
    bg, fg, nb = ("#111418", "#e6e6e6", "#3b2f12") if dark else ("#fbf8f1", "#1f2328", "#fff3cd")
    paras = "".join(f"<p style='margin:0 0 1em'>{escape(p.strip())}</p>" for p in (text or "").split("\n") if p.strip())
    banner = (f"<div style='background:{nb};color:{fg};padding:8px 12px;border-radius:8px;margin-bottom:12px;"
              f"font-size:14px;font-family:sans-serif'>{escape(notice)}</div>") if notice else ""
    return (f"<div style='background:{bg};color:{fg};font-size:{int(font)}px;line-height:1.7;padding:16px 18px;"
            f"border-radius:10px;font-family:Georgia,serif'>{banner}<h2 style='margin:0 0 .8em;color:{fg}'>{escape(title or '')}</h2>{paras}</div>")
