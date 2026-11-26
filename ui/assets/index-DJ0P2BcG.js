import { r as o, j as n } from "./vendor-react-DIn3f8FS.js";
import { I as g, T as m, a2 as y, V as j, B as S, ap as b } from "./vendor-antd-fitava7F.js";
var w = {
  icon: {
    tag: "svg",
    attrs: {
      viewBox: "64 64 896 896",
      focusable: "false"
    },
    children: [{
      tag: "path",
      attrs: {
        d: "M788 705.9V192c0-8.8-7.2-16-16-16H602v-68.8c0-6-7-9.4-11.7-5.7L462.7 202.3a7.14 7.14 0 000 11.3l127.5 100.8c4.7 3.7 11.7.4 11.7-5.7V240h114v465.9c-44.2 15-76 56.9-76 106.1 0 61.8 50.2 112 112 112s112-50.2 112-112c.1-49.2-31.7-91-75.9-106.1zM752 860a48.01 48.01 0 010-96 48.01 48.01 0 010 96zM384 212c0-61.8-50.2-112-112-112s-112 50.2-112 112c0 49.2 31.8 91 76 106.1V706c-44.2 15-76 56.9-76 106.1 0 61.8 50.2 112 112 112s112-50.2 112-112c0-49.2-31.8-91-76-106.1V318.1c44.2-15.1 76-56.9 76-106.1zm-160 0a48.01 48.01 0 0196 0 48.01 48.01 0 01-96 0zm96 600a48.01 48.01 0 01-96 0 48.01 48.01 0 0196 0z"
      }
    }]
  },
  name: "pull-request",
  theme: "outlined"
};
function h() {
  h = Object.assign ? Object.assign.bind() : function (e) {
    for (var t = 1; t < arguments.length; t++) {
      var r = arguments[t];
      for (var i in r) {
        if (Object.prototype.hasOwnProperty.call(r, i)) {
          e[i] = r[i];
        }
      }
    }
    return e;
  };
  return h.apply(this, arguments);
}
const v = (e, t) => o.createElement(g, h({}, e, {
  ref: t,
  icon: w
}));
const V = o.forwardRef(v);
const k = "TEST PASSED!";
function R(e) {
  if (e.includes(k)) {
    return "success";
  } else if (e.startsWith(">>> ")) {
    return "step";
  } else if (e.startsWith("    ") && e[4] !== " ") {
    return "meta";
  } else if (e.startsWith("<!>") || /^(ERROR|CRITICAL|FATAL)\b/i.test(e.trimStart())) {
    return "error";
  } else if (/^(WARNING|WARN)\b/i.test(e.trimStart())) {
    return "warning";
  } else if (e.startsWith("#") || e.startsWith("//")) {
    return "muted";
  } else {
    return "default";
  }
}
const T = {
  step: "#e8be14",
  meta: "#7a8694",
  error: "#f48771",
  success: "#89d185",
  warning: "#cca700",
  muted: "#6a9955",
  default: "#cccccc"
};
const C = {
  error: "rgba(244,135,113,0.07)",
  success: "rgba(137,209,133,0.1)"
};
const f = {
  idle: "#484848",
  running: "#e8a020",
  passed: "#52c41a",
  failed: "#ff4d4f"
};
function L(e) {
  const t = e.match(/^─── (.+?) ─+$/);
  if (t) {
    return t[1].trim();
  } else {
    return null;
  }
}
function E(e) {
  return e.length >= 4 && /^─+$/.test(e);
}
function x(e) {
  const t = [];
  let r = 0;
  while (r < e.length) {
    const i = e[r];
    const a = L(i);
    if (a !== null) {
      const l = [];
      for (r++; r < e.length && !E(e[r]);) {
        l.push(e[r]);
        r++;
      }
      const c = r < e.length;
      if (c) {
        r++;
      }
      t.push({
        kind: "section",
        title: a,
        lines: l,
        closed: c
      });
    } else {
      t.push({
        kind: "line",
        text: i
      });
      r++;
    }
  }
  return t;
}
function $(e, t = `
`) {
  return x(e).filter(r => r.kind === "line").map(r => r.text).join(t);
}
function I(e) {
  const t = o.useRef(null);
  const [r, i] = o.useState(new Set());
  const a = o.useMemo(() => x(e), [e]);
  o.useEffect(() => {
    const s = t.current;
    if (s) {
      s.scrollTop = s.scrollHeight;
    }
  }, [e]);
  const l = o.useCallback(s => {
    i(u => {
      const d = new Set(u);
      if (d.has(s)) {
        d.delete(s);
      } else {
        d.add(s);
      }
      return d;
    });
  }, []);
  const c = o.useCallback(() => void navigator.clipboard.writeText(e.join(`
`)), [e]);
  const p = o.useMemo(() => a.filter(s => s.kind === "section" && s.closed).length, [a]);
  return {
    scrollRef: t,
    segments: a,
    expanded: r,
    sectionCount: p,
    toggle: l,
    handleCopy: c
  };
}
const z = ({
  text: e
}) => {
  const t = R(e);
  return n.jsx("div", {
    style: {
      padding: "0 12px",
      color: T[t],
      background: C[t],
      whiteSpace: "pre-wrap",
      wordBreak: "break-word",
      fontWeight: t === "success" || t === "step" ? 600 : undefined
    },
    children: e
  });
};
const B = ({
  seg: e
}) => n.jsxs("div", {
  children: [n.jsx("div", {
    style: {
      padding: "1px 12px",
      color: "#484848",
      wordBreak: "break-word"
    },
    children: e.title
  }), e.lines.map((t, r) => n.jsx("div", {
    style: {
      padding: "0 12px 0 20px",
      color: "#7a8694",
      whiteSpace: "pre-wrap",
      wordBreak: "break-word"
    },
    children: t
  }, r))]
});
const O = ({
  seg: e,
  isOpen: t,
  onToggle: r
}) => n.jsxs("div", {
  style: {
    margin: "2px 0"
  },
  children: [n.jsxs("div", {
    onClick: r,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 6,
      padding: "5px 12px",
      cursor: "pointer",
      userSelect: "none",
      color: "#555",
      border: "1px solid #3a3a3a",
      background: "#1a1a1a",
      margin: 5,
      marginBottom: t ? 0 : 5,
      position: "sticky",
      top: 0
    },
    children: [n.jsx("span", {
      style: {
        flexShrink: 0,
        color: "#666"
      },
      children: t ? "▼" : "▶"
    }), n.jsx("span", {
      style: {
        color: t ? "#f0f0f0" : "#c0c0c0",
        whiteSpace: "pre-wrap"
      },
      children: e.title
    }), !t && n.jsxs("span", {
      style: {
        color: "#666",
        fontSize: 10
      },
      children: ["(", e.lines.length, " lines)"]
    })]
  }), t && n.jsx("div", {
    style: {
      fontSize: 11,
      lineHeight: 1.1,
      color: "#666",
      background: "#1a1a1a",
      border: "1px solid #2d2d2d",
      borderTop: "none",
      margin: 5,
      marginTop: 0,
      paddingLeft: 8
    },
    children: n.jsx("pre", {
      style: {
        margin: 0,
        padding: 5,
        fontFamily: "inherit",
        whiteSpace: "pre-wrap",
        wordBreak: "break-all"
      },
      children: e.lines.join(`
`)
    })
  })]
});
function A(e, t, r, i) {
  if (e.kind === "line") {
    if (e.text.trim()) {
      return n.jsx(z, {
        text: e.text
      }, t);
    } else {
      return n.jsx("div", {
        style: {
          height: 6
        }
      }, t);
    }
  } else if (e.closed) {
    return n.jsx(O, {
      seg: e,
      isOpen: r.has(t),
      onToggle: () => i(t)
    }, t);
  } else {
    return n.jsx(B, {
      seg: e
    }, t);
  }
}
const M = ({
  logs: e,
  status: t
}) => {
  const {
    scrollRef: r,
    segments: i,
    expanded: a,
    sectionCount: l,
    toggle: c,
    handleCopy: p
  } = I(e);
  return n.jsxs("div", {
    style: {
      flex: 1,
      minHeight: 100,
      borderRadius: 6,
      overflow: "hidden",
      border: "1px solid #2a2a2f",
      display: "flex",
      flexDirection: "column"
    },
    children: [n.jsxs("div", {
      style: {
        userSelect: "none",
        display: "flex",
        alignItems: "center",
        gap: 7,
        background: "#252526",
        borderBottom: "1px solid #2a2a2f",
        padding: "4px 10px",
        flexShrink: 0
      },
      children: [n.jsx("span", {
        style: {
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: f[t],
          flexShrink: 0,
          boxShadow: t === "running" ? `0 0 5px ${f.running}` : undefined
        }
      }), n.jsxs(m.Text, {
        style: {
          fontSize: 11,
          color: "#858585",
          flex: 1,
          letterSpacing: "0.05em"
        },
        children: ["OUTPUT", e.length > 0 && n.jsxs("span", {
          style: {
            color: "#484848",
            marginLeft: 6
          },
          children: [e.length, " lines", l > 0 && ` · ${l} collapsed`]
        })]
      }), t === "running" && n.jsx(y, {
        style: {
          fontSize: 11,
          color: "#e8a020"
        }
      }), e.length > 0 && n.jsx(j, {
        title: "Copy all",
        mouseEnterDelay: 0.6,
        children: n.jsx(S, {
          type: "text",
          size: "small",
          icon: n.jsx(b, {}),
          onClick: p,
          style: {
            color: "#555",
            padding: "0 4px",
            height: 20,
            minWidth: 0
          }
        })
      })]
    }), n.jsx("div", {
      ref: r,
      style: {
        background: "#1e1e1e",
        flex: 1,
        minHeight: 0,
        overflowY: "auto",
        fontFamily: "\"Cascadia Code\", \"Fira Code\", Consolas, monospace",
        fontSize: 12,
        lineHeight: 1.7
      },
      children: e.length === 0 ? n.jsxs("div", {
        style: {
          padding: "8px 12px",
          color: "#484848",
          display: "flex",
          gap: 8
        },
        children: [n.jsx("span", {
          children: "›"
        }), n.jsx("span", {
          children: t === "running" ? "Starting..." : "Run the test to see output"
        })]
      }) : n.jsxs("div", {
        style: {
          padding: "4px 0"
        },
        children: [i.map((s, u) => A(s, u, a, c)), t === "running" && n.jsx("div", {
          style: {
            padding: "2px 12px",
            color: "#484848"
          },
          children: "▋"
        })]
      })
    })]
  });
};
export { M as L, V as R, k as T, $ as e };