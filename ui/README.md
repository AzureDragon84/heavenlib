# UI (editable copy of the lncrawl web app)

This is the complete frontend of `lightnovel-crawler` v4.14.0, pulled out of
`lncrawl/server/web/` into a tree you own and can change freely. Nothing here
depends on the private `lncrawl/lncrawl-web` repository.

The shipped build is a Vite output: a `index.html` shell plus ~99 already-split
ES modules in `assets/`. Every import between chunks is a relative specifier, so
the graph runs directly in the browser. There is **no bundler and no build
step** — edit a file, refresh the page.

## Layout

```
ui/
├── index.html            DOM shell: fonts, meta, <div id="root">, entry <script>
├── assets/
│   ├── index-CB_ymHI8.js APP ENTRY — router, redux store, slices, axios client,
│   │                     theme tokens, and the <App/> render target
│   ├── *.js              one file per screen/component/hook (decompiled)
│   ├── vendor-react-*.js React + react-router        (copied verbatim)
│   ├── vendor-redux-*.js redux, redux-toolkit, persist
│   ├── vendor-antd-*.js  Ant Design components
│   └── *.css             all styles, original filenames
├── icons/, lncrawl.svg, manifest.webmanifest, version, *.html (static)
└── src/store.js          readable re-exports of store / api / slices
```

`assets/index-CB_ymHI8.js` is the file to know: it is the app entry *and* the
shared module every screen imports (`store`, `api`, `authSlice`, …). Its export
list at the bottom maps single letters to the bindings other chunks import, e.g.
`we as g` is the store.

## Where things are

| What | How to find it |
| --- | --- |
| A screen | `assets/Login-*.js`, `assets/NovelReader-*.js`, `assets/SettingsPage-*.js`, `assets/ActivityDashboard-*.js` … |
| Lazy routes | the `C.lazy(() => import("./…"))` calls in the entry |
| Redux slices | search the entry for `name: "auth"`, `"reader"`, `"config"`, `"global"`, `"notification"`, `"history"`, `"selection"` |
| Store wiring | end of the entry: `createRoot(document.getElementById("root"))` → `StrictMode` → `Provider store` → `PersistGate` → `ConfigProvider` → app |
| API base | the axios instance exported as `c` — every call is `/api/…` |
| antd theme | `const Gh = { algorithm: [ha.darkAlgorithm], token: {…} }` in the entry |
| PWA | removed from `index.html`; `sw.js`/`workbox-*.js` were not copied |

## Editing notes

- The code is de-minified, not original source: identifiers inside a chunk are
  stable and readable, but shared bindings arrive aliased
  (`import { A as u, S as y } from "./vendor-antd-*.js";`) because the exported
  names are the bundler's. Prefer the modules that already exist over adding new
  ones; if you add a file, reference it with a plain relative path.
- Styling is global CSS, not CSS modules: class names are already baked into the
  markup. Add rules to the relevant `assets/*.css`.
- `vendor-*.js` are pre-bundled library builds (production React, antd, redux).
  Treat them as read-only; swapping in npm packages would mean rewriting every
  import in all 96 chunks.

## Running it

`lncrawl` serves this directory when `LNCRAWL_WEB_DIR` is set:

```bash
cd lightnovel-crawler
LNCRAWL_WEB_DIR=/workspace/chats/776d65de250793214a5a3930/ui \
  uv run python -m lncrawl -ll server --host 0.0.0.0 --port 8181
```

Unset the variable and the packaged `lncrawl/server/web/` build is used instead,
so this tree is an override, never a change to upstream output.

## Regenerating

`../tools/extract-ui.sh <path-to-lncrawl/server/web> ui ../tools/node_modules/.bin/webcrack`

Re-extracting **overwrites `ui/`**, so only run it against a newer build when you
mean to replace the copy. Keep your changes in git first.
