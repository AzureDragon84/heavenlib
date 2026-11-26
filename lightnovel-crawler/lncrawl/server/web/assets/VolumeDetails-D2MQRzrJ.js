import { r as a, k as L, j as t, p as E, L as P } from "./vendor-react-DIn3f8FS.js";
import { A as T } from "./ArtifactListCard-BW5H4fK1.js";
import { E as D } from "./ErrorState-mSasR3MR.js";
import { c as u, s as j, V as b, z as I, B as O, g as B, E as N, L as _ } from "./index-CB_ymHI8.js";
import { L as F, N as G } from "./NovelDetailsCard-D-L0yPDi.js";
import { V as z } from "./VolumeDetailsCard-DBJ33zeS.js";
import { A as H, M as U, R as q } from "./MakeArtifactModal-DPZqKo1A.js";
import { u as J, j as K } from "./vendor-redux-C7l8XcTz.js";
import { s as Q, G as W, S as X, B as Y, O as Z } from "./vendor-antd-fitava7F.js";
import { R as tt } from "./ThunderboltOutlined-BEWbzX0e.js";
import { R as et } from "./TranslationOutlined-9t9-GuPI.js";
import "./SectionCard-CsYoAfVs.js";
import "./RocketOutlined-kUHEsqGQ.js";
import "./AlignLeftOutlined-CKEfr505.js";
import "./CodeOutlined-BOufuWr8.js";
import "./FileZipOutlined-BGH4L32f.js";
import "./no-image-B_kHeTBO.js";
import "./Favicon-B3Rm-62-.js";
import "./gradients-DUCDGjmk.js";
import "./NovelDetails.module-D24Xq6GB.js";
function at(o, e) {
  const [l, v] = a.useState(0);
  const [i, f] = a.useState(true);
  const [r, h] = a.useState();
  const [p, g] = a.useState();
  const [m, A] = a.useState();
  const [x, V] = a.useState([]);
  const [y, $] = a.useState({});
  a.useEffect(() => {
    let c = false;
    const S = async R => {
      h(undefined);
      try {
        const {
          data: d
        } = await u.get(`/api/volume/${R}`);
        if (c) {
          return;
        }
        g(d);
        const [w, C, M] = await Promise.all([u.get(`/api/novel/${d.novel_id}`, {
          params: e ? {
            language: e
          } : undefined
        }), u.get(`/api/novel/${d.novel_id}/artifacts`, {
          params: {
            volume: d.serial,
            language: e
          }
        }), u.get("/api/read-history/by-novel", {
          params: {
            novel_id: d.novel_id
          }
        })]);
        if (c) {
          return;
        }
        A(w.data);
        V(C.data);
        $(M.data);
      } catch (d) {
        if (!c) {
          h(j(d));
        }
      } finally {
        if (!c) {
          f(false);
        }
      }
    };
    if (o) {
      f(true);
      S(o);
    }
    return () => {
      c = true;
    };
  }, [o, e, l]);
  const k = a.useCallback(() => v(c => c + 1), []);
  return {
    loading: i,
    error: r,
    volume: p,
    novel: m,
    artifacts: x,
    history: y,
    refresh: k
  };
}
const st = ({
  volume: o,
  language: e
}) => {
  const l = L();
  const v = J();
  const [i, f] = Q.useMessage();
  const r = K(b.select.pinnedVolumeActions);
  const [h, p] = a.useState(false);
  const [g, m] = a.useState(false);
  const [A, x] = a.useState(false);
  const [V, y] = a.useState(false);
  const [$, k] = a.useState(false);
  const [c, S] = a.useState(false);
  const R = async s => {
    if (!s.length) {
      return i.warning("Please select at least one format");
    }
    p(false);
    try {
      x(true);
      const {
        data: n
      } = await u.post("/api/job/create/make-artifacts", {
        novel_id: o.novel_id,
        formats: s,
        language: e,
        volume: o.serial
      });
      l(`/job/${n.id}`);
    } catch (n) {
      i.error(j(n));
    } finally {
      x(false);
    }
  };
  const d = async () => {
    try {
      y(true);
      const {
        data: s
      } = await u.post("/api/job/create/fetch-volumes", {
        volumes: [o.id]
      });
      l(`/job/${s.id}`);
    } catch (s) {
      i.error(j(s));
    } finally {
      y(false);
    }
  };
  const w = async () => {
    try {
      k(true);
      const {
        data: s
      } = await u.get(`/api/volume/${o.id}/chapters`, {
        params: {
          limit: 1,
          offset: 0,
          ...(e ? {
            language: e
          } : undefined)
        }
      });
      const n = s.items[0];
      if (!n) {
        return i.warning("This volume has no chapters yet");
      }
      l(`/read/${n.id}${e ? `/${e}` : ""}`);
    } catch (s) {
      i.error(j(s));
    } finally {
      k(false);
    }
  };
  const C = async s => {
    m(false);
    try {
      S(true);
      const {
        data: n
      } = await u.post("/api/job/create/translate-volumes", {
        volumes: [o.id],
        language: s
      });
      l(`/job/${n.id}`);
    } catch (n) {
      i.error(j(n));
    } finally {
      S(false);
    }
  };
  const M = [{
    id: "make-artifact",
    icon: t.jsx(q, {}),
    title: "Make Artifact",
    description: "Generate an e-book for this volume",
    loading: A,
    onClick: () => p(true)
  }, {
    id: "download-volume",
    icon: t.jsx(I, {}),
    title: "Fetch Volume",
    description: "Fetch the chapters in this volume",
    loading: V,
    onClick: d
  }, {
    id: "read-volume",
    icon: t.jsx(O, {}),
    title: "Read Volume",
    description: "Open this volume in the reader",
    loading: $,
    onClick: w
  }, {
    id: "translate-volume",
    icon: t.jsx(et, {}),
    title: "Translate Volume",
    description: "Translate this volume to a chosen language",
    loading: c,
    onClick: () => m(true)
  }];
  return t.jsxs(t.Fragment, {
    children: [f, t.jsx(H, {
      icon: t.jsx(tt, {}),
      title: "Volume Actions",
      subtitle: "Generate an e-book, download, or start reading this volume",
      actions: M,
      pinnedIds: r,
      onTogglePin: s => v(b.action.togglePinnedVolumeAction(s))
    }), t.jsx(U, {
      language: e,
      volumeTitle: o.title,
      open: h,
      onClose: () => p(false),
      onSelect: R
    }), t.jsx(F, {
      open: g,
      title: "Translate Volume",
      onSelect: C,
      onClose: () => m(false)
    })]
  });
};
const Vt = () => {
  const {
    id: o,
    language: e
  } = E();
  const {
    lg: l
  } = W.useBreakpoint();
  const {
    loading: v,
    error: i,
    volume: f,
    novel: r,
    artifacts: h,
    history: p,
    refresh: g
  } = at(o, e);
  a.useEffect(() => {
    if (r) {
      B.dispatch(N.action.addNovelUrl(r.url));
    }
  }, [r]);
  if (v) {
    return t.jsx(_, {});
  }
  if (i || !f || !r) {
    return t.jsx(D, {
      error: i,
      title: "Failed to load volume details",
      onRetry: g
    });
  }
  const m = `/novel/${r.slug || r.id}${e ? `/${e}` : ""}`;
  return t.jsxs(X, {
    vertical: true,
    size: l ? "large" : "small",
    style: {
      width: "100%",
      paddingBottom: l ? 0 : 50
    },
    children: [t.jsx(P, {
      to: m,
      children: t.jsx(Y, {
        type: "text",
        size: "small",
        icon: t.jsx(Z, {}),
        children: "Back to Novel"
      })
    }), t.jsx(G, {
      novel: r,
      withPageLink: true,
      pageLink: m,
      hideActions: true
    }), t.jsx(st, {
      volume: f,
      language: e
    }), t.jsx(z, {
      volume: f,
      history: p,
      language: e
    }), t.jsx(T, {
      artifacts: h
    })]
  });
};
export { Vt as VolumeDetailsPage };