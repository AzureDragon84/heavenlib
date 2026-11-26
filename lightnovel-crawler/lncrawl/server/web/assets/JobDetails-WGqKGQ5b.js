import { r as n, k as z, j as t, p as G, L as Q } from "./vendor-react-DIn3f8FS.js";
import { A as W } from "./ArtifactListCard-BW5H4fK1.js";
import { J as X } from "./index-d8gpD6xd.js";
import { E as Z } from "./ErrorState-mSasR3MR.js";
import { j as b, R as K, c as R, s as M, A as Y, C as ee, g as k, E as te, L as ae, J as h, k as re } from "./index-CB_ymHI8.js";
import { L as ne } from "./index.min-BSvN3vQm.js";
import { j as P } from "./vendor-redux-C7l8XcTz.js";
import { s as i } from "./NovelDetails.module-D24Xq6GB.js";
import { I as V, C as ie, d as oe, m as le, B as j, t as B, s as ce, F as S, T as N, Z as de, X as ue, _ as me, G as pe, S as fe, O as he, D as xe } from "./vendor-antd-fitava7F.js";
import { R as ge, V as ve } from "./VolumeDetailsCard-DBJ33zeS.js";
import { R as _e } from "./TranslationOutlined-9t9-GuPI.js";
import { R as Se } from "./LinkOutlined-Bo0qa76p.js";
import { N as ye } from "./NovelDetailsCard-D-L0yPDi.js";
import { N as Ne } from "./NovelCarousel-s4oyVCs0.js";
import { J as Re } from "./JobDetailsCard-C3iqyzf6.js";
import { S as Le } from "./SectionCard-CsYoAfVs.js";
import { F as Ie } from "./Favicon-B3Rm-62-.js";
import { U as Te } from "./UserDetailsCard-DsPYY8Ti.js";
import "./RocketOutlined-kUHEsqGQ.js";
import "./AlignLeftOutlined-CKEfr505.js";
import "./CodeOutlined-BOufuWr8.js";
import "./FileZipOutlined-BGH4L32f.js";
import "./debounce-cirle_-O.js";
import "./isObject-C3e4t58V.js";
import "./isSymbol-C7jn4vLP.js";
import "./ClearOutlined-Y7CsA2bH.js";
import "./SyncOutlined-C8Q0k48W.js";
import "./StopOutlined-CVcNbZS6.js";
import "./PauseCircleOutlined-Cp2Yb0xx.js";
import "./useJobEta-BnxX33Qi.js";
import "./AppstoreOutlined-C98gMLkc.js";
import "./PictureOutlined-I2z6JQ_m.js";
import "./PlayCircleOutlined-Crwfaeko.js";
import "./InfoCircleOutlined-DeubvcEM.js";
import "./no-image-B_kHeTBO.js";
import "./gradients-DUCDGjmk.js";
import "./NovelListItemCard-F8hiqbNi.js";
import "./ThunderboltOutlined-BEWbzX0e.js";
import "./PlayCircleFilled-Ll6v7iOl.js";
var je = {
  icon: {
    tag: "svg",
    attrs: {
      viewBox: "64 64 896 896",
      focusable: "false"
    },
    children: [{
      tag: "path",
      attrs: {
        d: "M696 480H328c-4.4 0-8 3.6-8 8v48c0 4.4 3.6 8 8 8h368c4.4 0 8-3.6 8-8v-48c0-4.4-3.6-8-8-8z"
      }
    }, {
      tag: "path",
      attrs: {
        d: "M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372 372 166.6 372 372-166.6 372-372 372z"
      }
    }]
  },
  name: "minus-circle",
  theme: "outlined"
};
function I() {
  I = Object.assign ? Object.assign.bind() : function (a) {
    for (var s = 1; s < arguments.length; s++) {
      var r = arguments[s];
      for (var o in r) {
        if (Object.prototype.hasOwnProperty.call(r, o)) {
          a[o] = r[o];
        }
      }
    }
    return a;
  };
  return I.apply(this, arguments);
}
const Ae = (a, s) => n.createElement(V, I({}, a, {
  ref: s,
  icon: je
}));
const Ce = n.forwardRef(Ae);
var $e = {
  icon: {
    tag: "svg",
    attrs: {
      viewBox: "64 64 896 896",
      focusable: "false"
    },
    children: [{
      tag: "path",
      attrs: {
        d: "M666.7 505.5l-246-178A8 8 0 00408 334v46.9c0 10.2 4.9 19.9 13.2 25.9L566.6 512 421.2 617.2c-8.3 6-13.2 15.6-13.2 25.9V690c0 6.5 7.4 10.3 12.7 6.5l246-178c4.4-3.2 4.4-9.8 0-13z"
      }
    }, {
      tag: "path",
      attrs: {
        d: "M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm0 820c-205.4 0-372-166.6-372-372s166.6-372 372-372 372 166.6 372 372-166.6 372-372 372z"
      }
    }]
  },
  name: "right-circle",
  theme: "outlined"
};
function T() {
  T = Object.assign ? Object.assign.bind() : function (a) {
    for (var s = 1; s < arguments.length; s++) {
      var r = arguments[s];
      for (var o in r) {
        if (Object.prototype.hasOwnProperty.call(r, o)) {
          a[o] = r[o];
        }
      }
    }
    return a;
  };
  return T.apply(this, arguments);
}
const Ee = (a, s) => n.createElement(V, T({}, a, {
  ref: s,
  icon: $e
}));
const Oe = n.forwardRef(Ee);
const we = ({
  chapter: a,
  inner: s,
  language: r
}) => {
  const o = z();
  return t.jsx(ie, {
    type: s ? "inner" : undefined,
    title: s ? undefined : a.title,
    variant: s ? "borderless" : "outlined",
    styles: {
      body: {
        padding: 10,
        paddingTop: s ? 0 : 5
      },
      title: {
        fontSize: 22,
        whiteSpace: "wrap"
      }
    },
    extra: !s && a.is_available ? t.jsx(j, {
      shape: "round",
      icon: t.jsx(Oe, {}),
      onClick: () => o(`/read/${a.id}${r ? `/${r}` : ""}`),
      children: "Read"
    }) : undefined,
    children: t.jsxs("div", {
      className: i.wrap,
      children: [t.jsxs("div", {
        className: i.meta,
        children: [!s && t.jsxs(t.Fragment, {
          children: [t.jsxs("div", {
            className: i.stat,
            children: [t.jsx("span", {
              className: i.statIcon,
              children: t.jsx(ge, {})
            }), t.jsxs("span", {
              className: i.statText,
              children: [t.jsx("span", {
                className: i.statLabel,
                children: "Serial"
              }), t.jsx("span", {
                className: i.statValue,
                children: a.serial
              })]
            })]
          }), t.jsxs("div", {
            className: i.stat,
            children: [t.jsx("span", {
              className: `${i.statIcon} ${a.is_available ? "" : i.statIconMuted}`,
              children: a.is_available ? t.jsx(oe, {}) : t.jsx(Ce, {})
            }), t.jsxs("span", {
              className: i.statText,
              children: [t.jsx("span", {
                className: i.statLabel,
                children: "Availability"
              }), t.jsx("span", {
                className: i.statValue,
                children: a.is_available ? "Available" : r ? "Not translated" : "Not downloaded"
              })]
            })]
          })]
        }), r && t.jsxs("div", {
          className: i.stat,
          children: [t.jsx("span", {
            className: i.statIcon,
            children: t.jsx(_e, {})
          }), t.jsxs("span", {
            className: i.statText,
            children: [t.jsx("span", {
              className: i.statLabel,
              children: "Language"
            }), t.jsx("span", {
              className: i.statValue,
              children: r.toUpperCase()
            })]
          })]
        }), t.jsxs("div", {
          className: i.stat,
          children: [t.jsx("span", {
            className: i.statIcon,
            children: t.jsx(le, {})
          }), t.jsxs("span", {
            className: i.statText,
            children: [t.jsx("span", {
              className: i.statLabel,
              children: "Last Update"
            }), t.jsx("span", {
              className: i.statValue,
              children: b(a.updated_at)
            })]
          })]
        })]
      }), !r && t.jsxs("a", {
        className: i.source,
        href: a.url,
        target: "_blank",
        rel: "nofollow noreferrer noopener",
        children: [t.jsx("span", {
          className: i.sourceIcon,
          children: t.jsx(Se, {})
        }), t.jsx("span", {
          className: i.sourceLink,
          children: a.url
        })]
      })]
    })
  });
};
const ke = ({
  job: a
}) => {
  const s = a.extra.query;
  const r = a.extra.domain;
  const [o, l] = n.useState(true);
  const [m, d] = n.useState([]);
  n.useEffect(() => {
    if (!s) {
      return;
    }
    let p = false;
    queueMicrotask(async () => {
      l(true);
      try {
        const {
          data: x
        } = await R.get("/api/novels", {
          params: {
            search: s,
            domain: r,
            limit: 20
          }
        });
        if (!p) {
          d(x.items);
        }
      } catch {} finally {
        if (!p) {
          l(false);
        }
      }
    });
    return () => {
      p = true;
    };
  }, [s, r]);
  if (o || !m.length) {
    return null;
  } else {
    return t.jsx(Ne, {
      icon: t.jsx(K, {}),
      title: "Already Available",
      subtitle: `${m.length} matching ${m.length === 1 ? "novel is" : "novels are"} already on the platform`,
      novels: m
    });
  }
};
const Pe = "_item_1hudi_1";
const ze = {
  item: Pe
};
const Me = ({
  item: a
}) => {
  const s = z();
  const {
    token: r
  } = B.useToken();
  const [o, l] = n.useState(false);
  const [m, d] = ce.useMessage();
  const p = async () => {
    l(true);
    try {
      const {
        data: x
      } = await R.post("/api/job/create/fetch-novels", {
        urls: [a.url],
        full: true
      });
      s(`/job/${x.id}`);
    } catch (x) {
      m.error(M(x));
      l(false);
    }
  };
  const f = {
    "--row-bg": r.colorFillQuaternary,
    "--row-border": r.colorBorderSecondary
  };
  return t.jsxs("div", {
    className: ze.item,
    style: f,
    children: [d, t.jsxs(S, {
      align: "center",
      gap: 12,
      style: {
        width: "100%"
      },
      children: [t.jsxs("div", {
        style: {
          flex: 1,
          minWidth: 0
        },
        children: [t.jsxs(S, {
          align: "center",
          gap: 8,
          wrap: true,
          children: [t.jsx(Ie, {
            url: a.url
          }), t.jsx(N.Text, {
            strong: true,
            style: {
              fontSize: "0.975rem",
              fontFamily: "'IBM Plex Serif', Georgia, serif"
            },
            children: a.title
          })]
        }), t.jsx(N.Text, {
          style: {
            fontSize: "0.875rem",
            display: "block"
          },
          children: t.jsx("a", {
            href: a.url,
            target: "_blank",
            rel: "noopener noreferrer",
            children: decodeURI(a.url)
          })
        }), a.info && a.info.trim().length > 5 && t.jsx(N.Text, {
          type: "secondary",
          style: {
            fontSize: "0.825rem",
            display: "block"
          },
          children: a.info
        })]
      }), t.jsx(j, {
        ghost: true,
        type: "primary",
        icon: t.jsx(de, {}),
        loading: o,
        onClick: p,
        style: {
          flexShrink: 0
        },
        children: "Fetch"
      })]
    })]
  });
};
const Ve = ({
  job: a
}) => {
  const s = a.extra.search_results;
  const [r, o] = n.useState(1);
  const [l, m] = n.useState(10);
  if (s == null || !s.length) {
    return null;
  }
  const d = (r - 1) * l;
  const p = s.slice(d, d + l);
  return t.jsxs(Le, {
    icon: t.jsx(me, {}),
    title: "Search Results",
    subtitle: `${s.length} ${s.length === 1 ? "novel" : "novels"} found across sources`,
    children: [t.jsx(S, {
      vertical: true,
      children: p.map(f => t.jsx(Me, {
        item: f
      }, f.url))
    }), t.jsx(ue, {
      align: "end",
      current: r,
      pageSize: l,
      total: s.length,
      showSizeChanger: true,
      hideOnSinglePage: true,
      pageSizeOptions: [10, 25, 50, 100],
      onChange: (f, x) => {
        o(f);
        m(x);
      },
      style: {
        marginTop: 12
      }
    })]
  });
};
const Be = new Set([h.NOVEL_TRANSLATION, h.NOVEL_TRANSLATION_BATCH, h.FULL_NOVEL_TRANSLATION, h.FULL_NOVEL_TRANSLATION_BATCH, h.VOLUME_TRANSLATION, h.VOLUME_TRANSLATION_BATCH, h.CHAPTER_TRANSLATION, h.CHAPTER_TRANSLATION_BATCH]);
const y = new ne({
  max: 1000,
  ttl: 30000
});
async function _(a, s, r, o, l) {
  if (!s) {
    r(undefined);
    return;
  }
  const m = `/api/${a}/${s}`;
  const d = `${m}?${new URLSearchParams(l)}`;
  if (o || !y.has(d)) {
    try {
      const p = await R.get(m, {
        params: l
      });
      y.set(d, p.data);
    } catch {
      y.set(d, undefined);
    }
  }
  r(y.get(d));
}
const It = () => {
  var w;
  const {
    lg: a
  } = pe.useBreakpoint();
  const {
    token: s
  } = B.useToken();
  const {
    id: r
  } = G();
  const o = P(Y.select.isLocal);
  const l = P(ee.select.jobDetailsPollIntervalMs);
  const [m, d] = n.useState(0);
  const [p, f] = n.useState(true);
  const [x, A] = n.useState();
  const [e, U] = n.useState();
  const [C, F] = n.useState();
  const [g, J] = n.useState();
  const [$, D] = n.useState();
  const [E, H] = n.useState();
  const [O, q] = n.useState();
  const c = n.useMemo(() => Be.has((e == null ? undefined : e.type) ?? -1) ? e == null ? undefined : e.extra.language : undefined, [e]);
  n.useEffect(() => {
    if (r) {
      (async v => {
        A(undefined);
        try {
          const {
            data: L
          } = await R.get(`/api/job/${v}`);
          U(L);
        } catch (L) {
          A(M(L));
        } finally {
          f(false);
        }
      })(r);
    }
  }, [r, m]);
  n.useEffect(() => {
    if (!o) {
      _("user", e == null ? undefined : e.user_id, F);
    }
  }, [e == null ? undefined : e.user_id, o]);
  n.useEffect(() => {
    const u = (e == null ? undefined : e.done) !== (e == null ? undefined : e.total);
    const v = c ? {
      language: c
    } : undefined;
    _("novel", e == null ? undefined : e.extra.novel_id, J, u, v);
  }, [e == null ? undefined : e.extra.novel_id, c, e == null ? undefined : e.type, e == null ? undefined : e.done, e == null ? undefined : e.total]);
  n.useEffect(() => {
    const u = c ? {
      language: c
    } : undefined;
    _("volume", e == null ? undefined : e.extra.volume_id, D, e == null ? undefined : e.is_done, u);
  }, [e == null ? undefined : e.extra.volume_id, c, e == null ? undefined : e.is_done]);
  n.useEffect(() => {
    const u = c ? {
      language: c
    } : undefined;
    _("chapter", e == null ? undefined : e.extra.chapter_id, H, e == null ? undefined : e.is_done, u);
  }, [e == null ? undefined : e.extra.chapter_id, c, e == null ? undefined : e.is_done]);
  n.useEffect(() => {
    const u = c ? {
      language: c
    } : undefined;
    _("artifact", e == null ? undefined : e.extra.artifact_id, q, e == null ? undefined : e.is_done, u);
  }, [e == null ? undefined : e.extra.artifact_id, c, e == null ? undefined : e.is_done]);
  n.useEffect(() => {
    if (e == null || !e.is_done) {
      const u = setInterval(() => {
        d(v => v + 1);
      }, l);
      return () => {
        clearInterval(u);
      };
    }
  }, [e == null ? undefined : e.is_done, l]);
  n.useEffect(() => {
    if (g) {
      k.dispatch(te.action.addNovelUrl(g.url));
    }
  }, [g]);
  if (p) {
    return t.jsx(ae, {});
  } else if (e) {
    return t.jsxs(fe, {
      vertical: true,
      size: a ? "middle" : "small",
      style: {
        width: "100%"
      },
      children: [t.jsx(Q, {
        to: e.parent_job_id ? `/job/${e.parent_job_id}` : "/requests",
        children: t.jsx(j, {
          type: "text",
          size: "small",
          icon: t.jsx(he, {}),
          children: e.parent_job_id ? "Parent Request" : "All Requests"
        })
      }), t.jsx(Re, {
        job: e
      }), C && t.jsx(Te, {
        user: C,
        title: "Initiated By"
      }), g && t.jsx(ye, {
        novel: g,
        withPageLink: true,
        hideActions: true,
        pageLink: c && `/novel/${g.slug || g.id}/${e.extra.language}`
      }), $ && t.jsx(ve, {
        volume: $,
        language: c,
        hideChapters: true,
        showTitleLink: true
      }), E && t.jsx(we, {
        chapter: E,
        language: c
      }), O && t.jsx(W, {
        artifacts: [O]
      }), (e.type === h.SEARCH_ALL_SOURCES || e.type === h.SEARCH_SOURCE) && t.jsx(ke, {
        job: e
      }), (w = e.extra.search_results) != null && !!w.length && t.jsx(Ve, {
        job: e
      }), t.jsx(X, {
        parentJobId: e.id,
        autoRefresh: !e.is_done,
        hideIfEmpty: true,
        title: t.jsxs(t.Fragment, {
          children: [t.jsx(xe, {
            style: {
              marginBottom: 20
            }
          }), t.jsxs(S, {
            align: "center",
            gap: 12,
            style: {
              marginBottom: 4
            },
            children: [t.jsx(S, {
              align: "center",
              justify: "center",
              style: {
                width: 40,
                height: 40,
                borderRadius: 10,
                flexShrink: 0,
                color: "#fff",
                background: `linear-gradient(135deg, ${s.colorPrimary}, ${s.colorInfo})`,
                boxShadow: `0 8px 22px -10px ${s.colorInfo}`
              },
              children: t.jsx(re, {
                style: {
                  fontSize: 20
                }
              })
            }), t.jsx(N.Title, {
              level: 3,
              style: {
                margin: 0
              },
              children: "Linked Requests"
            })]
          })]
        })
      }, e.id + e.is_done)]
    });
  } else {
    return t.jsx(Z, {
      error: x,
      title: "Failed to load request",
      onRetry: () => {
        f(true);
        d(u => u + 1);
      }
    });
  }
};
export { It as JobDetailsPage };