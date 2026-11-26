import { d as n } from "./debounce-cirle_-O.js";
import { i as l } from "./isObject-C3e4t58V.js";
var g = "Expected a function";
function u(t, a, r) {
  var i = true;
  var e = true;
  if (typeof t != "function") {
    throw new TypeError(g);
  }
  if (l(r)) {
    i = "leading" in r ? !!r.leading : i;
    e = "trailing" in r ? !!r.trailing : e;
  }
  return n(t, a, {
    leading: i,
    maxWait: a,
    trailing: e
  });
}
export { u as t };