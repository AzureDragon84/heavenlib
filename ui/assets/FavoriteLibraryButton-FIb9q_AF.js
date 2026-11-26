import { c as y, C as I, s as $ } from "./index-CB_ymHI8.js";
import { r as e, q as k, j as S } from "./vendor-react-DIn3f8FS.js";
import { j as B } from "./vendor-redux-C7l8XcTz.js";
import { B as F, j as M } from "./vendor-antd-fitava7F.js";
import { R as z } from "./StarOutlined-RB0cepGC.js";
function H(c, u) {
  const {
    refreshId: r,
    paramPrefix: l = ""
  } = u ?? {};
  const a = B(I.select.libraryListPageSize);
  const [i, m] = k();
  const f = `${l}page`;
  const o = `${l}query`;
  const [v, b] = e.useState(true);
  const [P, h] = e.useState();
  const [R, x] = e.useState(0);
  const [j, L] = e.useState([]);
  const [q, w] = e.useState(0);
  const p = e.useMemo(() => parseInt(i.get(f) || "1", 10), [i, f]);
  const d = e.useMemo(() => i.get(o) || "", [i, o]);
  const g = e.useCallback(t => {
    m(n => {
      const s = new URLSearchParams(n);
      if (t.page && t.page !== 1) {
        s.set(f, String(t.page));
      } else if (typeof t.page !== "undefined") {
        s.delete(f);
      }
      if (t.query) {
        s.set(o, String(t.query));
      } else if (typeof t.query !== "undefined") {
        s.delete(o);
      }
      return s;
    });
  }, [m, f, o]);
  e.useEffect(() => {
    (async () => {
      b(true);
      h(undefined);
      try {
        const n = (p - 1) * a;
        const {
          data: s
        } = await y.get(`/api/library/${c}`, {
          params: {
            query: d,
            offset: n,
            limit: a
          }
        });
        L(s.items);
        x(s.total);
      } catch (n) {
        h($(n));
      } finally {
        b(false);
      }
    })();
  }, [p, d, r, q, c, a]);
  const C = e.useCallback(() => w(t => t + 1), []);
  const E = e.useCallback(t => {
    L(n => n.filter(s => s.id !== t));
    x(n => Math.max(0, n - 1));
  }, []);
  return {
    loading: v,
    error: P,
    total: R,
    libraries: j,
    page: p,
    query: d,
    pageSize: a,
    updateParams: g,
    refresh: C,
    removeLibrary: E
  };
}
function J(c, u) {
  const [r, l] = e.useState(new Set());
  e.useEffect(() => {
    if (!c) {
      return;
    }
    let a = true;
    y.get("/api/library/favorite/ids").then(({
      data: i
    }) => {
      if (a) {
        l(new Set(i));
      }
    }).catch(() => {
      if (a) {
        l(new Set());
      }
    });
    return () => {
      a = false;
    };
  }, [c, u]);
  return r;
}
const N = ({
  library: c,
  favorite: u,
  onToggle: r,
  size: l = "middle"
}) => {
  const [a, i] = e.useState(false);
  const m = async f => {
    f.preventDefault();
    f.stopPropagation();
    if (a) {
      return;
    }
    const o = !u;
    i(true);
    if (r != null) {
      r(o);
    }
    try {
      if (o) {
        await y.put(`/api/library/${c.id}/favorite`);
      } else {
        await y.delete(`/api/library/${c.id}/favorite`);
      }
    } catch {
      if (r != null) {
        r(!o);
      }
    } finally {
      i(false);
    }
  };
  return S.jsx(F, {
    type: "text",
    size: l,
    loading: a,
    onClick: m,
    "aria-label": u ? "Remove from favorites" : "Add to favorites",
    icon: u ? S.jsx(M, {
      style: {
        color: "#fadb14"
      }
    }) : S.jsx(z, {})
  });
};
export { N as F, H as a, J as u };