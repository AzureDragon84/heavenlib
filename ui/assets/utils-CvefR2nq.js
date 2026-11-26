function m(n) {
  if (!n || n.length !== 2) {
    return "Any";
  } else {
    return new Intl.DisplayNames(["en"], {
      type: "language"
    }).of(n) || "";
  }
}
function _(n, s) {
  const {
    language: l,
    search: i,
    features: o,
    sortBy: f,
    sortOrder: d
  } = s;
  let a = [...n];
  for (const e of a) {
    e.is_disabled;
    e.total_novels > 0;
  }
  const u = i == null ? undefined : i.trim().toLowerCase();
  a = a.filter(e => (s.tab !== "active" || !e.is_disabled) && (s.tab !== "disabled" || !!e.is_disabled) && (s.tab !== "used" || !e.is_disabled && e.total_novels !== 0) && (!l || e.language === l) && (!u || !!e.domain.toLowerCase().includes(u)) && (!o.has_manga || !!e.has_manga) && (!o.has_mtl || !!e.has_mtl) && (!o.can_search || !!e.can_search) && (!o.can_login || !!e.can_login));
  if (f) {
    a = [...a].sort((e, r) => {
      let t;
      switch (f) {
        case "domain":
          t = e.domain.localeCompare(r.domain);
          break;
        case "total_novels":
          t = (e.total_novels ?? 0) - (r.total_novels ?? 0);
          break;
        case "total_commits":
          t = (e.total_commits ?? 0) - (r.total_commits ?? 0);
          break;
        case "version":
          t = (e.version ?? 0) - (r.version ?? 0);
          break;
        default:
          return 0;
      }
      if (d === "desc") {
        return -t;
      } else {
        return t;
      }
    });
  }
  return a;
}
export { _ as f, m as g };