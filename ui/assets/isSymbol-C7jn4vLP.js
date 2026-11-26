var f = typeof global == "object" && global && global.Object === Object && global;
var l = typeof self == "object" && self && self.Object === Object && self;
var g = f || l || Function("return this")();
var r = g.Symbol;
var n = Object.prototype;
var s = n.hasOwnProperty;
var j = n.toString;
var e = r ? r.toStringTag : undefined;
function y(t) {
  var a = s.call(t, e);
  var i = t[e];
  try {
    t[e] = undefined;
    var b = true;
  } catch {}
  var c = j.call(t);
  if (b) {
    if (a) {
      t[e] = i;
    } else {
      delete t[e];
    }
  }
  return c;
}
var S = Object.prototype;
var T = S.toString;
function d(t) {
  return T.call(t);
}
var O = "[object Null]";
var u = "[object Undefined]";
var o = r ? r.toStringTag : undefined;
function p(t) {
  if (t == null) {
    if (t === undefined) {
      return u;
    } else {
      return O;
    }
  } else if (o && o in Object(t)) {
    return y(t);
  } else {
    return d(t);
  }
}
function m(t) {
  return t != null && typeof t == "object";
}
var v = "[object Symbol]";
function w(t) {
  return typeof t == "symbol" || m(t) && p(t) == v;
}
export { r as S, w as a, p as b, f, m as i, g as r };