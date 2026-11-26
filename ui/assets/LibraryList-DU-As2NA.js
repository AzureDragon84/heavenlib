import { r as l, j as e, k as P, q as A } from "./vendor-react-DIn3f8FS.js";
import { A as j, c as B, s as N, q as V, r as _, e as F, L as H, t as q } from "./index-CB_ymHI8.js";
import { j as b } from "./vendor-redux-C7l8XcTz.js";
import { I as U, E as y, s as D, B as G, M as Y, g as z, S, J, T as v, l as W, C as X, F as g, i as K, D as Q, N as C, k as Z, X as ee, t as se, G as te, p as E, U as ae } from "./vendor-antd-fitava7F.js";
import { E as re } from "./ErrorState-mSasR3MR.js";
import { F as ne, a as ie, u as oe } from "./FavoriteLibraryButton-FIb9q_AF.js";
import { g as le } from "./gradients-DUCDGjmk.js";
import { R as ce } from "./StarOutlined-RB0cepGC.js";
var de = {
  icon: {
    tag: "svg",
    attrs: {
      viewBox: "64 64 896 896",
      focusable: "false"
    },
    children: [{
      tag: "path",
      attrs: {
        d: "M484 443.1V528h-84.5c-4.1 0-7.5 3.1-7.5 7v42c0 3.8 3.4 7 7.5 7H484v84.9c0 3.9 3.2 7.1 7 7.1h42c3.9 0 7-3.2 7-7.1V584h84.5c4.1 0 7.5-3.2 7.5-7v-42c0-3.9-3.4-7-7.5-7H540v-84.9c0-3.9-3.1-7.1-7-7.1h-42c-3.8 0-7 3.2-7 7.1zm396-144.7H521L403.7 186.2a8.15 8.15 0 00-5.5-2.2H144c-17.7 0-32 14.3-32 32v592c0 17.7 14.3 32 32 32h736c17.7 0 32-14.3 32-32V330.4c0-17.7-14.3-32-32-32zM840 768H184V256h188.5l119.6 114.4H840V768z"
      }
    }]
  },
  name: "folder-add",
  theme: "outlined"
};
function T() {
  T = Object.assign ? Object.assign.bind() : function (s) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t];
      for (var c in n) {
        if (Object.prototype.hasOwnProperty.call(n, c)) {
          s[c] = n[c];
        }
      }
    }
    return s;
  };
  return T.apply(this, arguments);
}
const ue = (s, t) => l.createElement(U, T({}, s, {
  ref: t,
  icon: de
}));
const xe = l.forwardRef(ue);
const pe = ({
  onSuccess: s
}) => {
  const [t] = y.useForm();
  const [n, c] = D.useMessage();
  const x = b(j.select.isLocal);
  const [d, u] = l.useState(false);
  const [p, h] = l.useState(false);
  const f = async o => {
    h(true);
    try {
      await B.post("/api/library", {
        name: o.name,
        description: o.description,
        is_public: !!o.is_public
      });
      n.success("Library created successfully");
      t.resetFields();
      u(false);
      if (s != null) {
        s();
      }
    } catch (m) {
      n.error(N(m));
    } finally {
      h(false);
    }
  };
  return e.jsxs(e.Fragment, {
    children: [c, e.jsx(G, {
      type: "primary",
      loading: p,
      icon: e.jsx(xe, {}),
      onClick: () => u(true),
      children: "New Library"
    }), e.jsx(Y, {
      title: "Create library",
      open: d,
      onCancel: () => u(false),
      destroyOnHidden: true,
      onOk: () => f(t.getFieldsValue()),
      okText: "Save",
      children: e.jsxs(y, {
        form: t,
        layout: "vertical",
        onFinish: f,
        initialValues: {
          is_public: false
        },
        children: [e.jsx(y.Item, {
          label: "Name",
          name: "name",
          rules: [{
            required: true,
            message: "Name is required"
          }],
          children: e.jsx(z, {
            placeholder: "My library"
          })
        }), e.jsx(y.Item, {
          label: "Description",
          name: "description",
          children: e.jsx(z.TextArea, {
            rows: 3,
            placeholder: "Optional description"
          })
        }), !x && e.jsx(y.Item, {
          label: "Visibility",
          name: "is_public",
          valuePropName: "checked",
          children: e.jsxs(S, {
            children: [e.jsx(J, {}), e.jsx(v.Text, {
              children: "Visible to everyone"
            })]
          })
        })]
      })
    })]
  });
};
const he = ({
  library: s,
  favorite: t = false,
  onFavoriteToggle: n
}) => {
  var m;
  const c = P();
  const x = b(j.select.user);
  const d = b(j.select.authToken);
  const u = b(j.select.isLocal);
  const p = s.user_id === (x == null ? undefined : x.id);
  const h = !u && !p;
  const f = l.useMemo(() => le(s.id), [s.id]);
  const o = l.useMemo(() => s.cover_available && s.cover_file ? `${V}/static/${s.cover_file}?token=${d}` : undefined, [s.cover_available, s.cover_file, d]);
  return e.jsx(W, {
    xs: 24,
    sm: 12,
    md: 24,
    lg: 12,
    xl: 8,
    children: e.jsxs(X, {
      hoverable: true,
      variant: "borderless",
      onClick: () => c(`/library/${s.id}`),
      style: {
        height: "100%",
        borderRadius: 14,
        boxShadow: "0 4px 8px rgba(0,0,0,0.3)",
        textShadow: "0 2px 4px rgba(0,0,0,0.5)",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)"
      },
      styles: {
        body: {
          padding: "16px 24px",
          height: "100%",
          display: "flex",
          overflow: "hidden",
          position: "relative",
          flexDirection: "column",
          justifyContent: "space-between"
        }
      },
      onMouseEnter: r => {
        r.currentTarget.style.transform = "translateY(-4px)";
        r.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.15)";
      },
      onMouseLeave: r => {
        r.currentTarget.style.transform = "translateY(0)";
        r.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)";
      },
      children: [e.jsx("div", {
        style: {
          position: "absolute",
          inset: -40,
          zIndex: 0,
          pointerEvents: "none",
          backgroundSize: "cover",
          transform: "scale(1.15)",
          backgroundPosition: "center 20%",
          filter: "blur(9px) brightness(40%)",
          backgroundImage: s.cover_available ? `url("${o}")` : f
        }
      }), e.jsxs(g, {
        justify: "space-between",
        align: "flex-start",
        gap: 8,
        style: {
          marginBottom: 12,
          zIndex: 1
        },
        children: [e.jsxs(S, {
          align: "center",
          style: {
            flex: 1,
            minWidth: 0
          },
          children: [e.jsx(_, {
            style: {
              fontSize: 20,
              color: "#fff"
            }
          }), e.jsx(v.Title, {
            level: 5,
            style: {
              margin: 0
            },
            ellipsis: true,
            children: s.name
          })]
        }), e.jsxs(g, {
          align: "center",
          gap: 2,
          style: {
            flexShrink: 0
          },
          children: [!u && e.jsx(K, {
            color: s.is_public ? "green" : "blue",
            style: {
              marginInlineEnd: 0
            },
            children: s.is_public ? "Public" : "Private"
          }), h && e.jsx(ne, {
            library: s,
            favorite: t,
            size: "small",
            onToggle: r => n == null ? undefined : n(s, r)
          })]
        })]
      }), (m = s.description) != null && m.trim() ? e.jsx(v.Paragraph, {
        ellipsis: {
          rows: 3
        },
        style: {
          fontSize: 13,
          flex: 1,
          zIndex: 1
        },
        children: s.description
      }) : e.jsx(v.Text, {
        type: "secondary",
        style: {
          fontSize: 13,
          flex: 1,
          zIndex: 1,
          fontStyle: "italic"
        },
        children: "No description available"
      }), e.jsxs(g, {
        align: "center",
        justify: "space-between",
        wrap: "wrap",
        style: {
          zIndex: 1,
          marginTop: 8,
          paddingTop: 8,
          borderTop: "1px solid rgba(255, 255, 255, 0.2)"
        },
        children: [!u && e.jsxs(e.Fragment, {
          children: [e.jsxs(S, {
            size: "small",
            children: [e.jsx(F, {
              style: {
                fontSize: 14
              }
            }), e.jsxs(v.Text, {
              style: {
                fontSize: 14
              },
              children: [s.extra.owner_name || (p ? x.name : "Unknown"), p && " (you)"]
            })]
          }), e.jsx(Q, {
            vertical: true
          })]
        }), e.jsxs(S, {
          size: "small",
          children: [e.jsx(_, {
            style: {
              fontSize: 14
            }
          }), e.jsxs(v.Text, {
            strong: true,
            style: {
              fontSize: 14
            },
            children: [s.extra.novel_count || 0, " ", s.extra.novel_count === 1 ? "novel" : "novels"]
          })]
        })]
      })]
    })
  }, s.id);
};
const fe = ({
  type: s,
  refreshId: t,
  paramPrefix: n,
  showSearch: c = true,
  emptyText: x = "No libraries available"
}) => {
  const {
    loading: d,
    error: u,
    total: p,
    libraries: h,
    page: f,
    query: o,
    pageSize: m,
    updateParams: r,
    refresh: a,
    removeLibrary: w
  } = ie(s, {
    refreshId: t,
    paramPrefix: n
  });
  const L = oe(s === "public" || s === "all", t);
  const [I, M] = l.useState({});
  const R = l.useCallback(i => i in I ? I[i] : s === "favorites" ? true : L.has(i), [I, L, s]);
  const $ = l.useCallback((i, k) => {
    M(O => ({
      ...O,
      [i.id]: k
    }));
    if (s === "favorites" && !k) {
      w(i.id);
    }
  }, [s, w]);
  return e.jsxs(g, {
    vertical: true,
    gap: 16,
    children: [c && e.jsx(z.Search, {
      defaultValue: o,
      onClear: () => r({
        query: ""
      }),
      onSearch: i => r({
        query: i
      }),
      size: "large",
      allowClear: true,
      placeholder: "Search libraries"
    }), d ? e.jsx(H, {}) : u ? e.jsx(re, {
      error: u,
      title: "Failed to load libraries",
      onRetry: a
    }) : h.length ? e.jsx(Z, {
      gutter: [12, 12],
      children: h.map(i => e.jsx(he, {
        library: i,
        favorite: R(i.id),
        onFavoriteToggle: $
      }, i.id))
    }) : e.jsx(C, {
      image: C.PRESENTED_IMAGE_SIMPLE,
      description: x
    }), e.jsx(ee, {
      current: f,
      total: p,
      hideOnSinglePage: true,
      pageSize: m,
      showSizeChanger: false,
      onChange: i => r({
        page: i
      })
    })]
  });
};
const Ie = () => {
  const s = P();
  const {
    token: t
  } = se.useToken();
  const n = te.useBreakpoint();
  const [c, x] = A();
  const d = b(j.select.isAdmin);
  const u = b(j.select.isLocal);
  const [p, h] = l.useState(0);
  const f = !n.md;
  const o = l.useMemo(() => [{
    value: "my",
    text: "Mine",
    color: "#3cf",
    icon: e.jsx(F, {})
  }, {
    value: "favorites",
    text: "Favorites",
    color: "#fadb14",
    icon: e.jsx(ce, {}),
    emptyText: "No favorite libraries yet"
  }, {
    value: "public",
    text: "Public",
    color: "#0f0",
    icon: e.jsx(q, {})
  }, ...(d ? [{
    value: "all",
    text: "All",
    color: t.colorText,
    icon: e.jsx(E, {})
  }] : [])], [d, t.colorText]);
  const m = l.useMemo(() => {
    const a = c.get("tab");
    if (a && o.some(w => w.value === a)) {
      return a;
    } else if (d) {
      return "all";
    } else {
      return "my";
    }
  }, [c, o, d]);
  const r = o.find(a => a.value === m) ?? o[0];
  l.useEffect(() => {
    s("/libraries");
  }, [d, s]);
  return e.jsxs(g, {
    vertical: true,
    gap: 16,
    children: [e.jsxs(g, {
      align: "center",
      gap: 14,
      children: [e.jsx(g, {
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
        children: e.jsx(E, {
          style: {
            fontSize: 24,
            color: "#fff"
          }
        })
      }), e.jsx(g, {
        vertical: true,
        flex: 1,
        children: e.jsx(v.Title, {
          level: 2,
          style: {
            margin: 0
          },
          children: "Libraries"
        })
      }), e.jsx(pe, {
        onSuccess: () => h(a => a + 1)
      })]
    }), !u && e.jsx(ae, {
      size: "large",
      block: f,
      value: m,
      onChange: a => x({
        tab: a
      }),
      options: o.map(a => ({
        value: a.value,
        label: e.jsxs(S, {
          size: 6,
          align: "center",
          children: [e.jsx("span", {
            style: {
              color: a.color
            },
            children: a.icon
          }), !f && e.jsx("span", {
            children: a.text
          })]
        })
      }))
    }), e.jsx(fe, {
      type: r.value,
      refreshId: p,
      emptyText: r.emptyText
    }, r.value)]
  });
};
export { Ie as LibraryListPage };