import { r as i, q as ce, j as s, k as ie } from "./vendor-react-DIn3f8FS.js";
import { E as de } from "./ErrorState-mSasR3MR.js";
import { C as k, c as q, s as D, r as U, u as G, R as ge, j as V, a8 as H, t as ue, g as he, A as fe, Z as pe, L as me } from "./index-CB_ymHI8.js";
import { j as I } from "./vendor-redux-C7l8XcTz.js";
import { f as xe, g as w } from "./utils-CvefR2nq.js";
import { d as ye } from "./debounce-cirle_-O.js";
import { I as be, T as p, i as P, B as b, t as S, H as W, _ as K, G as je, F as m, g as _e, a1 as ve, r as Se, U as Ce, C as Te, V as ke, W as Le, X as Re, s as Me, y as Ie, N as O } from "./vendor-antd-fitava7F.js";
import { i as X, t as we } from "./toString-CyGcNvj-.js";
import { a as Z } from "./isSymbol-C7jn4vLP.js";
import { a as J, e as Pe } from "./_MapCache-C3_LXF6G.js";
import { R as L } from "./TranslationOutlined-9t9-GuPI.js";
import { R as Be, a as Ee } from "./SortAscendingOutlined-Bj5f0OFc.js";
import { R as ze } from "./AppstoreOutlined-C98gMLkc.js";
import { R } from "./StopOutlined-CVcNbZS6.js";
import { F as Ne } from "./Favicon-B3Rm-62-.js";
import { g as $e } from "./gradients-DUCDGjmk.js";
import { R as Oe } from "./PictureOutlined-I2z6JQ_m.js";
import "./isObject-C3e4t58V.js";
var Fe = {
  icon: {
    tag: "svg",
    attrs: {
      viewBox: "64 64 896 896",
      focusable: "false"
    },
    children: [{
      tag: "path",
      attrs: {
        d: "M839.6 433.8L749 150.5a9.24 9.24 0 00-8.9-6.5h-77.4c-4.1 0-7.6 2.6-8.9 6.5l-91.3 283.3c-.3.9-.5 1.9-.5 2.9 0 5.1 4.2 9.3 9.3 9.3h56.4c4.2 0 7.8-2.8 9-6.8l17.5-61.6h89l17.3 61.5c1.1 4 4.8 6.8 9 6.8h61.2c1 0 1.9-.1 2.8-.4 2.4-.8 4.3-2.4 5.5-4.6 1.1-2.2 1.3-4.7.6-7.1zM663.3 325.5l32.8-116.9h6.3l32.1 116.9h-71.2zm143.5 492.9H677.2v-.4l132.6-188.9c1.1-1.6 1.7-3.4 1.7-5.4v-36.4c0-5.1-4.2-9.3-9.3-9.3h-204c-5.1 0-9.3 4.2-9.3 9.3v43c0 5.1 4.2 9.3 9.3 9.3h122.6v.4L587.7 828.9a9.35 9.35 0 00-1.7 5.4v36.4c0 5.1 4.2 9.3 9.3 9.3h211.4c5.1 0 9.3-4.2 9.3-9.3v-43a9.2 9.2 0 00-9.2-9.3zM310.3 167.1a8 8 0 00-12.6 0L185.7 309c-4.2 5.3-.4 13 6.3 13h76v530c0 4.4 3.6 8 8 8h56c4.4 0 8-3.6 8-8V322h76c6.7 0 10.5-7.8 6.3-13l-112-141.9z"
      }
    }]
  },
  name: "sort-descending",
  theme: "outlined"
};
function M() {
  M = Object.assign ? Object.assign.bind() : function (e) {
    for (var a = 1; a < arguments.length; a++) {
      var t = arguments[a];
      for (var r in t) {
        if (Object.prototype.hasOwnProperty.call(t, r)) {
          e[r] = t[r];
        }
      }
    }
    return e;
  };
  return M.apply(this, arguments);
}
const Ae = (e, a) => i.createElement(be, M({}, e, {
  ref: a,
  icon: Fe
}));
const qe = i.forwardRef(Ae);
var De = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/;
var Ue = /^\w*$/;
function Q(e, a) {
  if (X(e)) {
    return false;
  }
  var t = typeof e;
  if (t == "number" || t == "symbol" || t == "boolean" || e == null || Z(e)) {
    return true;
  } else {
    return Ue.test(e) || !De.test(e) || a != null && e in Object(a);
  }
}
var Ge = "Expected a function";
function B(e, a) {
  if (typeof e != "function" || a != null && typeof a != "function") {
    throw new TypeError(Ge);
  }
  function t() {
    var r = arguments;
    var c = a ? a.apply(this, r) : r[0];
    var o = t.cache;
    if (o.has(c)) {
      return o.get(c);
    }
    var d = e.apply(this, r);
    t.cache = o.set(c, d) || o;
    return d;
  }
  t.cache = new (B.Cache || J)();
  return t;
}
B.Cache = J;
var Ve = 500;
function He(e) {
  var a = B(e, function (r) {
    if (t.size === Ve) {
      t.clear();
    }
    return r;
  });
  var t = a.cache;
  return a;
}
var We = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g;
var Ke = /\\(\\)?/g;
var Xe = He(function (e) {
  var a = [];
  if (e.charCodeAt(0) === 46) {
    a.push("");
  }
  e.replace(We, function (t, r, c, o) {
    a.push(c ? o.replace(Ke, "$1") : r || t);
  });
  return a;
});
function Ze(e, a) {
  if (X(e)) {
    return e;
  } else if (Q(e, a)) {
    return [e];
  } else {
    return Xe(we(e));
  }
}
function Y(e) {
  if (typeof e == "string" || Z(e)) {
    return e;
  }
  var a = e + "";
  if (a == "0" && 1 / e == -Infinity) {
    return "-0";
  } else {
    return a;
  }
}
function Je(e, a) {
  a = Ze(a, e);
  for (var t = 0, r = a.length; e != null && t < r;) {
    e = e[Y(a[t++])];
  }
  if (t && t == r) {
    return e;
  } else {
    return undefined;
  }
}
function Qe(e) {
  return function (a) {
    if (a == null) {
      return undefined;
    } else {
      return a[e];
    }
  };
}
function Ye(e) {
  return function (a) {
    return Je(a, e);
  };
}
function es(e) {
  if (Q(e)) {
    return Qe(Y(e));
  } else {
    return Ye(e);
  }
}
function ss(e) {
  return es(e);
}
function as(e, a) {
  for (var t = -1, r = e.length, c = 0, o = []; ++t < r;) {
    var d = e[t];
    var n = a ? a(d) : d;
    if (!t || !Pe(n, g)) {
      var g = n;
      o[c++] = d === 0 ? 0 : d;
    }
  }
  return o;
}
function ts(e, a) {
  if (e && e.length) {
    return as(e, ss(a));
  } else {
    return [];
  }
}
function rs() {
  const [e, a] = ce();
  const t = I(k.select.listFilterDebounceMs);
  const [r, c] = i.useState(0);
  const [o, d] = i.useState(true);
  const [n, g] = i.useState();
  const [h, x] = i.useState([]);
  const [C, y] = i.useState([]);
  const ee = i.useMemo(() => e.get("tab") || "active", [e]);
  const se = i.useMemo(() => e.get("sort") || "version", [e]);
  const ae = i.useMemo(() => e.get("asc") === "1" ? "asc" : "desc", [e]);
  const E = i.useMemo(() => e.get("search") || "", [e]);
  const T = i.useMemo(() => e.get("lang") || undefined, [e]);
  const j = i.useMemo(() => (e.get("feat") || "").split(","), [e]);
  const _ = {
    tab: ee,
    sortBy: se,
    sortOrder: ae,
    search: E,
    language: T,
    features: {
      has_manga: j.includes("manga"),
      has_mtl: j.includes("mtl"),
      can_search: j.includes("search"),
      can_login: j.includes("login")
    }
  };
  const te = i.useMemo(() => ye(l => {
    a(v => {
      const u = new URLSearchParams(v);
      if (l.tab !== "active") {
        u.set("tab", l.tab);
      } else {
        u.delete("tab");
      }
      if (l.search) {
        u.set("search", l.search);
      } else {
        u.delete("search");
      }
      if (l.language) {
        u.set("lang", l.language);
      } else {
        u.delete("lang");
      }
      if (l.sortOrder === "asc") {
        u.set("asc", "1");
      } else {
        u.delete("asc");
      }
      if (l.sortBy && l.sortBy !== "version") {
        u.set("sort", l.sortBy);
      } else {
        u.delete("sort");
      }
      const $ = [l.features.has_manga && "manga", l.features.has_mtl && "mtl", l.features.can_search && "search", l.features.can_login && "login"].filter(Boolean);
      if ($.length > 0) {
        u.set("feat", $.join(","));
      } else {
        u.delete("feat");
      }
      return u;
    });
  }, t), [a, t]);
  i.useEffect(() => {
    queueMicrotask(async () => {
      g(undefined);
      try {
        const l = await q.get("/api/sources");
        x(l.data);
      } catch (l) {
        g(D(l));
      } finally {
        d(false);
      }
    });
  }, [r]);
  const re = i.useCallback(() => {
    c(l => l + 1);
  }, []);
  const ne = i.useMemo(() => Array.from(new Set(h.map(l => l.language))).sort(), [h]);
  const z = JSON.stringify(_);
  i.useEffect(() => {
    queueMicrotask(() => {
      y(xe(h, _));
    });
  }, [h, z]);
  const N = i.useMemo(() => {
    let l = T ? 1 : 0;
    l += Object.values(_.features).filter(Boolean).length;
    return l;
  }, [T, z]);
  const oe = N > 0 || !!E;
  const le = i.useCallback(() => {
    a(l => {
      const v = new URLSearchParams();
      const u = l.get("tab");
      if (u) {
        v.set("tab", u);
      }
      return v;
    });
  }, [a]);
  return {
    loading: o,
    error: n,
    languages: ne,
    sources: C,
    refresh: re,
    filter: _,
    setFilter: te,
    activeFilterCount: N,
    hasActiveFilters: oe,
    clearFilters: le
  };
}
const ns = "_page_sscqe_1";
const os = "_heroBadge_sscqe_7";
const ls = "_toolbar_sscqe_20";
const cs = "_panel_sscqe_29";
const is = "_grid_sscqe_38";
const ds = "_field_sscqe_44";
const gs = "_fieldLabel_sscqe_51";
const us = "_toggles_sscqe_59";
const hs = "_toggle_sscqe_59";
const fs = "_chips_sscqe_72";
const ps = "_cardGrid_sscqe_80";
const ms = "_card_sscqe_80";
const xs = "_cardDisabled_sscqe_98";
const f = {
  page: ns,
  heroBadge: os,
  toolbar: ls,
  panel: cs,
  grid: is,
  field: ds,
  fieldLabel: gs,
  toggles: us,
  toggle: hs,
  chips: fs,
  cardGrid: ps,
  card: ms,
  cardDisabled: xs
};
const F = {
  has_manga: "Manga",
  has_mtl: "MTL",
  can_search: "Searchable",
  can_login: "Login"
};
const ys = ({
  filter: e,
  setFilter: a,
  hasActiveFilters: t,
  clearFilters: r
}) => {
  if (!t) {
    return null;
  }
  const c = [];
  if (e.search) {
    c.push({
      key: "search",
      label: `“${e.search}”`,
      onClose: () => a({
        ...e,
        search: ""
      })
    });
  }
  if (e.language) {
    c.push({
      key: "language",
      label: w(e.language),
      color: "green",
      onClose: () => a({
        ...e,
        language: undefined
      })
    });
  }
  Object.keys(F).forEach(o => {
    if (e.features[o]) {
      c.push({
        key: o,
        label: F[o],
        color: "geekblue",
        onClose: () => a({
          ...e,
          features: {
            ...e.features,
            [o]: false
          }
        })
      });
    }
  });
  return s.jsxs("div", {
    className: f.chips,
    children: [s.jsx(p.Text, {
      type: "secondary",
      style: {
        fontSize: 12
      },
      children: "Active:"
    }), c.map(o => s.jsx(P, {
      closable: true,
      color: o.color,
      onClose: o.onClose,
      style: {
        margin: 0,
        borderRadius: 999,
        paddingInline: 10
      },
      children: o.label
    }, o.key)), s.jsx(b, {
      type: "link",
      size: "small",
      onClick: r,
      children: "Clear all"
    })]
  });
};
const bs = [{
  key: "has_manga",
  label: "Manga",
  icon: s.jsx(U, {})
}, {
  key: "has_mtl",
  label: "MTL",
  icon: s.jsx(L, {})
}, {
  key: "can_search",
  label: "Searchable",
  icon: s.jsx(K, {})
}, {
  key: "can_login",
  label: "Login",
  icon: s.jsx(G, {})
}];
const A = ({
  filter: e,
  setFilter: a,
  languages: t
}) => {
  const {
    token: r
  } = S.useToken();
  const c = {
    "--bar-border": r.colorBorderSecondary,
    "--label-color": r.colorTextTertiary
  };
  const o = i.useMemo(() => {
    const n = t.map(g => ({
      value: g,
      label: w(g)
    })).filter(g => g.label !== "").sort((g, h) => g.label.localeCompare(h.label));
    return ts(n, "label");
  }, [t]);
  const d = n => {
    a({
      ...e,
      features: {
        ...e.features,
        [n]: !e.features[n]
      }
    });
  };
  return s.jsxs("div", {
    className: f.grid,
    style: c,
    children: [s.jsxs("div", {
      className: f.field,
      children: [s.jsx(p.Text, {
        className: f.fieldLabel,
        children: "Language"
      }), s.jsx(W, {
        allowClear: true,
        virtual: false,
        options: o,
        value: e.language || null,
        placeholder: "Any language",
        onChange: n => a({
          ...e,
          language: n
        }),
        showSearch: true,
        optionFilterProp: "label"
      })]
    }), s.jsxs("div", {
      className: f.field,
      children: [s.jsx(p.Text, {
        className: f.fieldLabel,
        children: "Capabilities"
      }), s.jsx("div", {
        className: f.toggles,
        children: bs.map(n => s.jsxs(P.CheckableTag, {
          className: f.toggle,
          checked: !!e.features[n.key],
          onChange: () => d(n.key),
          children: [n.icon, " ", n.label]
        }, n.key))
      })]
    })]
  });
};
const js = [{
  value: "version",
  label: "Last updated"
}, {
  value: "domain",
  label: "Name"
}, {
  value: "total_novels",
  label: "Novels found"
}, {
  value: "total_commits",
  label: "Commits"
}];
const _s = e => {
  const {
    filter: a,
    setFilter: t,
    activeFilterCount: r,
    clearFilters: c
  } = e;
  const o = je.useBreakpoint();
  const {
    token: d
  } = S.useToken();
  const [n, g] = i.useState(false);
  const h = {
    "--bar-bg": d.colorFillQuaternary,
    "--bar-border": d.colorBorderSecondary,
    "--panel-bg": d.colorBgContainer,
    "--label-color": d.colorTextTertiary
  };
  const x = !!o.lg;
  const C = () => t({
    ...a,
    sortOrder: a.sortOrder === "asc" ? "desc" : "asc"
  });
  return s.jsxs("div", {
    style: h,
    children: [s.jsxs("div", {
      className: f.toolbar,
      children: [s.jsxs(m, {
        gap: 10,
        align: "center",
        wrap: true,
        children: [s.jsx(_e.Search, {
          size: "large",
          allowClear: true,
          defaultValue: a.search,
          placeholder: "Search by URL",
          onSearch: y => t({
            ...a,
            search: y
          }),
          onClear: () => t({
            ...a,
            search: ""
          }),
          style: {
            flex: "2 1 240px",
            minWidth: 180
          }
        }), s.jsxs(m, {
          gap: 0,
          children: [s.jsx(W, {
            size: "large",
            value: a.sortBy,
            options: js,
            onChange: y => t({
              ...a,
              sortBy: y
            }),
            style: {
              flex: "1 1 150px",
              minWidth: 140
            }
          }), s.jsx(b, {
            size: "large",
            icon: a.sortOrder === "asc" ? s.jsx(Be, {}) : s.jsx(qe, {}),
            onClick: C,
            title: a.sortOrder === "asc" ? "Ascending" : "Descending"
          })]
        }), s.jsx(ve, {
          count: r,
          size: "small",
          color: d.colorPrimary,
          children: s.jsx(b, {
            size: "large",
            type: n || r ? "primary" : "default",
            ghost: n || !!r,
            icon: s.jsx(Ee, {}),
            onClick: () => g(y => !y),
            children: "Filters"
          })
        })]
      }), x && n && s.jsx("div", {
        className: f.panel,
        children: s.jsx(A, {
          ...e
        })
      })]
    }), !x && s.jsx(Se, {
      title: "Filters",
      placement: "bottom",
      open: n,
      onClose: () => g(false),
      styles: {
        body: {
          paddingTop: 12
        }
      },
      footer: s.jsxs(m, {
        justify: "space-between",
        align: "center",
        children: [s.jsx(b, {
          type: "text",
          onClick: c,
          children: "Clear all"
        }), s.jsx(b, {
          type: "primary",
          onClick: () => g(false),
          children: "Show results"
        })]
      }),
      children: s.jsx(A, {
        ...e
      })
    })]
  });
};
const vs = [{
  value: "active",
  label: "Active",
  icon: s.jsx(ge, {})
}, {
  value: "used",
  label: "In use",
  icon: s.jsx(ze, {})
}, {
  value: "disabled",
  label: "Disabled",
  icon: s.jsx(R, {})
}];
const Ss = ({
  totalItems: e,
  filter: a,
  onChange: t
}) => s.jsxs(m, {
  align: "center",
  justify: "space-between",
  gap: 10,
  wrap: true,
  children: [s.jsx(Ce, {
    value: a.tab,
    options: vs,
    onChange: r => t({
      ...a,
      tab: r
    })
  }), e ? s.jsxs(p.Text, {
    type: "secondary",
    style: {
      fontSize: 13
    },
    children: [e, " crawler", e > 1 ? "s" : ""]
  }) : null]
});
function Cs(e) {
  const a = [];
  if (e.has_manga) {
    a.push({
      key: "manga",
      label: "Manga",
      color: "gold",
      icon: s.jsx(Oe, {})
    });
  } else {
    a.push({
      key: "novel",
      label: "Novel",
      color: "purple",
      icon: s.jsx(U, {})
    });
  }
  if (e.has_mtl) {
    a.push({
      key: "mtl",
      label: "MTL",
      color: "cyan",
      icon: s.jsx(L, {})
    });
  }
  if (e.can_search) {
    a.push({
      key: "search",
      label: "Search",
      color: "blue",
      icon: s.jsx(K, {})
    });
  }
  if (e.can_login) {
    a.push({
      key: "login",
      label: "Login",
      color: "magenta",
      icon: s.jsx(G, {})
    });
  }
  if (e.language) {
    a.push({
      key: "language",
      label: e.language,
      color: "magenta",
      icon: s.jsx(L, {})
    });
  }
  return a;
}
const Ts = ({
  source: e,
  disabled: a
}) => {
  const t = ie();
  const {
    token: r
  } = S.useToken();
  const c = V(H(Number(e.version) * 1000));
  const o = i.useMemo(() => Cs(e), [e]);
  const d = {
    "--card-hover-shadow": r.boxShadowSecondary,
    "--card-hover-border": r.colorPrimaryBorderHover
  };
  return s.jsxs(Te, {
    size: "small",
    className: `${f.card} ${a ? f.cardDisabled : ""}`,
    style: d,
    onClick: () => t(`/source/${e.domain}`),
    children: [s.jsxs(m, {
      align: "center",
      gap: 12,
      children: [s.jsx(Ne, {
        size: "large",
        url: e.url,
        style: {
          background: $e(e.url)
        },
        icon: a ? s.jsx(R, {}) : s.jsx(ue, {})
      }), s.jsxs(m, {
        vertical: true,
        flex: 1,
        style: {
          minWidth: 0
        },
        gap: 2,
        children: [s.jsx(p.Text, {
          strong: true,
          ellipsis: true,
          children: e.domain
        }), s.jsxs(m, {
          align: "center",
          gap: 6,
          wrap: true,
          children: [!!e.language && s.jsx(p.Text, {
            type: "secondary",
            style: {
              fontSize: 12
            },
            children: w(e.language)
          }), !!e.language && !!e.version && !!c && s.jsx(p.Text, {
            type: "secondary",
            style: {
              fontSize: 12
            },
            children: "·"
          }), !!e.version && !!c && s.jsx(ke, {
            title: "Last updated",
            children: s.jsxs(p.Text, {
              type: "secondary",
              style: {
                fontSize: 12
              },
              children: [s.jsx(Le, {
                style: {
                  marginRight: 4
                }
              }), c]
            })
          })]
        })]
      }), !a && e.total_novels > 0 && s.jsxs(m, {
        vertical: true,
        align: "flex-end",
        style: {
          flexShrink: 0
        },
        children: [s.jsx(p.Text, {
          strong: true,
          style: {
            fontSize: 18,
            lineHeight: 1.1
          },
          children: e.total_novels > 0 ? e.total_novels.toLocaleString() : "—"
        }), s.jsx(p.Text, {
          type: "secondary",
          style: {
            fontSize: 11
          },
          children: e.total_novels === 1 ? "novel" : "novels"
        })]
      })]
    }), a && e.disable_reason ? s.jsxs(p.Text, {
      type: "danger",
      italic: true,
      ellipsis: true,
      style: {
        fontSize: 12,
        marginTop: 10
      },
      children: [s.jsx(R, {
        style: {
          marginRight: 6
        }
      }), e.disable_reason]
    }) : o.length > 0 && s.jsx(m, {
      gap: 6,
      align: "center",
      wrap: true,
      style: {
        marginTop: 10
      },
      children: o.map(n => s.jsx(P, {
        variant: "filled",
        icon: n.icon,
        color: n.color,
        children: n.label
      }, n.key))
    })]
  });
};
const ks = ({
  sources: e,
  disabled: a
}) => {
  const t = I(k.select.SourceListPageSize);
  const [r, c] = i.useState(1);
  const o = e.length;
  const d = Math.max(1, Math.ceil(o / t));
  const n = Math.min(r, d);
  const g = i.useMemo(() => e.slice((n - 1) * t, n * t), [e, n, t]);
  return s.jsxs(m, {
    vertical: true,
    gap: 16,
    children: [s.jsx("div", {
      className: f.cardGrid,
      children: g.map(h => s.jsx(Ts, {
        source: h,
        disabled: a
      }, h.domain))
    }), s.jsx(Re, {
      align: "center",
      current: n,
      total: o,
      pageSize: t,
      hideOnSinglePage: true,
      showSizeChanger: true,
      pageSizeOptions: [6, 12, 18, 24, 48],
      onChange: (h, x) => {
        c(h);
        if (x !== t) {
          he.dispatch(k.action.setSourceListPageSize(x));
        }
      }
    })]
  });
};
const Vs = () => {
  var n;
  const e = rs();
  const {
    token: a
  } = S.useToken();
  const t = I(fe.select.isAdmin);
  const [r, c] = Me.useMessage();
  const o = {
    "--badge-bg": `linear-gradient(135deg, ${a.colorPrimary}, ${a.colorInfo})`,
    "--badge-shadow": `0 8px 24px -10px ${a.colorInfo}`
  };
  const d = async () => {
    try {
      const {
        data: g
      } = await q.post("/api/admin/update-sources");
      const h = H(Number(g) * 1000);
      r.info(`Updated sources to v${g} (${V(h)})`);
      e.refresh();
    } catch (g) {
      r.error(D(g));
    }
  };
  return s.jsxs("div", {
    className: f.page,
    style: o,
    children: [c, s.jsxs(m, {
      align: "center",
      gap: 12,
      children: [s.jsx("div", {
        className: f.heroBadge,
        children: s.jsx(pe, {})
      }), s.jsxs(m, {
        vertical: true,
        flex: 1,
        children: [s.jsx(p.Title, {
          level: 2,
          style: {
            margin: 0
          },
          children: "Crawlers"
        }), s.jsx(p.Text, {
          type: "secondary",
          children: e.loading ? "Loading…" : `${e.sources.length.toLocaleString()} sources`
        })]
      }), t && s.jsx(b, {
        shape: "round",
        type: "primary",
        icon: s.jsx(Ie, {}),
        onClick: d,
        children: "Update"
      })]
    }), s.jsx(_s, {
      ...e
    }), s.jsx(ys, {
      ...e
    }), s.jsx(Ss, {
      filter: e.filter,
      onChange: e.setFilter,
      totalItems: e.sources.length
    }), e.loading ? s.jsx(me, {}) : e.error ? s.jsx(de, {
      error: e.error,
      title: "Failed to load supported sources",
      onRetry: e.refresh
    }) : (n = e.sources) != null && n.length ? s.jsx(ks, {
      sources: e.sources,
      disabled: e.filter.tab === "disabled"
    }) : s.jsx(m, {
      align: "center",
      justify: "center",
      style: {
        padding: "48px 0"
      },
      children: s.jsx(O, {
        description: "No crawlers match your filters",
        image: O.PRESENTED_IMAGE_SIMPLE
      })
    })]
  });
};
export { Vs as SourceListPage };