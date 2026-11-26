import { r as n, j as e, k as D, q as G } from "./vendor-react-DIn3f8FS.js";
import { E as U } from "./ErrorState-mSasR3MR.js";
import { B as k, f as E, r as X, _ as x, A as Y, q as J, C as _, c as w, s as $, $ as W, L as K } from "./index-CB_ymHI8.js";
import { G as F, F as p, T as y, W as Q, ad as V, ab as Z, p as ee, k as z, l as H, C as te, ac as se, B as ae, t as re, N as C, X as oe } from "./vendor-antd-fitava7F.js";
import { R as ne } from "./ThunderboltOutlined-BEWbzX0e.js";
import { R as ie } from "./TranslationOutlined-9t9-GuPI.js";
import { R as le } from "./FileZipOutlined-BGH4L32f.js";
import { F as ce } from "./no-image-B_kHeTBO.js";
import { F as de } from "./Favicon-B3Rm-62-.js";
import { g as he } from "./gradients-DUCDGjmk.js";
import { j } from "./vendor-redux-C7l8XcTz.js";
const M = ({
  value: t,
  duration: a = 900
}) => {
  const [r] = n.useState(() => {
    var s;
    return ((s = window.matchMedia) == null ? undefined : s.call(window, "(prefers-reduced-motion: reduce)").matches) ?? false;
  });
  const [o, c] = n.useState(0);
  n.useEffect(() => {
    if (r || t <= 0) {
      return;
    }
    let s = 0;
    let i = 0;
    const h = d => {
      i ||= d;
      const g = Math.min(1, (d - i) / a);
      const u = 1 - Math.pow(1 - g, 3);
      c(Math.round(t * u));
      if (g < 1) {
        s = requestAnimationFrame(h);
      }
    };
    s = requestAnimationFrame(h);
    return () => cancelAnimationFrame(s);
  }, [r, t, a]);
  return e.jsx(e.Fragment, {
    children: (r ? t : o).toLocaleString()
  });
};
const ge = "_page_an1sx_1";
const ue = "_hero_an1sx_7";
const xe = "_heroContent_an1sx_41";
const pe = "_heroTitle_an1sx_46";
const me = "_heroPill_an1sx_52";
const fe = "_heroStats_an1sx_64";
const Se = "_heroStat_an1sx_64";
const ye = "_heroStatValue_an1sx_85";
const je = "_heroStatLabel_an1sx_92";
const ve = "_tile_an1sx_102";
const _e = "_tileIcon_an1sx_119";
const be = "_tileValue_an1sx_131";
const Re = "_tileLabel_an1sx_137";
const Ne = "_novelCard_an1sx_142";
const l = {
  page: ge,
  hero: ue,
  heroContent: xe,
  heroTitle: pe,
  heroPill: me,
  heroStats: fe,
  heroStat: Se,
  heroStatValue: ye,
  heroStatLabel: je,
  tile: ve,
  tileIcon: _e,
  tileValue: be,
  tileLabel: Re,
  novelCard: Ne
};
const N = ({
  value: t,
  label: a,
  icon: r
}) => e.jsxs("div", {
  className: l.heroStat,
  children: [e.jsx("div", {
    className: l.heroStatValue,
    children: e.jsx(M, {
      value: t
    })
  }), e.jsxs("div", {
    className: l.heroStatLabel,
    children: [r, a]
  })]
});
const Te = ({
  stats: t,
  loading: a,
  novelsInProgress: r
}) => {
  const {
    xs: o
  } = F.useBreakpoint();
  const c = (t == null ? undefined : t.visits) ?? {};
  const s = d => c[d] ?? 0;
  const i = s(x.CHAPTER) + s(x.CHAPTER_TRANSLATION);
  const h = s(x.NOVEL) + s(x.NOVEL_TRANSLATION);
  return e.jsx("div", {
    className: l.hero,
    children: e.jsxs(p, {
      className: l.heroContent,
      vertical: true,
      gap: 20,
      children: [e.jsxs(p, {
        vertical: true,
        gap: 10,
        children: [e.jsx(y.Title, {
          level: 2,
          className: l.heroTitle,
          children: "Your Reading Journey"
        }), e.jsxs(p, {
          gap: 8,
          wrap: true,
          children: [e.jsxs("span", {
            className: l.heroPill,
            children: [e.jsx(k, {}), r.toLocaleString(), " in progress"]
          }), e.jsxs("span", {
            className: l.heroPill,
            children: [e.jsx(Q, {}), t != null && t.last_activity ? `Active ${E(t.last_activity)}` : "No activity yet"]
          })]
        })]
      }), a ? e.jsx(V.Node, {
        active: true,
        style: {
          width: "100%",
          height: 96
        }
      }) : e.jsxs("div", {
        className: l.heroStats,
        style: o ? {
          gridTemplateColumns: "1fr"
        } : undefined,
        children: [e.jsx(N, {
          value: i,
          label: "Chapters read",
          icon: e.jsx(Z, {})
        }), e.jsx(N, {
          value: h,
          label: "Novels opened",
          icon: e.jsx(X, {})
        }), e.jsx(N, {
          value: (t == null ? undefined : t.activity_count) ?? 0,
          label: "Total activity",
          icon: e.jsx(ne, {})
        })]
      })]
    })
  });
};
const Ie = ({
  stats: t,
  loading: a
}) => {
  const r = (t == null ? undefined : t.visits) ?? {};
  const o = s => r[s] ?? 0;
  const c = [{
    label: "Translations",
    value: o(x.NOVEL_TRANSLATION) + o(x.VOLUME_TRANSLATION) + o(x.CHAPTER_TRANSLATION),
    icon: e.jsx(ie, {}),
    gradient: "linear-gradient(135deg, #7c4dff, #4d7cff)"
  }, {
    label: "Artifacts",
    value: o(x.ARTIFACT),
    icon: e.jsx(le, {}),
    gradient: "linear-gradient(135deg, #ff7a45, #ff4d94)"
  }, {
    label: "Library Visits",
    value: o(x.LIBRARY),
    icon: e.jsx(ee, {}),
    gradient: "linear-gradient(135deg, #13c2c2, #36cfc9)"
  }];
  return e.jsx(z, {
    gutter: [16, 16],
    children: c.map(s => e.jsx(H, {
      xs: 24,
      sm: 8,
      children: a ? e.jsx(V.Node, {
        active: true,
        style: {
          width: "100%",
          height: 78
        }
      }) : e.jsxs("div", {
        className: l.tile,
        children: [e.jsx("span", {
          className: l.tileIcon,
          style: {
            background: s.gradient
          },
          children: s.icon
        }), e.jsxs("div", {
          children: [e.jsx("div", {
            className: l.tileValue,
            children: e.jsx(M, {
              value: s.value
            })
          }), e.jsx(y.Text, {
            className: l.tileLabel,
            children: s.label
          })]
        })]
      })
    }, s.label))
  });
};
const Le = ({
  entry: t
}) => {
  const {
    novel: a,
    last_chapter_id: r,
    last_read_at: o,
    read_count: c
  } = t;
  const s = D();
  const i = j(Y.select.authToken);
  const h = d => {
    d.stopPropagation();
    if (r) {
      s(`/read/${r}`);
    }
  };
  return e.jsxs(te, {
    hoverable: true,
    className: l.novelCard,
    style: {
      height: "100%",
      overflow: "hidden",
      position: "relative",
      userSelect: "none",
      background: he(a.id)
    },
    onClick: () => s(`/novel/${a.slug || a.id}`),
    styles: {
      body: {
        padding: 0,
        aspectRatio: 0.7
      }
    },
    children: [e.jsx(se, {
      alt: "cover",
      preview: false,
      src: `${J}/static/${a.cover_file}?token=${i}`,
      fallback: ce,
      fetchPriority: "low",
      style: {
        objectFit: "cover",
        height: "100%",
        width: "100%"
      },
      styles: {
        root: {
          aspectRatio: 3 / 4,
          minHeight: "100%",
          maxHeight: "50dvh"
        }
      }
    }), e.jsx(de, {
      size: "small",
      url: a.url,
      style: {
        position: "absolute",
        top: 3,
        left: 5,
        backdropFilter: "blur(10px)"
      }
    }), e.jsxs("div", {
      style: {
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        padding: "18px 5px 6px",
        background: "linear-gradient(180deg, transparent, rgba(0,0,0,0.85) 45%)"
      },
      children: [a.title && a.title !== "..." && e.jsx(y.Paragraph, {
        strong: true,
        ellipsis: {
          rows: 2
        },
        style: {
          margin: "0 0 4px",
          textAlign: "center",
          fontSize: 12,
          color: "#fff"
        },
        children: a.title
      }), e.jsxs(y.Paragraph, {
        ellipsis: {
          rows: 1
        },
        style: {
          margin: "0 0 6px",
          textAlign: "center",
          fontSize: 10,
          color: "rgba(255,255,255,0.75)"
        },
        children: [c, " read · ", E(o)]
      }), e.jsx(p, {
        justify: "center",
        children: e.jsx(ae, {
          size: "small",
          type: "primary",
          icon: e.jsx(k, {}),
          disabled: !r,
          onClick: h,
          children: "Continue"
        })
      })]
    })]
  });
};
function Pe() {
  const t = F.useBreakpoint();
  const [a, r] = G();
  const [o, c] = n.useState(0);
  const [s, i] = n.useState(true);
  const [h, d] = n.useState();
  const [g, u] = n.useState(0);
  const [f, O] = n.useState([]);
  const b = n.useMemo(() => parseInt(a.get("page") || "1", 10), [a]);
  const T = j(_.select.novelListPageSizeXl);
  const I = j(_.select.novelListPageSizeLg);
  const L = j(_.select.novelListPageSizeSm);
  const P = j(_.select.listFetchDelayMs);
  const v = n.useMemo(() => t.xl ? T : t.lg ? I : L, [t.xl, t.lg, T, I, L]);
  n.useEffect(() => {
    const R = setTimeout(async () => {
      d(undefined);
      try {
        const m = (b - 1) * v;
        const {
          data: A
        } = await w.get("/api/read-history", {
          params: {
            offset: m,
            limit: v
          }
        });
        u(A.total);
        O(A.items);
      } catch (m) {
        d($(m));
      } finally {
        i(false);
      }
    }, P);
    return () => clearTimeout(R);
  }, [b, v, o, P]);
  const B = n.useCallback(() => {
    i(true);
    c(S => S + 1);
  }, []);
  const q = n.useCallback(S => {
    r(R => {
      const m = new URLSearchParams(R);
      if (S.page && S.page > 1) {
        m.set("page", String(S.page));
      } else {
        m.delete("page");
      }
      return m;
    }, {
      replace: true
    });
  }, [r]);
  return {
    currentPage: b,
    perPage: v,
    total: g,
    items: f,
    loading: s,
    error: h,
    refresh: B,
    updateParams: q
  };
}
function Ae() {
  const [t, a] = n.useState(0);
  const [r, o] = n.useState(true);
  const [c, s] = n.useState();
  const [i, h] = n.useState();
  n.useEffect(() => {
    (async () => {
      s(undefined);
      try {
        const {
          data: u
        } = await w.get("/api/auth/me/stats");
        h(u);
      } catch (u) {
        s($(u));
      } finally {
        o(false);
      }
    })();
  }, [t]);
  const d = n.useCallback(() => {
    o(true);
    a(g => g + 1);
  }, []);
  return {
    loading: r,
    error: c,
    stats: i,
    refresh: d
  };
}
const Be = () => {
  const {
    token: t
  } = re.useToken();
  const {
    currentPage: a,
    perPage: r,
    error: o,
    loading: c,
    total: s,
    items: i,
    refresh: h,
    updateParams: d
  } = Pe();
  const g = Ae();
  const u = {
    "--hero-bg": `linear-gradient(135deg, ${t.colorPrimary}, ${t.colorInfo})`,
    "--hero-shadow": `0 22px 50px -22px ${t.colorInfo}`,
    "--tile-shadow": t.boxShadowSecondary,
    "--surface": t.colorBgContainer,
    "--surface-border": t.colorBorderSecondary,
    "--text-secondary": t.colorTextSecondary
  };
  return e.jsxs("div", {
    className: l.page,
    style: u,
    children: [e.jsx(Te, {
      stats: g.stats,
      loading: g.loading,
      novelsInProgress: s
    }), e.jsx(Ie, {
      stats: g.stats,
      loading: g.loading
    }), e.jsxs(p, {
      vertical: true,
      gap: 16,
      children: [e.jsxs(p, {
        align: "center",
        gap: 10,
        children: [e.jsx(p, {
          align: "center",
          justify: "center",
          style: {
            width: 40,
            height: 40,
            borderRadius: 12,
            flexShrink: 0,
            color: t.colorPrimary,
            background: t.colorPrimaryBg
          },
          children: e.jsx(W, {
            style: {
              fontSize: 20
            }
          })
        }), e.jsxs(p, {
          vertical: true,
          flex: 1,
          children: [e.jsx(y.Title, {
            level: 3,
            style: {
              margin: 0
            },
            children: "Continue Reading"
          }), e.jsx(y.Text, {
            type: "secondary",
            children: c ? "Loading…" : `${s.toLocaleString()} novels`
          })]
        })]
      }), o ? e.jsx(U, {
        error: o,
        title: "Failed to load reading history",
        onRetry: h
      }) : c ? e.jsx(K, {}) : i.length ? e.jsx(z, {
        gutter: [16, 16],
        children: i.map(f => e.jsx(H, {
          xs: 12,
          sm: 8,
          lg: 6,
          xl: 4,
          children: e.jsx(Le, {
            entry: f
          })
        }, f.novel.id))
      }) : e.jsx(p, {
        align: "center",
        justify: "center",
        style: {
          padding: "48px 0"
        },
        children: e.jsx(C, {
          image: C.PRESENTED_IMAGE_SIMPLE,
          description: "You haven't read any chapters yet"
        })
      }), e.jsx(oe, {
        current: a,
        total: s,
        pageSize: r,
        showSizeChanger: false,
        onChange: f => d({
          page: f
        }),
        style: {
          textAlign: "center",
          marginTop: 8
        },
        hideOnSinglePage: true
      })]
    })]
  });
};
export { Be as ReadingHistoryPage };