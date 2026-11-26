import { t as x } from "./toString-CyGcNvj-.js";
function I(u, r, e) {
  var a = -1;
  var f = u.length;
  if (r < 0) {
    r = -r > f ? 0 : f + r;
  }
  e = e > f ? f : e;
  if (e < 0) {
    e += f;
  }
  f = r > e ? 0 : e - r >>> 0;
  r >>>= 0;
  var n = Array(f);
  for (; ++a < f;) {
    n[a] = u[a + r];
  }
  return n;
}
function T(u, r, e) {
  var a = u.length;
  e = e === undefined ? a : e;
  if (!r && e >= a) {
    return u;
  } else {
    return I(u, r, e);
  }
}
var W = "\\ud800-\\udfff";
var w = "\\u0300-\\u036f";
var y = "\\ufe20-\\ufe2f";
var D = "\\u20d0-\\u20ff";
var H = w + y + D;
var N = "\\ufe0e\\ufe0f";
var J = "\\u200d";
var V = RegExp("[" + J + W + H + N + "]");
function g(u) {
  return V.test(u);
}
function F(u) {
  return u.split("");
}
var l = "\\ud800-\\udfff";
var G = "\\u0300-\\u036f";
var P = "\\ufe20-\\ufe2f";
var Y = "\\u20d0-\\u20ff";
var q = G + P + Y;
var B = "\\ufe0e\\ufe0f";
var _ = "[" + l + "]";
var d = "[" + q + "]";
var s = "\\ud83c[\\udffb-\\udfff]";
var K = "(?:" + d + "|" + s + ")";
var R = "[^" + l + "]";
var p = "(?:\\ud83c[\\udde6-\\uddff]){2}";
var m = "[\\ud800-\\udbff][\\udc00-\\udfff]";
var Q = "\\u200d";
var A = K + "?";
var C = "[" + B + "]?";
var X = "(?:" + Q + "(?:" + [R, p, m].join("|") + ")" + C + A + ")*";
var u0 = C + A + X;
var r0 = "(?:" + [R + d + "?", d, p, m, _].join("|") + ")";
var e0 = RegExp(s + "(?=" + s + ")|" + r0 + u0, "g");
function f0(u) {
  return u.match(e0) || [];
}
function a0(u) {
  if (g(u)) {
    return f0(u);
  } else {
    return F(u);
  }
}
function o0(u) {
  return function (r) {
    r = x(r);
    var e = g(r) ? a0(r) : undefined;
    var a = e ? e[0] : r.charAt(0);
    var f = e ? T(e, 1).join("") : r.slice(1);
    return a[u]() + f;
  };
}
var n0 = o0("toUpperCase");
function d0(u, r, e, a) {
  for (var f = -1, n = u == null ? 0 : u.length; ++f < n;) {
    e = r(e, u[f], f, u);
  }
  return e;
}
function s0(u) {
  return function (r) {
    if (u == null) {
      return undefined;
    } else {
      return u[r];
    }
  };
}
var x0 = {
  À: "A",
  Á: "A",
  Â: "A",
  Ã: "A",
  Ä: "A",
  Å: "A",
  à: "a",
  á: "a",
  â: "a",
  ã: "a",
  ä: "a",
  å: "a",
  Ç: "C",
  ç: "c",
  Ð: "D",
  ð: "d",
  È: "E",
  É: "E",
  Ê: "E",
  Ë: "E",
  è: "e",
  é: "e",
  ê: "e",
  ë: "e",
  Ì: "I",
  Í: "I",
  Î: "I",
  Ï: "I",
  ì: "i",
  í: "i",
  î: "i",
  ï: "i",
  Ñ: "N",
  ñ: "n",
  Ò: "O",
  Ó: "O",
  Ô: "O",
  Õ: "O",
  Ö: "O",
  Ø: "O",
  ò: "o",
  ó: "o",
  ô: "o",
  õ: "o",
  ö: "o",
  ø: "o",
  Ù: "U",
  Ú: "U",
  Û: "U",
  Ü: "U",
  ù: "u",
  ú: "u",
  û: "u",
  ü: "u",
  Ý: "Y",
  ý: "y",
  ÿ: "y",
  Æ: "Ae",
  æ: "ae",
  Þ: "Th",
  þ: "th",
  ß: "ss",
  Ā: "A",
  Ă: "A",
  Ą: "A",
  ā: "a",
  ă: "a",
  ą: "a",
  Ć: "C",
  Ĉ: "C",
  Ċ: "C",
  Č: "C",
  ć: "c",
  ĉ: "c",
  ċ: "c",
  č: "c",
  Ď: "D",
  Đ: "D",
  ď: "d",
  đ: "d",
  Ē: "E",
  Ĕ: "E",
  Ė: "E",
  Ę: "E",
  Ě: "E",
  ē: "e",
  ĕ: "e",
  ė: "e",
  ę: "e",
  ě: "e",
  Ĝ: "G",
  Ğ: "G",
  Ġ: "G",
  Ģ: "G",
  ĝ: "g",
  ğ: "g",
  ġ: "g",
  ģ: "g",
  Ĥ: "H",
  Ħ: "H",
  ĥ: "h",
  ħ: "h",
  Ĩ: "I",
  Ī: "I",
  Ĭ: "I",
  Į: "I",
  İ: "I",
  ĩ: "i",
  ī: "i",
  ĭ: "i",
  į: "i",
  ı: "i",
  Ĵ: "J",
  ĵ: "j",
  Ķ: "K",
  ķ: "k",
  ĸ: "k",
  Ĺ: "L",
  Ļ: "L",
  Ľ: "L",
  Ŀ: "L",
  Ł: "L",
  ĺ: "l",
  ļ: "l",
  ľ: "l",
  ŀ: "l",
  ł: "l",
  Ń: "N",
  Ņ: "N",
  Ň: "N",
  Ŋ: "N",
  ń: "n",
  ņ: "n",
  ň: "n",
  ŋ: "n",
  Ō: "O",
  Ŏ: "O",
  Ő: "O",
  ō: "o",
  ŏ: "o",
  ő: "o",
  Ŕ: "R",
  Ŗ: "R",
  Ř: "R",
  ŕ: "r",
  ŗ: "r",
  ř: "r",
  Ś: "S",
  Ŝ: "S",
  Ş: "S",
  Š: "S",
  ś: "s",
  ŝ: "s",
  ş: "s",
  š: "s",
  Ţ: "T",
  Ť: "T",
  Ŧ: "T",
  ţ: "t",
  ť: "t",
  ŧ: "t",
  Ũ: "U",
  Ū: "U",
  Ŭ: "U",
  Ů: "U",
  Ű: "U",
  Ų: "U",
  ũ: "u",
  ū: "u",
  ŭ: "u",
  ů: "u",
  ű: "u",
  ų: "u",
  Ŵ: "W",
  ŵ: "w",
  Ŷ: "Y",
  ŷ: "y",
  Ÿ: "Y",
  Ź: "Z",
  Ż: "Z",
  Ž: "Z",
  ź: "z",
  ż: "z",
  ž: "z",
  Ĳ: "IJ",
  ĳ: "ij",
  Œ: "Oe",
  œ: "oe",
  ŉ: "'n",
  ſ: "s"
};
var c0 = s0(x0);
var i0 = /[\xc0-\xd6\xd8-\xf6\xf8-\xff\u0100-\u017f]/g;
var t0 = "\\u0300-\\u036f";
var b0 = "\\ufe20-\\ufe2f";
var g0 = "\\u20d0-\\u20ff";
var l0 = t0 + b0 + g0;
var R0 = "[" + l0 + "]";
var p0 = RegExp(R0, "g");
function m0(u) {
  u = x(u);
  return u && u.replace(i0, c0).replace(p0, "");
}
var A0 = /[^\x00-\x2f\x3a-\x40\x5b-\x60\x7b-\x7f]+/g;
function C0(u) {
  return u.match(A0) || [];
}
var $0 = /[a-z][A-Z]|[A-Z]{2}[a-z]|[0-9][a-zA-Z]|[a-zA-Z][0-9]|[^a-zA-Z0-9 ]/;
function v0(u) {
  return $0.test(u);
}
var $ = "\\ud800-\\udfff";
var h0 = "\\u0300-\\u036f";
var O0 = "\\ufe20-\\ufe2f";
var U0 = "\\u20d0-\\u20ff";
var S0 = h0 + O0 + U0;
var v = "\\u2700-\\u27bf";
var h = "a-z\\xdf-\\xf6\\xf8-\\xff";
var M0 = "\\xac\\xb1\\xd7\\xf7";
var E0 = "\\x00-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\xbf";
var L0 = "\\u2000-\\u206f";
var k0 = " \\t\\x0b\\f\\xa0\\ufeff\\n\\r\\u2028\\u2029\\u1680\\u180e\\u2000\\u2001\\u2002\\u2003\\u2004\\u2005\\u2006\\u2007\\u2008\\u2009\\u200a\\u202f\\u205f\\u3000";
var O = "A-Z\\xc0-\\xd6\\xd8-\\xde";
var Z0 = "\\ufe0e\\ufe0f";
var U = M0 + E0 + L0 + k0;
var S = "['’]";
var c = "[" + U + "]";
var z0 = "[" + S0 + "]";
var M = "\\d+";
var j0 = "[" + v + "]";
var E = "[" + h + "]";
var L = "[^" + $ + U + M + v + h + O + "]";
var I0 = "\\ud83c[\\udffb-\\udfff]";
var T0 = "(?:" + z0 + "|" + I0 + ")";
var W0 = "[^" + $ + "]";
var k = "(?:\\ud83c[\\udde6-\\uddff]){2}";
var Z = "[\\ud800-\\udbff][\\udc00-\\udfff]";
var o = "[" + O + "]";
var w0 = "\\u200d";
var i = "(?:" + E + "|" + L + ")";
var y0 = "(?:" + o + "|" + L + ")";
var t = "(?:" + S + "(?:d|ll|m|re|s|t|ve))?";
var b = "(?:" + S + "(?:D|LL|M|RE|S|T|VE))?";
var z = T0 + "?";
var j = "[" + Z0 + "]?";
var D0 = "(?:" + w0 + "(?:" + [W0, k, Z].join("|") + ")" + j + z + ")*";
var H0 = "\\d*(?:1st|2nd|3rd|(?![123])\\dth)(?=\\b|[A-Z_])";
var N0 = "\\d*(?:1ST|2ND|3RD|(?![123])\\dTH)(?=\\b|[a-z_])";
var J0 = j + z + D0;
var V0 = "(?:" + [j0, k, Z].join("|") + ")" + J0;
var F0 = RegExp([o + "?" + E + "+" + t + "(?=" + [c, o, "$"].join("|") + ")", y0 + "+" + b + "(?=" + [c, o + i, "$"].join("|") + ")", o + "?" + i + "+" + t, o + "+" + b, N0, H0, M, V0].join("|"), "g");
function G0(u) {
  return u.match(F0) || [];
}
function P0(u, r, e) {
  u = x(u);
  r = r;
  if (r === undefined) {
    if (v0(u)) {
      return G0(u);
    } else {
      return C0(u);
    }
  } else {
    return u.match(r) || [];
  }
}
var Y0 = "['’]";
var q0 = RegExp(Y0, "g");
function B0(u) {
  return function (r) {
    return d0(P0(m0(r).replace(q0, "")), u, "");
  };
}
var K0 = B0(function (u, r, e) {
  return u + (e ? " " : "") + n0(r);
});
export { K0 as s };