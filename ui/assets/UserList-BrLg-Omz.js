import { q as R, r as a, j as r } from "./vendor-react-DIn3f8FS.js";
import { E as D } from "./ErrorState-mSasR3MR.js";
import { C as P, c as V, s as A, L as W, aa as k, al as _ } from "./index-CB_ymHI8.js";
import { R as q } from "./ReferrerCard-CH6GlK0R.js";
import { j as b } from "./vendor-redux-C7l8XcTz.js";
import { d as B } from "./debounce-cirle_-O.js";
import { T as M, D as z, F as U, g as H, H as w, L as O, X } from "./vendor-antd-fitava7F.js";
import "./UserDetailsCard-DsPYY8Ti.js";
import "./isObject-C3e4t58V.js";
import "./isSymbol-C7jn4vLP.js";
function G() {
  const [i, l] = R();
  const [d, n] = a.useState(0);
  const [m, c] = a.useState(true);
  const [h, f] = a.useState();
  const [p, v] = a.useState(0);
  const [u, o] = a.useState([]);
  const t = a.useMemo(() => i.get("search") || "", [i]);
  const x = a.useMemo(() => i.get("referrer") || undefined, [i]);
  const y = a.useMemo(() => {
    const e = i.get("verified");
    if (typeof e == "string") {
      return e === "1" || e === "true";
    }
  }, [i]);
  const S = a.useMemo(() => {
    const e = i.get("active");
    if (typeof e == "string") {
      return e === "1" || e === "true";
    }
  }, [i]);
  const g = b(P.select.userListPageSize);
  const L = b(P.select.listFetchDelayMs);
  const F = b(P.select.listFilterDebounceMs);
  const j = a.useMemo(() => parseInt(i.get("page") || "1", 10), [i]);
  a.useEffect(() => {
    const C = setTimeout(async () => {
      f(undefined);
      try {
        const s = (j - 1) * g;
        const {
          data: I
        } = await V.get("/api/users", {
          params: {
            search: t,
            offset: s,
            limit: g,
            referrer: x,
            is_verified: y,
            is_active: S
          }
        });
        v(I.total);
        o(I.items);
      } catch (s) {
        f(A(s));
      } finally {
        c(false);
      }
    }, L);
    return () => clearTimeout(C);
  }, [t, j, x, y, S, d, g, L]);
  const T = a.useCallback(() => {
    n(e => e + 1);
  }, []);
  const E = a.useMemo(() => B(e => {
    l(C => {
      const s = new URLSearchParams(C);
      if (e.page && e.page !== 1) {
        s.set("page", String(e.page));
      } else if (typeof e.page !== "undefined") {
        s.delete("page");
      }
      if (e.search) {
        s.set("search", String(e.search));
      } else if (typeof e.search !== "undefined") {
        s.delete("search");
      }
      if (typeof e.verified == "boolean") {
        s.set("verified", e.verified ? "1" : "0");
      } else if (e.verified === null) {
        s.delete("verified");
      }
      if (typeof e.active == "boolean") {
        s.set("active", e.active ? "1" : "0");
      } else if (e.active === null) {
        s.delete("active");
      }
      return s;
    });
  }, F), [l, F]);
  return {
    search: t,
    perPage: g,
    currentPage: j,
    users: u,
    total: p,
    loading: m,
    error: h,
    referrerId: x,
    isVerified: y,
    isActive: S,
    refresh: T,
    updateParams: E
  };
}
const se = () => {
  const {
    search: i,
    perPage: l,
    currentPage: d,
    error: n,
    loading: m,
    total: c,
    users: h,
    referrerId: f,
    isVerified: p,
    isActive: v,
    refresh: u,
    updateParams: o
  } = G();
  if (m) {
    return r.jsx(W, {});
  } else if (n) {
    return r.jsx(D, {
      error: n,
      title: "Failed to load novel list",
      onRetry: u
    });
  } else {
    return r.jsxs(r.Fragment, {
      children: [r.jsxs(M.Title, {
        level: 2,
        children: [r.jsx(k, {}), " Users"]
      }), r.jsx(q, {
        referrerId: f
      }), r.jsx(z, {
        size: "small"
      }), r.jsxs(U, {
        align: "center",
        wrap: "wrap",
        gap: "small",
        children: [r.jsx(H.Search, {
          defaultValue: i,
          onClear: () => o({
            search: "",
            page: 1
          }),
          onSearch: t => o({
            search: t,
            page: 1
          }),
          placeholder: "Find users",
          allowClear: true,
          size: "large",
          style: {
            minWidth: 250,
            flex: 3
          }
        }), r.jsxs(U, {
          gap: "small",
          style: {
            minWidth: 250,
            flex: 1
          },
          children: [r.jsx(w, {
            allowClear: true,
            size: "large",
            placeholder: "Verified",
            value: p,
            onChange: t => o({
              verified: typeof t == "boolean" ? t : null,
              page: 1
            }),
            options: [{
              value: true,
              label: "Verified"
            }, {
              value: false,
              label: "Unverified"
            }],
            style: {
              flex: 1,
              minWidth: 150
            }
          }), r.jsx(w, {
            allowClear: true,
            size: "large",
            placeholder: "Status",
            value: v,
            onChange: t => o({
              active: typeof t == "boolean" ? t : null,
              page: 1
            }),
            options: [{
              value: true,
              label: "Active"
            }, {
              value: false,
              label: "Inactive"
            }],
            style: {
              flex: 1,
              minWidth: 100
            }
          })]
        })]
      }), r.jsx(z, {
        size: "small"
      }), r.jsxs(M.Text, {
        italic: true,
        type: "secondary",
        style: {
          display: "block",
          marginBottom: 5
        },
        children: ["Found ", c, " users"]
      }), r.jsx(O, {
        itemLayout: "horizontal",
        dataSource: h,
        renderItem: t => r.jsx(_, {
          user: t,
          onChange: u
        })
      }), r.jsx(X, {
        current: d,
        total: c,
        pageSize: l,
        showSizeChanger: false,
        onChange: t => o({
          page: t
        }),
        style: {
          textAlign: "center",
          marginTop: 32
        },
        hideOnSinglePage: true
      })]
    });
  }
};
export { se as UserListPage, se as default };