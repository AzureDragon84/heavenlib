import { a as g, S as s } from "./isSymbol-C7jn4vLP.js";
function l(r, n) {
  for (var t = -1, i = r == null ? 0 : r.length, o = Array(i); ++t < i;) {
    o[t] = n(r[t], t, r);
  }
  return o;
}
var u = Array.isArray;
var e = s ? s.prototype : undefined;
var f = e ? e.toString : undefined;
function y(r) {
  if (typeof r == "string") {
    return r;
  }
  if (u(r)) {
    return l(r, y) + "";
  }
  if (g(r)) {
    if (f) {
      return f.call(r);
    } else {
      return "";
    }
  }
  var n = r + "";
  if (n == "0" && 1 / r == -Infinity) {
    return "-0";
  } else {
    return n;
  }
}
function m(r) {
  if (r == null) {
    return "";
  } else {
    return y(r);
  }
}
export { u as i, m as t };