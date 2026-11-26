import { r as a, j as s } from "./vendor-react-DIn3f8FS.js";
import { S as x } from "./SectionCard-CsYoAfVs.js";
import { N as p } from "./NovelListItemCard-F8hiqbNi.js";
import { O as w, a4 as b } from "./vendor-antd-fitava7F.js";
const v = "_viewport_hwd9s_1";
const j = "_scroller_hwd9s_5";
const N = "_item_hwd9s_27";
const S = "_fade_hwd9s_37";
const R = "_fadeVisible_hwd9s_48";
const g = "_fadeLeft_hwd9s_52";
const y = "_fadeRight_hwd9s_57";
const L = "_nav_hwd9s_62";
const $ = "_arrow_hwd9s_68";
const t = {
  viewport: v,
  scroller: j,
  item: N,
  fade: S,
  fadeVisible: R,
  fadeLeft: g,
  fadeRight: y,
  nav: L,
  arrow: $
};
const I = ({
  icon: f,
  title: _,
  subtitle: h,
  novels: d
}) => {
  const l = a.useRef(null);
  const [c, m] = a.useState(true);
  const [i, u] = a.useState(false);
  const o = a.useCallback(() => {
    const e = l.current;
    if (!e) {
      return;
    }
    const r = e.scrollWidth - e.clientWidth;
    m(e.scrollLeft <= 2);
    u(r <= 2 || e.scrollLeft >= r - 2);
  }, []);
  a.useEffect(() => {
    const e = l.current;
    if (!e) {
      return;
    }
    o();
    const r = new ResizeObserver(o);
    r.observe(e);
    return () => r.disconnect();
  }, [o, d]);
  const n = e => {
    const r = l.current;
    if (r) {
      r.scrollBy({
        left: e * Math.max(r.clientWidth * 0.8, 300)
      });
    }
  };
  return s.jsx(x, {
    icon: f,
    title: _,
    subtitle: h,
    bodyStyle: {
      padding: "4px 12px 14px"
    },
    extra: (!c || !i) && s.jsxs("div", {
      className: t.nav,
      children: [s.jsx("button", {
        type: "button",
        "aria-label": "Scroll left",
        className: t.arrow,
        disabled: c,
        onClick: () => n(-1),
        children: s.jsx(w, {})
      }), s.jsx("button", {
        type: "button",
        "aria-label": "Scroll right",
        className: t.arrow,
        disabled: i,
        onClick: () => n(1),
        children: s.jsx(b, {})
      })]
    }),
    children: s.jsxs("div", {
      className: t.viewport,
      children: [s.jsx("div", {
        className: `${t.fade} ${t.fadeLeft} ${c ? "" : t.fadeVisible}`
      }), s.jsx("div", {
        className: `${t.fade} ${t.fadeRight} ${i ? "" : t.fadeVisible}`
      }), s.jsx("div", {
        className: t.scroller,
        ref: l,
        onScroll: o,
        children: d.map(e => s.jsx("div", {
          className: t.item,
          children: s.jsx(p, {
            novel: e
          })
        }, e.id))
      })]
    })
  });
};
export { I as N };