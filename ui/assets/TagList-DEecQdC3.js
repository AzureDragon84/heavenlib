import { q as k, r as n, j as e, L as I } from "./vendor-react-DIn3f8FS.js";
import { E as w } from "./ErrorState-mSasR3MR.js";
import { c as z, s as N, L as F } from "./index-CB_ymHI8.js";
import { t as $, F as p, T as b, g as O, U, N as P } from "./vendor-antd-fitava7F.js";
import { R as A } from "./TagsOutlined-guWBxegZ.js";
import "./vendor-redux-C7l8XcTz.js";
const L = "popular";
const S = 5;
function B() {
  const [o, c] = k();
  const [r, l] = n.useState(0);
  const [m, g] = n.useState(true);
  const [x, h] = n.useState();
  const [i, f] = n.useState({});
  const a = n.useMemo(() => o.get("search") || "", [o]);
  const y = n.useMemo(() => o.get("sort") || L, [o]);
  n.useEffect(() => {
    (async () => {
      h(undefined);
      try {
        const {
          data: u
        } = await z.get("/api/novel/tags");
        f(u);
      } catch (u) {
        h(N(u));
      } finally {
        g(false);
      }
    })();
  }, [r]);
  const j = n.useMemo(() => {
    const t = Object.values(i);
    if (t.length) {
      return Math.log(Math.max(...t) + 1);
    } else {
      return 0;
    }
  }, [i]);
  const v = n.useMemo(() => {
    const t = a.trim().toLowerCase();
    const u = Object.entries(i).filter(([s]) => !t || s.toLowerCase().includes(t)).map(([s, d]) => {
      const M = j ? Math.log(d + 1) / j : 0;
      const R = Math.min(S - 1, Math.floor(M * S));
      return {
        name: s,
        count: d,
        tier: R
      };
    });
    u.sort((s, d) => y === "name" ? s.name.localeCompare(d.name) : d.count - s.count || s.name.localeCompare(d.name));
    return u;
  }, [i, j, a, y]);
  const C = n.useMemo(() => Object.keys(i).length, [i]);
  const E = n.useCallback(t => {
    c(u => {
      const s = new URLSearchParams(u);
      if ("search" in t) {
        if (t.search) {
          s.set("search", t.search);
        } else {
          s.delete("search");
        }
      }
      if ("sort" in t) {
        if (t.sort && t.sort !== L) {
          s.set("sort", t.sort);
        } else {
          s.delete("sort");
        }
      }
      return s;
    }, {
      replace: true
    });
  }, [c]);
  const _ = n.useCallback(() => {
    g(true);
    l(t => t + 1);
  }, []);
  return {
    loading: m,
    error: x,
    search: a,
    sort: y,
    tags: v,
    totalTags: C,
    tierCount: S,
    refresh: _,
    updateParams: E
  };
}
const q = "_cloud_5b8pz_1";
const D = "_pill_5b8pz_8";
const G = "_count_5b8pz_35";
const T = {
  cloud: q,
  pill: D,
  count: G
};
const V = ({
  tag: o,
  tierCount: c
}) => {
  const {
    token: r
  } = $.useToken();
  const {
    tier: l
  } = o;
  const m = 5 + l * 4;
  const g = 14 + l * 13;
  const x = 13 + l / (c - 1) * 15;
  const h = {
    "--accent": r.colorPrimary,
    "--pill-bg": `color-mix(in srgb, ${r.colorPrimary} ${m}%, ${r.colorBgContainer})`,
    "--pill-bg-hover": `color-mix(in srgb, ${r.colorPrimary} ${m + 10}%, ${r.colorBgContainer})`,
    "--pill-border": `color-mix(in srgb, ${r.colorPrimary} ${g}%, ${r.colorBorderSecondary})`,
    "--pill-color": l >= c - 2 ? r.colorText : r.colorTextSecondary,
    "--count-bg": `color-mix(in srgb, ${r.colorPrimary} 14%, transparent)`,
    "--count-color": r.colorTextSecondary,
    fontSize: x
  };
  return e.jsxs(I, {
    to: `/novels?tags=${encodeURIComponent(o.name)}`,
    className: T.pill,
    style: h,
    title: `${o.count.toLocaleString()} novels tagged “${o.name}”`,
    children: [e.jsx("span", {
      children: o.name
    }), e.jsx("span", {
      className: T.count,
      children: o.count.toLocaleString()
    })]
  });
};
const X = () => {
  const {
    token: o
  } = $.useToken();
  const {
    loading: c,
    error: r,
    search: l,
    sort: m,
    tags: g,
    totalTags: x,
    tierCount: h,
    refresh: i,
    updateParams: f
  } = B();
  return e.jsxs(p, {
    vertical: true,
    gap: 16,
    children: [e.jsxs(p, {
      align: "center",
      gap: 14,
      children: [e.jsx(p, {
        align: "center",
        justify: "center",
        style: {
          width: 48,
          height: 48,
          borderRadius: 14,
          flexShrink: 0,
          background: `linear-gradient(135deg, ${o.colorPrimary}, ${o.colorInfo})`,
          boxShadow: `0 8px 24px -10px ${o.colorInfo}`
        },
        children: e.jsx(A, {
          style: {
            fontSize: 24,
            color: "#fff"
          }
        })
      }), e.jsxs(p, {
        vertical: true,
        children: [e.jsx(b.Title, {
          level: 2,
          style: {
            margin: 0
          },
          children: "Browse by Tag"
        }), e.jsx(b.Text, {
          type: "secondary",
          children: c ? "Loading…" : `${x.toLocaleString()} tags`
        })]
      })]
    }), e.jsxs(p, {
      gap: 10,
      align: "center",
      wrap: true,
      children: [e.jsx(O.Search, {
        size: "large",
        allowClear: true,
        defaultValue: l,
        placeholder: "Filter tags",
        onSearch: a => f({
          search: a
        }),
        onChange: a => {
          if (!a.target.value) {
            f({
              search: ""
            });
          }
        },
        style: {
          flex: "1 1 260px",
          minWidth: 200
        }
      }), e.jsx(U, {
        size: "large",
        value: m,
        onChange: a => f({
          sort: a
        }),
        options: [{
          value: "popular",
          label: "Popular"
        }, {
          value: "name",
          label: "A–Z"
        }]
      })]
    }), r ? e.jsx(w, {
      error: r,
      title: "Failed to load tags",
      onRetry: i
    }) : c ? e.jsx(F, {}) : g.length ? e.jsx("div", {
      className: T.cloud,
      children: g.map(a => e.jsx(V, {
        tag: a,
        tierCount: h
      }, a.name))
    }) : e.jsx(p, {
      align: "center",
      justify: "center",
      style: {
        padding: "48px 0"
      },
      children: e.jsx(P, {
        image: P.PRESENTED_IMAGE_SIMPLE,
        description: "No tags match your search"
      })
    })]
  });
};
export { X as TagListPage };