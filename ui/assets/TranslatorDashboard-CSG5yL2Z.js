import { k as n, r as i, j as t } from "./vendor-react-DIn3f8FS.js";
import { A as l, q as c } from "./index-CB_ymHI8.js";
import { E as d } from "./ErrorState-mSasR3MR.js";
import { j as m } from "./vendor-redux-C7l8XcTz.js";
import { t as p, F as r, B as x, T as h } from "./vendor-antd-fitava7F.js";
import { R as u } from "./ArrowLeftOutlined-D1MqTaEN.js";
const b = () => {
  const s = n();
  const e = m(l.select.authToken);
  const {
    token: o
  } = p.useToken();
  const a = i.useMemo(() => e ? `${c}/api/translator/#token=${encodeURIComponent(e)}` : "", [e]);
  if (e) {
    return t.jsxs(r, {
      vertical: true,
      style: {
        position: "fixed",
        inset: 0
      },
      children: [t.jsxs(r, {
        align: "center",
        gap: "small",
        style: {
          padding: "8px 12px",
          background: o.colorBgContainer,
          borderBottom: `1px solid ${o.colorBorderSecondary}`
        },
        children: [t.jsx(x, {
          icon: t.jsx(u, {}),
          onClick: () => s("/admin/settings"),
          children: "Back"
        }), t.jsx("div", {
          style: {
            flex: 1
          }
        }), t.jsx(h.Text, {
          type: "secondary",
          children: "Translator Dashboard"
        })]
      }), t.jsx("iframe", {
        src: a,
        title: "Translator Dashboard",
        style: {
          flex: 1,
          width: "100%",
          border: "none"
        }
      })]
    });
  } else {
    return t.jsx(d, {
      error: "Not authenticated",
      title: "Translator dashboard"
    });
  }
};
export { b as TranslatorDashboardPage };