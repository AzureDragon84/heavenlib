// Clean import surface for the app state, so feature code does not need to
// remember the minifier's export letters.
//
// Everything below is re-exported from the entry chunk that creates it. The
// letters are that chunk's own export names — see the `export { ... }` list at
// the bottom of ../assets/index-CB_ymHI8.js.
//
// Where the pieces actually live:
//   store assembly   assets/index-CB_ymHI8.js  ~line 12445  (createRoot → Provider → PersistGate)
//   auth slice       assets/index-CB_ymHI8.js  ~line 3229   (`name: "auth"`)
//   config slice     assets/index-CB_ymHI8.js  ~line 5944   (`name: "config"`)
//   editor slice     assets/index-CB_ymHI8.js  ~line 6195   (`name: "editor"`)
//   reader slice     assets/index-CB_ymHI8.js  ~line 6362   (`name: "reader"`)
//   selection slice  assets/index-CB_ymHI8.js  ~line 6535   (`name: "selection"`)
//   stats slice      assets/index-CB_ymHI8.js  ~line 7118   (`name: "stats"`)
//   routing          assets/index-CB_ymHI8.js  (react-router route table)
//   theme tokens     assets/index-CB_ymHI8.js  (`const Gh = { algorithm: [darkAlgorithm], ... }`)

/** The redux store (configureStore + redux-persist). */
export { g as store } from "../assets/index-CB_ymHI8.js";

/** The axios instance every API call goes through (`api.post("/api/...")`). */
export { c as api } from "../assets/index-CB_ymHI8.js";

/** Auth: `auth.action.login(...)`, `auth.select.user`, ...  (slice `name: "auth"`). */
export { A as auth } from "../assets/index-CB_ymHI8.js";

/** App config: list page sizes, refresh intervals, reader preload flags. */
export { C as config } from "../assets/index-CB_ymHI8.js";

/** Reader: theme, font, line height, text align, TTS speaking state. */
export { H as reader } from "../assets/index-CB_ymHI8.js";
