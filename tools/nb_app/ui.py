"""Gradio front end (thin: every action calls controller.App): dashboard, glossary, replacements, reader, export, settings."""
from __future__ import annotations

import gradio as gr

import ui_format as fmt
from glossary import VALID_TYPES

TYPES = list(VALID_TYPES)


def build_ui(app):
    def novel_choices():
        return gr.update(choices=app.novels(), value=app.novel_id)

    with gr.Blocks(title="Novel Translator") as demo:
        gr.Markdown("# Novel Translator")
        with gr.Row():
            novel = gr.Dropdown(label="Novel", choices=app.novels(), value=app.novel_id, scale=3)
            new_title = gr.Textbox(label="New novel title", scale=2)
            new_btn = gr.Button("Create / select", scale=1)
        note = gr.Markdown("")

        # =============================================================== Dashboard
        with gr.Tab("Dashboard"):
            bar = gr.HTML()
            head = gr.Markdown()
            with gr.Row():
                mode = gr.Dropdown(["glossary-first", "plain"], value="glossary-first", label="Translate mode")
                refresh = gr.Checkbox(False, label="Also redo chapters behind the glossary")
                start_btn = gr.Button("Start / Resume", variant="primary")
                stop_btn = gr.Button("Stop")
            with gr.Accordion("Import chapters", open=False):
                paste = gr.Textbox(label="Paste raw text (chapters split on 第N章)", lines=6)
                paste_btn = gr.Button("Import pasted text")
                files = gr.File(label="Upload TXT / EPUB", file_count="multiple")
                files_btn = gr.Button("Import uploaded files")
                folder = gr.Textbox(label="Drive folder of TXT/EPUB files", value="/content/drive/MyDrive/novel_translator/raws")
                folder_btn = gr.Button("Import folder")
            with gr.Accordion("Per-key usage and pool", open=True):
                units = gr.Dataframe(headers=["model", "project", "state", "used today", "free rpm", "free tpm", "errors"],
                                     interactive=False)
                keys = gr.Dataframe(headers=["model", "key", "calls today", "tokens in", "tokens out"], interactive=False)
            logs = gr.Textbox(label="Log", lines=10, interactive=False)
            chapters = gr.Dataframe(headers=["#", "title", "status", "model", "error"], interactive=False, label="Chapters")
            reload_btn = gr.Button("Refresh now")

            def refresh_all():
                b, h, u, k, lg = app.dashboard()
                return b, h, u, k, lg, app.chapters_table()
            outs = [bar, head, units, keys, logs, chapters]
            reload_btn.click(refresh_all, None, outs)
            demo.load(refresh_all, None, outs)
            try:
                timer = gr.Timer(5)
                timer.tick(refresh_all, None, outs)
            except AttributeError:      # older gradio: use the Refresh button
                pass
            start_btn.click(app.start, [mode, refresh], note)
            stop_btn.click(app.stop, None, note)
            paste_btn.click(app.import_text, paste, note)
            files_btn.click(app.import_files, files, note)
            folder_btn.click(app.import_folder, folder, note)

        # =============================================================== Glossary
        with gr.Tab("Glossary"):
            with gr.Row():
                search = gr.Textbox(label="Search", scale=3)
                status_f = gr.Dropdown(["All", "Proposed", "Locked", "Conflicts"], value="All", label="Show", scale=1)
                type_f = gr.Dropdown(["All"] + TYPES, value="All", label="Type", scale=1)
                find_btn = gr.Button("Filter", scale=1)
            table = gr.Dataframe(headers=fmt.GLOSSARY_HEADERS, interactive=False, value=app.glossary_rows())
            popup = gr.HTML(fmt.popup_html(None))
            with gr.Row():
                t_id = gr.Textbox(label="Term id (blank = new)", scale=1)
                t_zh = gr.Textbox(label="Chinese", scale=2)
                t_en = gr.Textbox(label="English (main)", scale=2)
                t_type = gr.Dropdown(TYPES, value="other", label="Type", scale=1)
                t_gender = gr.Dropdown(["", "m", "f"], value="", label="Gender", scale=1)
            t_notes = gr.Textbox(label="Notes")
            with gr.Row():
                save_btn = gr.Button("Save (locks the term)", variant="primary")
                lock_btn, unlock_btn, del_btn = gr.Button("Lock"), gr.Button("Unlock"), gr.Button("Delete")
            with gr.Row():
                alt_pick = gr.Dropdown(label="Alternates", choices=[], allow_custom_value=True, scale=3)
                main_btn = gr.Button("Use as main", scale=1)
                alt_new = gr.Textbox(label="Add alternate", scale=2)
                alt_btn = gr.Button("Add", scale=1)
            gmsg = gr.Markdown()

            def do_filter(s, st, ty):
                return app.glossary_rows(s, st, ty)
            find_btn.click(do_filter, [search, status_f, type_f], table)

            def on_select(df, evt: gr.SelectData):
                tid = int(df.iloc[evt.index[0], 0])
                html, t = app.term_popup(tid)
                return (html, str(tid), t["zh"], t["en"], t["type"], t["gender"], t["notes"],
                        gr.update(choices=app.term_variants(tid), value=t["en"]))
            table.select(on_select, table, [popup, t_id, t_zh, t_en, t_type, t_gender, t_notes, alt_pick])

            def after(msg, tid, s, st, ty):
                html, t = app.term_popup(tid) if tid else (fmt.popup_html(None), None)
                return msg, app.glossary_rows(s, st, ty), html
            flt = [search, status_f, type_f]

            def do_save(tid, zh, en, ty, g, notes, s, st, ty2):
                msg = app.save_term(tid, zh, en, ty, g, notes)
                if not tid:
                    t = app.store.by_zh(app.novel_id, zh)
                    tid = str(t["id"]) if t else ""
                return after(msg, tid, s, st, ty2)
            save_btn.click(do_save, [t_id, t_zh, t_en, t_type, t_gender, t_notes] + flt, [gmsg, table, popup])
            for btn, action in ((lock_btn, "lock"), (unlock_btn, "unlock"), (del_btn, "delete")):
                btn.click(lambda tid, s, st, ty, a=action: after(app.term_action(tid, a), None if a == "delete" else tid, s, st, ty),
                          [t_id] + flt, [gmsg, table, popup])
            main_btn.click(lambda tid, v, s, st, ty: after(app.term_action(tid, "main", v), tid, s, st, ty),
                           [t_id, alt_pick] + flt, [gmsg, table, popup])
            alt_btn.click(lambda tid, v, s, st, ty: after(app.term_action(tid, "alt", v), tid, s, st, ty),
                          [t_id, alt_new] + flt, [gmsg, table, popup])

            with gr.Accordion("Build / extend the glossary from the chapters", open=False):
                gb = gr.Button("Build glossary (resumable)")
                gstat = gr.Textbox(label="Progress", interactive=False)
                gb.click(app.build_glossary, None, gmsg)
                gref = gr.Button("Refresh progress")
                gref.click(app.glossary_job_text, None, gstat)
            with gr.Accordion("CSV import / export", open=False):
                exp = gr.Button("Export CSV")
                out_file = gr.File(label="Download")
                exp.click(app.export_glossary, None, out_file)
                up = gr.File(label="Import CSV (rows are locked)")
                up.upload(app.import_glossary, up, gmsg)

        # =============================================================== Replacement rules
        with gr.Tab("Replacements"):
            gr.Markdown("Applied to the translated text when you read or export. Rules run top to bottom.")
            rules_tbl = gr.Dataframe(headers=["id", "find", "replace", "regex", "ignore case", "enabled"],
                                     interactive=False, value=app.rules_rows())
            with gr.Row():
                r_find, r_rep = gr.Textbox(label="Find"), gr.Textbox(label="Replace with")
                r_re, r_ic = gr.Checkbox(False, label="Regex"), gr.Checkbox(False, label="Ignore case")
                r_add = gr.Button("Add rule", variant="primary")
            with gr.Row():
                r_id = gr.Number(label="Rule id", precision=0)
                r_en, r_dis, r_up, r_dn, r_del = (gr.Button("Enable"), gr.Button("Disable"), gr.Button("Move up"),
                                                  gr.Button("Move down"), gr.Button("Delete"))
            rmsg = gr.Markdown()
            sample = gr.Textbox(label="Test text", lines=3)
            sample_out = gr.Textbox(label="Result", lines=3, interactive=False)
            r_test = gr.Button("Test rules")

            def add_rule(f, r, rx, ic):
                m = app.add_rule(f, r, rx, ic)
                return m, app.rules_rows()
            r_add.click(add_rule, [r_find, r_rep, r_re, r_ic], [rmsg, rules_tbl])
            for btn, action in ((r_en, "enable"), (r_dis, "disable"), (r_up, "up"), (r_dn, "down"), (r_del, "delete")):
                btn.click(lambda rid, a=action: (app.rule_action(rid, a), app.rules_rows()), r_id, [rmsg, rules_tbl])
            r_test.click(app.test_rules, sample, sample_out)

        # =============================================================== Reader
        with gr.Tab("Reader"):
            pf = app.reader_prefs()
            with gr.Row():
                ch_pick = gr.Dropdown(label="Chapter", choices=app.reader_choices(), value=pf["last"] or None, scale=4)
                prev_btn, next_btn = gr.Button("◀ Prev", scale=1), gr.Button("Next ▶", scale=1)
            with gr.Row():
                font = gr.Slider(14, 34, value=pf["font"], step=1, label="Font size")
                dark = gr.Checkbox(pf["dark"], label="Dark mode")
            r_status = gr.Markdown()
            r_html = gr.HTML()
            gr.Markdown("### Terms in this chapter - select one to edit it, then re-translate if you want the chapter redone")
            r_terms = gr.Dataframe(headers=["id", "Chinese", "English", "status"], interactive=False)
            r_popup = gr.HTML()
            with gr.Row():
                rt_id, rt_zh = gr.Textbox(label="id", scale=1), gr.Textbox(label="Chinese", scale=2)
                rt_en = gr.Textbox(label="English (main)", scale=3)
                rt_type = gr.Dropdown(TYPES, value="other", label="Type", scale=1)
            rt_notes = gr.Textbox(label="Notes")
            with gr.Row():
                rt_save = gr.Button("Save term (locks it)", variant="primary")
                rt_retrans = gr.Button("Re-translate this chapter")
                rt_reload = gr.Button("Reload chapter")
            r_msg = gr.Markdown()

            def show(n, f, d):
                return app.reader_page(n, f, d)
            r_out = [r_html, r_status, r_terms]
            ch_pick.change(show, [ch_pick, font, dark], r_out)
            rt_reload.click(show, [ch_pick, font, dark], r_out)
            dark.change(lambda n, f, d: (app.save_reader_prefs(f, d), app.reader_page(n, f, d))[1], [ch_pick, font, dark], r_out)
            getattr(font, "release", font.change)(
                lambda n, f, d: (app.save_reader_prefs(f, d), app.reader_page(n, f, d))[1], [ch_pick, font, dark], r_out)
            prev_btn.click(lambda n: app.neighbor(n, -1), ch_pick, ch_pick)
            next_btn.click(lambda n: app.neighbor(n, 1), ch_pick, ch_pick)

            def pick_term(df, evt: gr.SelectData):
                tid = int(df.iloc[evt.index[0], 0])
                html, t = app.term_popup(tid)
                return html, str(tid), t["zh"], t["en"], t["type"], t["notes"]
            r_terms.select(pick_term, r_terms, [r_popup, rt_id, rt_zh, rt_en, rt_type, rt_notes])

            def save_and_reload(tid, zh, en, ty, notes, n, f, d):
                msg = app.save_term(tid, zh, en, ty, "", notes) if tid else "Select a term first."
                page = app.reader_page(n, f, d)
                return (msg + " Tag-mode chapters already show the new name.",) + page
            rt_save.click(save_and_reload, [rt_id, rt_zh, rt_en, rt_type, rt_notes, ch_pick, font, dark], [r_msg] + r_out)
            rt_retrans.click(app.retranslate, ch_pick, r_msg)

        # =============================================================== Export
        with gr.Tab("Export"):
            gr.Markdown("Exports translated chapters with the current glossary names and replacement rules. Saved to `exports/` on Drive.")
            with gr.Row():
                kind = gr.Dropdown(["EPUB", "TXT"], value="EPUB", label="Format")
                e_from = gr.Number(0, label="From chapter (0 = first)", precision=0)
                e_to = gr.Number(0, label="To chapter (0 = last)", precision=0)
            author = gr.Textbox(label="Author (optional)")
            e_btn = gr.Button("Export", variant="primary")
            e_file, e_msg = gr.File(label="Download"), gr.Markdown()
            e_btn.click(app.export, [kind, e_from, e_to, author], [e_file, e_msg])

        # =============================================================== Settings
        with gr.Tab("Settings"):
            s0 = app.get_settings()
            censor = gr.Checkbox(s0["censor"], label="Censorship ON (family-friendly wording + default safety filters). OFF = faithful translation, safety filters relaxed")
            with gr.Row():
                workers = gr.Number(s0["workers"], label="Workers (0 = auto)", precision=0)
                batch = gr.Number(s0["batch_size"], label="Glossary batch size (chapters)", precision=0)
                minf = gr.Number(s0["min_freq"], label="Glossary min occurrences", precision=0)
            s_btn = gr.Button("Save settings")
            s_msg = gr.Markdown()
            s_btn.click(app.save_settings, [censor, workers, batch, minf], s_msg)
            gr.Markdown("### Rate limits (editable; saved to Drive)")
            lim = gr.Dataframe(headers=["model", "rpm", "tpm", "rpd"], value=app.limits_rows(), interactive=True)
            lim_btn = gr.Button("Apply limits")
            lim_btn.click(app.apply_limits, lim, s_msg)
            gr.Markdown("### API keys (one per line; `KEY,projectA` for keys sharing a Google Cloud project)")
            key_box = gr.Textbox(lines=4, label="Paste keys", type="password")
            key_btn = gr.Button("Save keys")
            key_btn.click(app.add_keys, key_box, s_msg).then(lambda: "", None, key_box)

        def switch(nid):
            app.select_novel(nid)
            s = app.get_settings()
            pf2 = app.reader_prefs()
            return (app.glossary_rows(), app.rules_rows(), s["censor"], s["workers"], s["batch_size"], s["min_freq"],
                    gr.update(choices=app.reader_choices(), value=pf2["last"] or None), pf2["font"], pf2["dark"])
        novel.change(switch, novel, [table, rules_tbl, censor, workers, batch, minf, ch_pick, font, dark])

        def create(title):
            msg = app.new_novel(title)
            return msg, novel_choices()
        new_btn.click(create, new_title, [note, novel])
    return demo


def launch(app, password=None, block=True):
    """share=True gives a public link in Colab. Set a password: anyone with the link can otherwise open the app."""
    demo = build_ui(app)
    demo.queue()
    return demo.launch(share=True, auth=("me", password) if password else None, prevent_thread_lock=not block, debug=False)
