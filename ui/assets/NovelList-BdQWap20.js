import { q as oe, r as o, j as e, L as re } from "./vendor-react-DIn3f8FS.js";
import { A as ne } from "./AddToLibraryButton-CqcOorOH.js";
import { E as ie } from "./ErrorState-mSasR3MR.js";
import { N as _, C as M, c as O, s as ce, y as Q, G as ge, B as de, L as he } from "./index-CB_ymHI8.js";
import { j as P } from "./vendor-redux-C7l8XcTz.js";
import { G as Y, T as S, i as J, B as E, t as B, S as ue, H as z, U as W, s as me, F as w, g as pe, a1 as fe, r as xe, k as ve, l as be, N as Z, X as ye } from "./vendor-antd-fitava7F.js";
import { F as je } from "./Favicon-B3Rm-62-.js";
import { s as Se } from "./startCase-5hfDTI-U.js";
import { R as Ce, a as Te } from "./SortAscendingOutlined-Bj5f0OFc.js";
import { N as Ne } from "./NovelListItemCard-F8hiqbNi.js";
import { R as ke } from "./TagsOutlined-guWBxegZ.js";
import "./ArrowLeftOutlined-D1MqTaEN.js";
import "./toString-CyGcNvj-.js";
import "./isSymbol-C7jn4vLP.js";
import "./no-image-B_kHeTBO.js";
import "./gradients-DUCDGjmk.js";
const Le = [{
  value: _.popular,
  label: "Most popular"
}, {
  value: _.updated,
  label: "Recently updated"
}, {
  value: _.created,
  label: "Recently added"
}, {
  value: _.chapters,
  label: "Most chapters"
}, {
  value: _.title_asc,
  label: "Title (A-Z)"
}, {
  value: _.title_desc,
  label: "Title (Z-A)"
}];
const q = _.updated;
const _e = [{
  value: 0,
  label: "Any length"
}, {
  value: 100,
  label: "100+ chapters"
}, {
  value: 500,
  label: "500+ chapters"
}, {
  value: 1000,
  label: "1000+ chapters"
}];
const we = [{
  value: "all",
  label: "All"
}, {
  value: "novel",
  label: "Novels"
}, {
  value: "manga",
  label: "Comics"
}];
function Fe(t) {
  if (t === "novel") {
    return false;
  } else if (t === "manga") {
    return true;
  } else {
    return undefined;
  }
}
function Ae(t) {
  if (t === true) {
    return "manga";
  } else if (t === false) {
    return "novel";
  } else {
    return "all";
  }
}
const ee = [{
  key: "mtl",
  label: "Machine translated",
  hint: "Content translated by machine"
}];
function Ee() {
  const t = Y.useBreakpoint();
  const [a, u] = oe();
  const [f, m] = o.useState(0);
  const [x, g] = o.useState(true);
  const [h, n] = o.useState();
  const [v, p] = o.useState(0);
  const [c, r] = o.useState([]);
  const C = o.useMemo(() => a.get("search") || "", [a]);
  const N = o.useMemo(() => a.get("domain") || "", [a]);
  const A = o.useMemo(() => a.get("sort") || q, [a]);
  const k = o.useMemo(() => a.get("language") || "", [a]);
  const T = o.useMemo(() => (a.get("tags") || "").split(",").filter(Boolean), [a]);
  const s = o.useMemo(() => parseInt(a.get("chapters") || "0", 10) || 0, [a]);
  const d = o.useMemo(() => {
    const l = a.get("manga");
    if (l === "1") {
      return true;
    } else if (l === "0") {
      return false;
    } else {
      return undefined;
    }
  }, [a]);
  const L = o.useMemo(() => a.get("mtl") === "1", [a]);
  const I = o.useMemo(() => parseInt(a.get("page") || "1", 10), [a]);
  const $ = P(M.select.novelListPageSizeXl);
  const G = P(M.select.novelListPageSizeLg);
  const U = P(M.select.novelListPageSizeSm);
  const D = P(M.select.listFetchDelayMs);
  const R = o.useMemo(() => t.xl ? $ : t.lg ? G : U, [t.xl, t.lg, $, G, U]);
  const V = o.useMemo(() => {
    let l = 0;
    if (N) {
      l++;
    }
    if (k) {
      l++;
    }
    if (T.length) {
      l += T.length;
    }
    if (s > 0) {
      l++;
    }
    if (d !== undefined) {
      l++;
    }
    if (L) {
      l++;
    }
    return l;
  }, [N, k, T, s, d, L]);
  const le = V > 0 || !!C;
  o.useEffect(() => {
    const F = setTimeout(async () => {
      n(undefined);
      try {
        const b = (I - 1) * R;
        const {
          data: y
        } = await O.get("/api/novels", {
          params: {
            search: C,
            offset: b,
            limit: R,
            domain: N,
            sort: A,
            language: k || undefined,
            tags: T.length ? T : undefined,
            min_chapters: s || undefined,
            manga: d,
            mtl: L || undefined
          },
          paramsSerializer: {
            indexes: null
          }
        });
        p(y.total);
        r(y.items);
      } catch (b) {
        n(ce(b));
      } finally {
        g(false);
      }
    }, D);
    return () => clearTimeout(F);
  }, [C, N, A, k, T, s, d, L, I, R, f, D]);
  const se = o.useCallback(() => {
    g(true);
    m(l => l + 1);
  }, []);
  const ae = o.useCallback(l => {
    u(F => {
      var X;
      const b = new URLSearchParams(F);
      const y = (j, H) => {
        if (H) {
          b.set(j, H);
        } else {
          b.delete(j);
        }
      };
      if (Object.keys(l).some(j => j !== "page") || l.page === 1) {
        b.delete("page");
      }
      if (l.page && l.page > 1) {
        b.set("page", String(l.page));
      }
      if ("search" in l) {
        y("search", l.search);
      }
      if ("domain" in l) {
        y("domain", l.domain);
      }
      if ("sort" in l) {
        y("sort", l.sort && l.sort !== q ? l.sort : undefined);
      }
      if ("language" in l) {
        y("language", l.language);
      }
      if ("tags" in l) {
        y("tags", (X = l.tags) != null && X.length ? l.tags.join(",") : undefined);
      }
      if ("minChapters" in l) {
        y("chapters", l.minChapters ? String(l.minChapters) : undefined);
      }
      if ("manga" in l) {
        const j = l.manga;
        y("manga", j === true ? "1" : j === false ? "0" : undefined);
      }
      for (const j of ["mtl"]) {
        if (j in l) {
          y(j, l[j] ? "1" : undefined);
        }
      }
      return b;
    }, {
      replace: true
    });
  }, [u]);
  const te = o.useCallback(() => {
    u(l => {
      const F = new URLSearchParams(l);
      for (const b of ["search", "domain", "language", "tags", "chapters", "manga", "mtl", "page"]) {
        F.delete(b);
      }
      return F;
    });
  }, [u]);
  return {
    search: C,
    domain: N,
    sort: A,
    language: k,
    tags: T,
    minChapters: s,
    manga: d,
    mtl: L,
    perPage: R,
    currentPage: I,
    novels: c,
    total: v,
    loading: x,
    error: h,
    activeFilterCount: V,
    hasActiveFilters: le,
    refresh: se,
    updateParams: ae,
    clearFilters: te
  };
}
const Re = "_toolbar_1x1wb_1";
const Me = "_panel_1x1wb_10";
const Pe = "_grid_1x1wb_19";
const ze = "_field_1x1wb_25";
const Ie = "_fieldLabel_1x1wb_32";
const Oe = "_toggles_1x1wb_40";
const Be = "_toggle_1x1wb_40";
const $e = "_chips_1x1wb_53";
const i = {
  toolbar: Re,
  panel: Me,
  grid: Pe,
  field: ze,
  fieldLabel: Ie,
  toggles: Oe,
  toggle: Be,
  chips: $e
};
const Ge = ({
  search: t,
  domain: a,
  language: u,
  tags: f,
  minChapters: m,
  manga: x,
  mtl: g,
  hasActiveFilters: h,
  updateParams: n,
  clearFilters: v
}) => {
  if (!h) {
    return null;
  }
  const p = {
    manga: x === true,
    mtl: g
  };
  const c = [];
  if (t) {
    c.push({
      key: "search",
      label: `“${t}”`,
      onClose: () => n({
        search: ""
      })
    });
  }
  if (a) {
    c.push({
      key: "domain",
      label: a,
      color: "geekblue",
      onClose: () => n({
        domain: ""
      })
    });
  }
  if (u) {
    c.push({
      key: "language",
      label: Q[u] ?? u,
      color: "purple",
      onClose: () => n({
        language: ""
      })
    });
  }
  f.forEach(r => {
    c.push({
      key: `tag:${r}`,
      label: r,
      color: "cyan",
      onClose: () => n({
        tags: f.filter(C => C !== r)
      })
    });
  });
  if (m > 0) {
    c.push({
      key: "chapters",
      label: `${m}+ chapters`,
      color: "green",
      onClose: () => n({
        minChapters: 0
      })
    });
  }
  if (x !== undefined) {
    c.push({
      key: "format",
      label: x ? "Comics only" : "Novels only",
      color: "volcano",
      onClose: () => n({
        manga: undefined
      })
    });
  }
  ee.forEach(r => {
    if (p[r.key]) {
      c.push({
        key: r.key,
        label: r.label,
        color: "volcano",
        onClose: () => n({
          [r.key]: false
        })
      });
    }
  });
  return e.jsxs("div", {
    className: i.chips,
    children: [e.jsx(S.Text, {
      type: "secondary",
      style: {
        fontSize: 12
      },
      children: "Active:"
    }), c.map(r => e.jsx(J, {
      closable: true,
      color: r.color,
      onClose: r.onClose,
      style: {
        margin: 0,
        borderRadius: 999,
        paddingInline: 10
      },
      children: r.label
    }, r.key)), e.jsx(E, {
      type: "link",
      size: "small",
      onClick: v,
      children: "Clear all"
    })]
  });
};
const Ue = Object.values(ge).map(t => ({
  value: t,
  label: Q[t] ?? t
})).sort((t, a) => t.label.localeCompare(a.label));
const K = ({
  domain: t,
  language: a,
  tags: u,
  minChapters: f,
  manga: m,
  mtl: x,
  updateParams: g
}) => {
  const {
    token: h
  } = B.useToken();
  const [n, v] = o.useState({});
  const [p, c] = o.useState({});
  const [r, C] = o.useState(false);
  const N = {
    "--bar-border": h.colorBorderSecondary,
    "--label-color": h.colorTextTertiary
  };
  o.useEffect(() => {
    (async () => {
      try {
        C(true);
        const [d, L] = await Promise.all([O.get("/api/novel/domains"), O.get("/api/novel/tags")]);
        v(d.data);
        c(L.data);
      } catch {
        me.error("Failed to load filter options");
      } finally {
        C(false);
      }
    })();
  }, []);
  const A = o.useMemo(() => Object.entries(n).sort((s, d) => d[1] - s[1] || s[0].localeCompare(d[0])).map(([s, d]) => ({
    value: s,
    label: e.jsxs(ue, {
      size: "small",
      children: [e.jsx(je, {
        url: `https://${s}`
      }), s, e.jsxs(S.Text, {
        type: "secondary",
        style: {
          fontSize: 11
        },
        children: ["(", d, ")"]
      })]
    })
  })), [n]);
  const k = o.useMemo(() => Object.entries(p).map(([s, d]) => ({
    value: s,
    label: `${Se(s)} (${d})`
  })), [p]);
  const T = {
    manga: m,
    mtl: x
  };
  return e.jsxs("div", {
    className: i.grid,
    style: N,
    children: [e.jsxs("div", {
      className: i.field,
      children: [e.jsx(S.Text, {
        className: i.fieldLabel,
        children: "Source"
      }), e.jsx(z, {
        allowClear: true,
        showSearch: true,
        virtual: false,
        loading: r,
        options: A,
        value: t || null,
        placeholder: "Any source",
        onChange: s => g({
          domain: s || ""
        }),
        labelRender: ({
          value: s
        }) => s,
        optionFilterProp: "value"
      })]
    }), e.jsxs("div", {
      className: i.field,
      children: [e.jsx(S.Text, {
        className: i.fieldLabel,
        children: "Language"
      }), e.jsx(z, {
        allowClear: true,
        virtual: false,
        options: Ue,
        value: a || null,
        placeholder: "Any language",
        onChange: s => g({
          language: s || ""
        }),
        showSearch: {
          optionFilterProp: "label"
        }
      })]
    }), e.jsxs("div", {
      className: i.field,
      children: [e.jsx(S.Text, {
        className: i.fieldLabel,
        children: "Tags & genres"
      }), e.jsx(z, {
        mode: "multiple",
        allowClear: true,
        virtual: false,
        maxTagCount: "responsive",
        options: k,
        value: u,
        placeholder: "Any genre",
        onChange: s => g({
          tags: s
        }),
        showSearch: {
          optionFilterProp: "value"
        }
      })]
    }), e.jsxs("div", {
      className: i.field,
      children: [e.jsx(S.Text, {
        className: i.fieldLabel,
        children: "Format"
      }), e.jsx(W, {
        block: true,
        value: Ae(m),
        onChange: s => g({
          manga: Fe(String(s))
        }),
        options: we
      })]
    }), e.jsxs("div", {
      className: i.field,
      children: [e.jsx(S.Text, {
        className: i.fieldLabel,
        children: "Chapter length"
      }), e.jsx(W, {
        block: true,
        value: f,
        onChange: s => g({
          minChapters: Number(s)
        }),
        options: _e.map(s => ({
          value: s.value,
          label: s.value === 0 ? "Any" : `${s.value}+`
        }))
      })]
    }), e.jsxs("div", {
      className: i.field,
      children: [e.jsx(S.Text, {
        className: i.fieldLabel,
        children: "Content type"
      }), e.jsx("div", {
        className: i.toggles,
        children: ee.map(s => e.jsx(J.CheckableTag, {
          className: i.toggle,
          checked: !!T[s.key],
          onChange: d => g({
            [s.key]: d
          }),
          children: s.label
        }, s.key))
      })]
    })]
  });
};
const De = t => {
  const {
    search: a,
    sort: u,
    activeFilterCount: f,
    updateParams: m,
    clearFilters: x
  } = t;
  const g = Y.useBreakpoint();
  const {
    token: h
  } = B.useToken();
  const [n, v] = o.useState(false);
  const p = {
    "--bar-bg": h.colorFillQuaternary,
    "--bar-border": h.colorBorderSecondary,
    "--panel-bg": h.colorBgContainer,
    "--label-color": h.colorTextTertiary
  };
  const c = !!g.lg;
  return e.jsxs("div", {
    style: p,
    children: [e.jsxs("div", {
      className: i.toolbar,
      children: [e.jsxs(w, {
        gap: 10,
        align: "center",
        wrap: true,
        children: [e.jsx(pe.Search, {
          size: "large",
          allowClear: true,
          defaultValue: a,
          placeholder: "Search by title, author or synopsis",
          onSearch: r => m({
            search: r
          }),
          onClear: () => m({
            search: ""
          }),
          style: {
            flex: "2 1 260px",
            minWidth: 200
          }
        }), e.jsx(z, {
          size: "large",
          value: u,
          options: Le,
          onChange: r => m({
            sort: r
          }),
          prefix: e.jsx(Ce, {}),
          style: {
            flex: "1 1 170px",
            minWidth: 160
          }
        }), e.jsx(fe, {
          count: f,
          size: "small",
          color: h.colorPrimary,
          children: e.jsx(E, {
            size: "large",
            type: n || f ? "primary" : "default",
            ghost: n || !!f,
            icon: e.jsx(Te, {}),
            onClick: () => v(r => !r),
            children: "Filters"
          })
        })]
      }), c && n && e.jsx("div", {
        className: i.panel,
        children: e.jsx(K, {
          ...t
        })
      })]
    }), !c && e.jsx(xe, {
      title: "Filters",
      placement: "bottom",
      open: n,
      onClose: () => v(false),
      styles: {
        body: {
          paddingTop: 12
        }
      },
      footer: e.jsxs(w, {
        justify: "space-between",
        align: "center",
        children: [e.jsx(E, {
          type: "text",
          onClick: x,
          children: "Clear all"
        }), e.jsx(E, {
          type: "primary",
          onClick: () => v(false),
          children: "Show results"
        })]
      }),
      children: e.jsx(K, {
        ...t
      })
    })]
  });
};
const nl = () => {
  const {
    token: t
  } = B.useToken();
  const a = Ee();
  const {
    currentPage: u,
    perPage: f,
    error: m,
    loading: x,
    total: g,
    novels: h,
    refresh: n,
    updateParams: v
  } = a;
  return e.jsxs(w, {
    vertical: true,
    gap: 16,
    children: [e.jsxs(w, {
      align: "center",
      gap: 10,
      children: [e.jsx(w, {
        align: "center",
        justify: "center",
        style: {
          width: 48,
          height: 48,
          borderRadius: 14,
          flexShrink: 0,
          background: `linear-gradient(135deg, ${t.colorPrimary}, ${t.colorInfo})`,
          boxShadow: `0 8px 24px -10px ${t.colorInfo}`
        },
        children: e.jsx(de, {
          style: {
            fontSize: 24,
            color: "#fff"
          }
        })
      }), e.jsxs(w, {
        vertical: true,
        flex: 1,
        children: [e.jsx(S.Title, {
          level: 2,
          style: {
            margin: 0
          },
          children: "Browse Novels"
        }), e.jsx(S.Text, {
          type: "secondary",
          children: x ? "Loading…" : `${g.toLocaleString()} items`
        })]
      }), e.jsx(re, {
        to: "/tags",
        children: e.jsx(E, {
          icon: e.jsx(ke, {}),
          children: "Tags"
        })
      })]
    }), e.jsx(De, {
      ...a
    }), e.jsx(Ge, {
      ...a
    }), m ? e.jsx(ie, {
      error: m,
      title: "Failed to load novel list",
      onRetry: n
    }) : x ? e.jsx(he, {}) : h.length ? e.jsx(ve, {
      gutter: [16, 16],
      children: h.map(p => e.jsx(be, {
        xs: 8,
        lg: 6,
        xl: 4,
        children: e.jsxs("div", {
          style: {
            position: "relative"
          },
          children: [e.jsx("div", {
            style: {
              position: "absolute",
              right: 4,
              top: 4,
              zIndex: 2
            },
            onClick: c => c.stopPropagation(),
            children: e.jsx(ne, {
              novelId: p.id,
              buttonText: "Add",
              buttonType: "primary",
              size: "small"
            })
          }), e.jsx(Ne, {
            novel: p
          })]
        })
      }, p.id))
    }) : e.jsx(w, {
      align: "center",
      justify: "center",
      style: {
        padding: "48px 0"
      },
      children: e.jsx(Z, {
        image: Z.PRESENTED_IMAGE_SIMPLE,
        description: "No novels match your filters"
      })
    }), e.jsx(ye, {
      current: u,
      total: g,
      pageSize: f,
      showSizeChanger: false,
      onChange: p => v({
        page: p
      }),
      style: {
        textAlign: "center",
        marginTop: 16
      },
      hideOnSinglePage: true
    })]
  });
};
export { nl as NovelListPage };