const m = ["utm_", "itm_", "pk_", "piwik_", "mtm_", "hsa_", "_hs", "__hs", "elq", "oly_", "vero_"];
const d = new Set(["__s", "cmpid", "dclid", "fbclid", "ga_campaign", "ga_content", "ga_medium", "ga_place", "ga_source", "ga_term", "gbraid", "gclid", "gclsrc", "hsctatracking", "igshid", "int_campaign", "int_cmp_creative", "int_cmp_id", "int_cmp_name", "int_content", "int_medium", "int_source", "mbid", "mc_cid", "mc_eid", "mkt_tok", "msclkid", "ncid", "rdt_cid", "srsltid", "ttclid", "twclid", "wbraid", "yclid"]);
const l = {
  "wattpad.com": ["wp_page", "wp_uname", "wp_originator"]
};
const p = (i, t) => {
  const e = i.toLowerCase();
  if (d.has(e) || m.some(n => e.startsWith(n))) {
    return true;
  } else {
    return Object.entries(l).some(([n, c]) => (t === n || t.endsWith(`.${n}`)) && c.includes(e));
  }
};
const g = i => {
  const t = i.split("=", 1)[0].replace(/\+/g, " ");
  try {
    return decodeURIComponent(t);
  } catch {
    return t;
  }
};
function h(i) {
  const t = i.replace(/[\n\r\t ]+/g, "");
  const e = t.indexOf("?");
  if (e < 0) {
    return t;
  }
  let n;
  try {
    n = new URL(t).hostname.toLowerCase();
  } catch {
    return t;
  }
  const c = t.indexOf("#", e);
  const a = t.slice(0, e);
  const s = c < 0 ? "" : t.slice(c);
  const o = t.slice(e + 1, c < 0 ? undefined : c).split("&").filter(Boolean);
  const r = o.filter(_ => !p(g(_), n));
  if (r.length === o.length) {
    return t;
  } else if (r.length) {
    return `${a}?${r.join("&")}${s}`;
  } else {
    return `${a}${s}`;
  }
}
export { h as c };