var Ht = Object.defineProperty;
var Dt = c => {
  throw TypeError(c);
};
var Pt = (c, e, i) => e in c ? Ht(c, e, {
  enumerable: true,
  configurable: true,
  writable: true,
  value: i
}) : c[e] = i;
var A = (c, e, i) => Pt(c, typeof e != "symbol" ? e + "" : e, i);
var Tt = (c, e, i) => e.has(c) || Dt("Cannot " + i);
var t = (c, e, i) => {
  Tt(c, e, "read from private field");
  if (i) {
    return i.call(c);
  } else {
    return e.get(c);
  }
};
var g = (c, e, i) => e.has(c) ? Dt("Cannot add the same private member more than once") : e instanceof WeakSet ? e.add(c) : e.set(c, i);
var u = (c, e, i, s) => {
  Tt(c, e, "write to private field");
  if (s) {
    s.call(c, i);
  } else {
    e.set(c, i);
  }
  return i;
};
var n = (c, e, i) => {
  Tt(c, e, "access private method");
  return i;
};
var bt = (c, e, i, s) => ({
  set _(o) {
    u(c, e, o, i);
  },
  get _() {
    return t(c, e, s);
  }
});
var Bt = typeof performance == "object" && performance && typeof performance.now == "function" ? performance : Date;
var Mt = new Set();
var zt = typeof process == "object" && process ? process : {};
var It = (c, e, i, s) => {
  if (typeof zt.emitWarning == "function") {
    zt.emitWarning(c, e, i, s);
  } else {
    console.error(`[${i}] ${e}: ${c}`);
  }
};
var Ft = globalThis.AbortController;
var Lt = globalThis.AbortSignal;
var Gt;
if (typeof Ft === "undefined") {
  Lt = class {
    constructor() {
      A(this, "onabort");
      A(this, "_onabort", []);
      A(this, "reason");
      A(this, "aborted", false);
    }
    addEventListener(i, s) {
      this._onabort.push(s);
    }
  };
  Ft = class {
    constructor() {
      A(this, "signal", new Lt());
      e();
    }
    abort(i) {
      var s;
      var o;
      if (!this.signal.aborted) {
        this.signal.reason = i;
        this.signal.aborted = true;
        for (let l of this.signal._onabort) {
          l(i);
        }
        if ((o = (s = this.signal).onabort) != null) {
          o.call(s, i);
        }
      }
    }
  };
  let c = ((Gt = zt.env) == null ? undefined : Gt.LRU_CACHE_IGNORE_AC_WARNING) !== "1";
  let e = () => {
    if (c) {
      c = false;
      It("AbortController is not defined. If using lru-cache in node 14, load an AbortController polyfill from the `node-abort-controller` package. A minimal polyfill is provided for use by LRUCache.fetch(), but it should not be relied upon in other contexts (eg, passing it to other APIs that use AbortController/AbortSignal might have undesirable effects). You may disable this with LRU_CACHE_IGNORE_AC_WARNING=1 in the env.", "NO_ABORT_CONTROLLER", "ENOTSUP", e);
    }
  };
}
var $t = c => !Mt.has(c);
var et = c => c && c === Math.floor(c) && c > 0 && isFinite(c);
var Nt = c => et(c) ? c <= Math.pow(2, 8) ? Uint8Array : c <= Math.pow(2, 16) ? Uint16Array : c <= Math.pow(2, 32) ? Uint32Array : c <= Number.MAX_SAFE_INTEGER ? yt : null : null;
var yt = class extends Array {
  constructor(c) {
    super(c);
    this.fill(0);
  }
};
var Q;
var ft;
Q = class {
  constructor(e, i) {
    A(this, "heap");
    A(this, "length");
    if (!t(Q, ft)) {
      throw new TypeError("instantiate Stack using Stack.create(n)");
    }
    this.heap = new i(e);
    this.length = 0;
  }
  static create(e) {
    let i = Nt(e);
    if (!i) {
      return [];
    }
    u(Q, ft, true);
    let s = new Q(e, i);
    u(Q, ft, false);
    return s;
  }
  push(e) {
    this.heap[this.length++] = e;
  }
  pop() {
    return this.heap[--this.length];
  }
};
ft = new WeakMap();
g(Q, ft, false);
var Vt = Q;
var Ut;
var jt;
var k;
var U;
var H;
var rt;
var P;
var ct;
var dt;
var B;
var T;
var $;
var E;
var y;
var d;
var W;
var j;
var R;
var x;
var V;
var C;
var q;
var X;
var M;
var I;
var Y;
var ot;
var D;
var gt;
var r;
var xt;
var lt;
var Z;
var mt;
var N;
var kt;
var nt;
var pt;
var _t;
var it;
var st;
var Ct;
var At;
var Ot;
var b;
var Rt;
var St;
var ht;
var Wt;
var wt;
wt = class {
  constructor(e) {
    g(this, r);
    g(this, k);
    g(this, U);
    g(this, H);
    g(this, rt);
    g(this, P);
    g(this, ct);
    g(this, dt);
    g(this, B);
    A(this, "ttl");
    A(this, "ttlResolution");
    A(this, "ttlAutopurge");
    A(this, "updateAgeOnGet");
    A(this, "updateAgeOnHas");
    A(this, "allowStale");
    A(this, "noDisposeOnSet");
    A(this, "noUpdateTTL");
    A(this, "maxEntrySize");
    A(this, "sizeCalculation");
    A(this, "noDeleteOnFetchRejection");
    A(this, "noDeleteOnStaleGet");
    A(this, "allowStaleOnFetchAbort");
    A(this, "allowStaleOnFetchRejection");
    A(this, "ignoreFetchAbort");
    g(this, T);
    g(this, $);
    g(this, E);
    g(this, y);
    g(this, d);
    g(this, W);
    g(this, j);
    g(this, R);
    g(this, x);
    g(this, V);
    g(this, C);
    g(this, q);
    g(this, X);
    g(this, M);
    g(this, I);
    g(this, Y);
    g(this, ot);
    g(this, D);
    g(this, gt);
    g(this, lt, () => {});
    g(this, Z, () => {});
    g(this, mt, () => {});
    g(this, N, () => false);
    g(this, nt, e => {});
    g(this, pt, (e, i, s) => {});
    g(this, _t, (e, i, s, o) => {
      if (s || o) {
        throw new TypeError("cannot set size without setting maxSize or maxEntrySize on cache");
      }
      return 0;
    });
    A(this, Ut, "LRUCache");
    let {
      max: i = 0,
      ttl: s,
      ttlResolution: o = 1,
      ttlAutopurge: l,
      updateAgeOnGet: h,
      updateAgeOnHas: a,
      allowStale: f,
      dispose: m,
      onInsert: p,
      disposeAfter: v,
      noDisposeOnSet: J,
      noUpdateTTL: L,
      maxSize: K = 0,
      maxEntrySize: O = 0,
      sizeCalculation: G,
      fetchMethod: w,
      memoMethod: z,
      noDeleteOnFetchRejection: S,
      noDeleteOnStaleGet: _,
      allowStaleOnFetchRejection: F,
      allowStaleOnFetchAbort: vt,
      ignoreFetchAbort: at,
      perf: tt
    } = e;
    if (tt !== undefined && typeof (tt == null ? undefined : tt.now) != "function") {
      throw new TypeError("perf option must have a now() method if specified");
    }
    u(this, B, tt ?? Bt);
    if (i !== 0 && !et(i)) {
      throw new TypeError("max option must be a nonnegative integer");
    }
    let ut = i ? Nt(i) : Array;
    if (!ut) {
      throw new Error("invalid max value: " + i);
    }
    u(this, k, i);
    u(this, U, K);
    this.maxEntrySize = O || t(this, U);
    this.sizeCalculation = G;
    if (this.sizeCalculation) {
      if (!t(this, U) && !this.maxEntrySize) {
        throw new TypeError("cannot set sizeCalculation without setting maxSize or maxEntrySize");
      }
      if (typeof this.sizeCalculation != "function") {
        throw new TypeError("sizeCalculation set to non-function");
      }
    }
    if (z !== undefined && typeof z != "function") {
      throw new TypeError("memoMethod must be a function if defined");
    }
    u(this, dt, z);
    if (w !== undefined && typeof w != "function") {
      throw new TypeError("fetchMethod must be a function if specified");
    }
    u(this, ct, w);
    u(this, ot, !!w);
    u(this, E, new Map());
    u(this, y, new Array(i).fill(undefined));
    u(this, d, new Array(i).fill(undefined));
    u(this, W, new ut(i));
    u(this, j, new ut(i));
    u(this, R, 0);
    u(this, x, 0);
    u(this, V, Vt.create(i));
    u(this, T, 0);
    u(this, $, 0);
    if (typeof m == "function") {
      u(this, H, m);
    }
    if (typeof p == "function") {
      u(this, rt, p);
    }
    if (typeof v == "function") {
      u(this, P, v);
      u(this, C, []);
    } else {
      u(this, P, undefined);
      u(this, C, undefined);
    }
    u(this, Y, !!t(this, H));
    u(this, gt, !!t(this, rt));
    u(this, D, !!t(this, P));
    this.noDisposeOnSet = !!J;
    this.noUpdateTTL = !!L;
    this.noDeleteOnFetchRejection = !!S;
    this.allowStaleOnFetchRejection = !!F;
    this.allowStaleOnFetchAbort = !!vt;
    this.ignoreFetchAbort = !!at;
    if (this.maxEntrySize !== 0) {
      if (t(this, U) !== 0 && !et(t(this, U))) {
        throw new TypeError("maxSize must be a positive integer if specified");
      }
      if (!et(this.maxEntrySize)) {
        throw new TypeError("maxEntrySize must be a positive integer if specified");
      }
      n(this, r, kt).call(this);
    }
    this.allowStale = !!f;
    this.noDeleteOnStaleGet = !!_;
    this.updateAgeOnGet = !!h;
    this.updateAgeOnHas = !!a;
    this.ttlResolution = et(o) || o === 0 ? o : 1;
    this.ttlAutopurge = !!l;
    this.ttl = s || 0;
    if (this.ttl) {
      if (!et(this.ttl)) {
        throw new TypeError("ttl must be a positive integer if specified");
      }
      n(this, r, xt).call(this);
    }
    if (t(this, k) === 0 && this.ttl === 0 && t(this, U) === 0) {
      throw new TypeError("At least one of max, maxSize, or ttl is required");
    }
    if (!this.ttlAutopurge && !t(this, k) && !t(this, U)) {
      let Et = "LRU_CACHE_UNBOUNDED";
      if ($t(Et)) {
        Mt.add(Et);
        It("TTL caching without ttlAutopurge, max, or maxSize can result in unbounded memory consumption.", "UnboundedCacheWarning", Et, wt);
      }
    }
  }
  get perf() {
    return t(this, B);
  }
  static unsafeExposeInternals(e) {
    return {
      starts: t(e, X),
      ttls: t(e, M),
      autopurgeTimers: t(e, I),
      sizes: t(e, q),
      keyMap: t(e, E),
      keyList: t(e, y),
      valList: t(e, d),
      next: t(e, W),
      prev: t(e, j),
      get head() {
        return t(e, R);
      },
      get tail() {
        return t(e, x);
      },
      free: t(e, V),
      isBackgroundFetch: i => {
        var s;
        return n(s = e, r, b).call(s, i);
      },
      backgroundFetch: (i, s, o, l) => {
        var h;
        return n(h = e, r, Ot).call(h, i, s, o, l);
      },
      moveToTail: i => {
        var s;
        return n(s = e, r, St).call(s, i);
      },
      indexes: i => {
        var s;
        return n(s = e, r, it).call(s, i);
      },
      rindexes: i => {
        var s;
        return n(s = e, r, st).call(s, i);
      },
      isStale: i => {
        var s;
        return t(s = e, N).call(s, i);
      }
    };
  }
  get max() {
    return t(this, k);
  }
  get maxSize() {
    return t(this, U);
  }
  get calculatedSize() {
    return t(this, $);
  }
  get size() {
    return t(this, T);
  }
  get fetchMethod() {
    return t(this, ct);
  }
  get memoMethod() {
    return t(this, dt);
  }
  get dispose() {
    return t(this, H);
  }
  get onInsert() {
    return t(this, rt);
  }
  get disposeAfter() {
    return t(this, P);
  }
  getRemainingTTL(e) {
    if (t(this, E).has(e)) {
      return Infinity;
    } else {
      return 0;
    }
  }
  *entries() {
    for (let e of n(this, r, it).call(this)) {
      if (t(this, d)[e] !== undefined && t(this, y)[e] !== undefined && !n(this, r, b).call(this, t(this, d)[e])) {
        yield [t(this, y)[e], t(this, d)[e]];
      }
    }
  }
  *rentries() {
    for (let e of n(this, r, st).call(this)) {
      if (t(this, d)[e] !== undefined && t(this, y)[e] !== undefined && !n(this, r, b).call(this, t(this, d)[e])) {
        yield [t(this, y)[e], t(this, d)[e]];
      }
    }
  }
  *keys() {
    for (let e of n(this, r, it).call(this)) {
      let i = t(this, y)[e];
      if (i !== undefined && !n(this, r, b).call(this, t(this, d)[e])) {
        yield i;
      }
    }
  }
  *rkeys() {
    for (let e of n(this, r, st).call(this)) {
      let i = t(this, y)[e];
      if (i !== undefined && !n(this, r, b).call(this, t(this, d)[e])) {
        yield i;
      }
    }
  }
  *values() {
    for (let e of n(this, r, it).call(this)) {
      if (t(this, d)[e] !== undefined && !n(this, r, b).call(this, t(this, d)[e])) {
        yield t(this, d)[e];
      }
    }
  }
  *rvalues() {
    for (let e of n(this, r, st).call(this)) {
      if (t(this, d)[e] !== undefined && !n(this, r, b).call(this, t(this, d)[e])) {
        yield t(this, d)[e];
      }
    }
  }
  [(jt = Symbol.iterator, Ut = Symbol.toStringTag, jt)]() {
    return this.entries();
  }
  find(e, i = {}) {
    for (let s of n(this, r, it).call(this)) {
      let o = t(this, d)[s];
      let l = n(this, r, b).call(this, o) ? o.__staleWhileFetching : o;
      if (l !== undefined && e(l, t(this, y)[s], this)) {
        return this.get(t(this, y)[s], i);
      }
    }
  }
  forEach(e, i = this) {
    for (let s of n(this, r, it).call(this)) {
      let o = t(this, d)[s];
      let l = n(this, r, b).call(this, o) ? o.__staleWhileFetching : o;
      if (l !== undefined) {
        e.call(i, l, t(this, y)[s], this);
      }
    }
  }
  rforEach(e, i = this) {
    for (let s of n(this, r, st).call(this)) {
      let o = t(this, d)[s];
      let l = n(this, r, b).call(this, o) ? o.__staleWhileFetching : o;
      if (l !== undefined) {
        e.call(i, l, t(this, y)[s], this);
      }
    }
  }
  purgeStale() {
    let e = false;
    for (let i of n(this, r, st).call(this, {
      allowStale: true
    })) {
      if (t(this, N).call(this, i)) {
        n(this, r, ht).call(this, t(this, y)[i], "expire");
        e = true;
      }
    }
    return e;
  }
  info(e) {
    let i = t(this, E).get(e);
    if (i === undefined) {
      return;
    }
    let s = t(this, d)[i];
    let o = n(this, r, b).call(this, s) ? s.__staleWhileFetching : s;
    if (o === undefined) {
      return;
    }
    let l = {
      value: o
    };
    if (t(this, M) && t(this, X)) {
      let h = t(this, M)[i];
      let a = t(this, X)[i];
      if (h && a) {
        let f = h - (t(this, B).now() - a);
        l.ttl = f;
        l.start = Date.now();
      }
    }
    if (t(this, q)) {
      l.size = t(this, q)[i];
    }
    return l;
  }
  dump() {
    let e = [];
    for (let i of n(this, r, it).call(this, {
      allowStale: true
    })) {
      let s = t(this, y)[i];
      let o = t(this, d)[i];
      let l = n(this, r, b).call(this, o) ? o.__staleWhileFetching : o;
      if (l === undefined || s === undefined) {
        continue;
      }
      let h = {
        value: l
      };
      if (t(this, M) && t(this, X)) {
        h.ttl = t(this, M)[i];
        let a = t(this, B).now() - t(this, X)[i];
        h.start = Math.floor(Date.now() - a);
      }
      if (t(this, q)) {
        h.size = t(this, q)[i];
      }
      e.unshift([s, h]);
    }
    return e;
  }
  load(e) {
    this.clear();
    for (let [i, s] of e) {
      if (s.start) {
        let o = Date.now() - s.start;
        s.start = t(this, B).now() - o;
      }
      this.set(i, s.value, s);
    }
  }
  set(e, i, s = {}) {
    var J;
    var L;
    var K;
    var O;
    var G;
    var w;
    var z;
    if (i === undefined) {
      this.delete(e);
      return this;
    }
    let {
      ttl: o = this.ttl,
      start: l,
      noDisposeOnSet: h = this.noDisposeOnSet,
      sizeCalculation: a = this.sizeCalculation,
      status: f
    } = s;
    let {
      noUpdateTTL: m = this.noUpdateTTL
    } = s;
    let p = t(this, _t).call(this, e, i, s.size || 0, a);
    if (this.maxEntrySize && p > this.maxEntrySize) {
      if (f) {
        f.set = "miss";
        f.maxEntrySizeExceeded = true;
      }
      n(this, r, ht).call(this, e, "set");
      return this;
    }
    let v = t(this, T) === 0 ? undefined : t(this, E).get(e);
    if (v === undefined) {
      v = t(this, T) === 0 ? t(this, x) : t(this, V).length !== 0 ? t(this, V).pop() : t(this, T) === t(this, k) ? n(this, r, At).call(this, false) : t(this, T);
      t(this, y)[v] = e;
      t(this, d)[v] = i;
      t(this, E).set(e, v);
      t(this, W)[t(this, x)] = v;
      t(this, j)[v] = t(this, x);
      u(this, x, v);
      bt(this, T)._++;
      t(this, pt).call(this, v, p, f);
      if (f) {
        f.set = "add";
      }
      m = false;
      if (t(this, gt)) {
        if ((J = t(this, rt)) != null) {
          J.call(this, i, e, "add");
        }
      }
    } else {
      n(this, r, St).call(this, v);
      let S = t(this, d)[v];
      if (i !== S) {
        if (t(this, ot) && n(this, r, b).call(this, S)) {
          S.__abortController.abort(new Error("replaced"));
          let {
            __staleWhileFetching: _
          } = S;
          if (_ !== undefined && !h) {
            if (t(this, Y)) {
              if ((L = t(this, H)) != null) {
                L.call(this, _, e, "set");
              }
            }
            if (t(this, D)) {
              if ((K = t(this, C)) != null) {
                K.push([_, e, "set"]);
              }
            }
          }
        } else if (!h) {
          if (t(this, Y)) {
            if ((O = t(this, H)) != null) {
              O.call(this, S, e, "set");
            }
          }
          if (t(this, D)) {
            if ((G = t(this, C)) != null) {
              G.push([S, e, "set"]);
            }
          }
        }
        t(this, nt).call(this, v);
        t(this, pt).call(this, v, p, f);
        t(this, d)[v] = i;
        if (f) {
          f.set = "replace";
          let _ = S && n(this, r, b).call(this, S) ? S.__staleWhileFetching : S;
          if (_ !== undefined) {
            f.oldValue = _;
          }
        }
      } else if (f) {
        f.set = "update";
      }
      if (t(this, gt)) {
        if ((w = this.onInsert) != null) {
          w.call(this, i, e, i === S ? "update" : "replace");
        }
      }
    }
    if (o !== 0 && !t(this, M)) {
      n(this, r, xt).call(this);
    }
    if (t(this, M)) {
      if (!m) {
        t(this, mt).call(this, v, o, l);
      }
      if (f) {
        t(this, Z).call(this, f, v);
      }
    }
    if (!h && t(this, D) && t(this, C)) {
      let S = t(this, C);
      let _;
      while (_ = S == null ? undefined : S.shift()) {
        if ((z = t(this, P)) != null) {
          z.call(this, ..._);
        }
      }
    }
    return this;
  }
  pop() {
    var e;
    try {
      while (t(this, T)) {
        let i = t(this, d)[t(this, R)];
        n(this, r, At).call(this, true);
        if (n(this, r, b).call(this, i)) {
          if (i.__staleWhileFetching) {
            return i.__staleWhileFetching;
          }
        } else if (i !== undefined) {
          return i;
        }
      }
    } finally {
      if (t(this, D) && t(this, C)) {
        let i = t(this, C);
        let s;
        while (s = i == null ? undefined : i.shift()) {
          if ((e = t(this, P)) != null) {
            e.call(this, ...s);
          }
        }
      }
    }
  }
  has(e, i = {}) {
    let {
      updateAgeOnHas: s = this.updateAgeOnHas,
      status: o
    } = i;
    let l = t(this, E).get(e);
    if (l !== undefined) {
      let h = t(this, d)[l];
      if (n(this, r, b).call(this, h) && h.__staleWhileFetching === undefined) {
        return false;
      }
      if (t(this, N).call(this, l)) {
        if (o) {
          o.has = "stale";
          t(this, Z).call(this, o, l);
        }
      } else {
        if (s) {
          t(this, lt).call(this, l);
        }
        if (o) {
          o.has = "hit";
          t(this, Z).call(this, o, l);
        }
        return true;
      }
    } else if (o) {
      o.has = "miss";
    }
    return false;
  }
  peek(e, i = {}) {
    let {
      allowStale: s = this.allowStale
    } = i;
    let o = t(this, E).get(e);
    if (o === undefined || !s && t(this, N).call(this, o)) {
      return;
    }
    let l = t(this, d)[o];
    if (n(this, r, b).call(this, l)) {
      return l.__staleWhileFetching;
    } else {
      return l;
    }
  }
  async fetch(e, i = {}) {
    let {
      allowStale: s = this.allowStale,
      updateAgeOnGet: o = this.updateAgeOnGet,
      noDeleteOnStaleGet: l = this.noDeleteOnStaleGet,
      ttl: h = this.ttl,
      noDisposeOnSet: a = this.noDisposeOnSet,
      size: f = 0,
      sizeCalculation: m = this.sizeCalculation,
      noUpdateTTL: p = this.noUpdateTTL,
      noDeleteOnFetchRejection: v = this.noDeleteOnFetchRejection,
      allowStaleOnFetchRejection: J = this.allowStaleOnFetchRejection,
      ignoreFetchAbort: L = this.ignoreFetchAbort,
      allowStaleOnFetchAbort: K = this.allowStaleOnFetchAbort,
      context: O,
      forceRefresh: G = false,
      status: w,
      signal: z
    } = i;
    if (!t(this, ot)) {
      if (w) {
        w.fetch = "get";
      }
      return this.get(e, {
        allowStale: s,
        updateAgeOnGet: o,
        noDeleteOnStaleGet: l,
        status: w
      });
    }
    let S = {
      allowStale: s,
      updateAgeOnGet: o,
      noDeleteOnStaleGet: l,
      ttl: h,
      noDisposeOnSet: a,
      size: f,
      sizeCalculation: m,
      noUpdateTTL: p,
      noDeleteOnFetchRejection: v,
      allowStaleOnFetchRejection: J,
      allowStaleOnFetchAbort: K,
      ignoreFetchAbort: L,
      status: w,
      signal: z
    };
    let _ = t(this, E).get(e);
    if (_ === undefined) {
      if (w) {
        w.fetch = "miss";
      }
      let F = n(this, r, Ot).call(this, e, _, S, O);
      return F.__returned = F;
    } else {
      let F = t(this, d)[_];
      if (n(this, r, b).call(this, F)) {
        let ut = s && F.__staleWhileFetching !== undefined;
        if (w) {
          w.fetch = "inflight";
          if (ut) {
            w.returnedStale = true;
          }
        }
        if (ut) {
          return F.__staleWhileFetching;
        } else {
          return F.__returned = F;
        }
      }
      let vt = t(this, N).call(this, _);
      if (!G && !vt) {
        if (w) {
          w.fetch = "hit";
        }
        n(this, r, St).call(this, _);
        if (o) {
          t(this, lt).call(this, _);
        }
        if (w) {
          t(this, Z).call(this, w, _);
        }
        return F;
      }
      let at = n(this, r, Ot).call(this, e, _, S, O);
      let tt = at.__staleWhileFetching !== undefined && s;
      if (w) {
        w.fetch = vt ? "stale" : "refresh";
        if (tt && vt) {
          w.returnedStale = true;
        }
      }
      if (tt) {
        return at.__staleWhileFetching;
      } else {
        return at.__returned = at;
      }
    }
  }
  async forceFetch(e, i = {}) {
    let s = await this.fetch(e, i);
    if (s === undefined) {
      throw new Error("fetch() returned undefined");
    }
    return s;
  }
  memo(e, i = {}) {
    let s = t(this, dt);
    if (!s) {
      throw new Error("no memoMethod provided to constructor");
    }
    let {
      context: o,
      forceRefresh: l,
      ...h
    } = i;
    let a = this.get(e, h);
    if (!l && a !== undefined) {
      return a;
    }
    let f = s(e, a, {
      options: h,
      context: o
    });
    this.set(e, f, h);
    return f;
  }
  get(e, i = {}) {
    let {
      allowStale: s = this.allowStale,
      updateAgeOnGet: o = this.updateAgeOnGet,
      noDeleteOnStaleGet: l = this.noDeleteOnStaleGet,
      status: h
    } = i;
    let a = t(this, E).get(e);
    if (a !== undefined) {
      let f = t(this, d)[a];
      let m = n(this, r, b).call(this, f);
      if (h) {
        t(this, Z).call(this, h, a);
      }
      if (t(this, N).call(this, a)) {
        if (h) {
          h.get = "stale";
        }
        if (m) {
          if (h && s && f.__staleWhileFetching !== undefined) {
            h.returnedStale = true;
          }
          if (s) {
            return f.__staleWhileFetching;
          } else {
            return undefined;
          }
        } else {
          if (!l) {
            n(this, r, ht).call(this, e, "expire");
          }
          if (h && s) {
            h.returnedStale = true;
          }
          if (s) {
            return f;
          } else {
            return undefined;
          }
        }
      } else {
        if (h) {
          h.get = "hit";
        }
        if (m) {
          return f.__staleWhileFetching;
        } else {
          n(this, r, St).call(this, a);
          if (o) {
            t(this, lt).call(this, a);
          }
          return f;
        }
      }
    } else if (h) {
      h.get = "miss";
    }
  }
  delete(e) {
    return n(this, r, ht).call(this, e, "delete");
  }
  clear() {
    return n(this, r, Wt).call(this, "delete");
  }
};
k = new WeakMap();
U = new WeakMap();
H = new WeakMap();
rt = new WeakMap();
P = new WeakMap();
ct = new WeakMap();
dt = new WeakMap();
B = new WeakMap();
T = new WeakMap();
$ = new WeakMap();
E = new WeakMap();
y = new WeakMap();
d = new WeakMap();
W = new WeakMap();
j = new WeakMap();
R = new WeakMap();
x = new WeakMap();
V = new WeakMap();
C = new WeakMap();
q = new WeakMap();
X = new WeakMap();
M = new WeakMap();
I = new WeakMap();
Y = new WeakMap();
ot = new WeakMap();
D = new WeakMap();
gt = new WeakMap();
r = new WeakSet();
xt = function () {
  let e = new yt(t(this, k));
  let i = new yt(t(this, k));
  u(this, M, e);
  u(this, X, i);
  let s = this.ttlAutopurge ? new Array(t(this, k)) : undefined;
  u(this, I, s);
  u(this, mt, (h, a, f = t(this, B).now()) => {
    i[h] = a !== 0 ? f : 0;
    e[h] = a;
    if (s != null && s[h]) {
      clearTimeout(s[h]);
      s[h] = undefined;
    }
    if (a !== 0 && s) {
      let m = setTimeout(() => {
        if (t(this, N).call(this, h)) {
          n(this, r, ht).call(this, t(this, y)[h], "expire");
        }
      }, a + 1);
      if (m.unref) {
        m.unref();
      }
      s[h] = m;
    }
  });
  u(this, lt, h => {
    i[h] = e[h] !== 0 ? t(this, B).now() : 0;
  });
  u(this, Z, (h, a) => {
    if (e[a]) {
      let f = e[a];
      let m = i[a];
      if (!f || !m) {
        return;
      }
      h.ttl = f;
      h.start = m;
      h.now = o || l();
      let p = h.now - m;
      h.remainingTTL = f - p;
    }
  });
  let o = 0;
  let l = () => {
    let h = t(this, B).now();
    if (this.ttlResolution > 0) {
      o = h;
      let a = setTimeout(() => o = 0, this.ttlResolution);
      if (a.unref) {
        a.unref();
      }
    }
    return h;
  };
  this.getRemainingTTL = h => {
    let a = t(this, E).get(h);
    if (a === undefined) {
      return 0;
    }
    let f = e[a];
    let m = i[a];
    if (!f || !m) {
      return Infinity;
    }
    let p = (o || l()) - m;
    return f - p;
  };
  u(this, N, h => {
    let a = i[h];
    let f = e[h];
    return !!f && !!a && (o || l()) - a > f;
  });
};
lt = new WeakMap();
Z = new WeakMap();
mt = new WeakMap();
N = new WeakMap();
kt = function () {
  let e = new yt(t(this, k));
  u(this, $, 0);
  u(this, q, e);
  u(this, nt, i => {
    u(this, $, t(this, $) - e[i]);
    e[i] = 0;
  });
  u(this, _t, (i, s, o, l) => {
    if (n(this, r, b).call(this, s)) {
      return 0;
    }
    if (!et(o)) {
      if (l) {
        if (typeof l != "function") {
          throw new TypeError("sizeCalculation must be a function");
        }
        o = l(s, i);
        if (!et(o)) {
          throw new TypeError("sizeCalculation return invalid (expect positive integer)");
        }
      } else {
        throw new TypeError("invalid size value (must be positive integer). When maxSize or maxEntrySize is used, sizeCalculation or size must be set.");
      }
    }
    return o;
  });
  u(this, pt, (i, s, o) => {
    e[i] = s;
    if (t(this, U)) {
      let l = t(this, U) - e[i];
      while (t(this, $) > l) {
        n(this, r, At).call(this, true);
      }
    }
    u(this, $, t(this, $) + e[i]);
    if (o) {
      o.entrySize = s;
      o.totalCalculatedSize = t(this, $);
    }
  });
};
nt = new WeakMap();
pt = new WeakMap();
_t = new WeakMap();
it = function* ({
  allowStale: e = this.allowStale
} = {}) {
  if (t(this, T)) {
    for (let i = t(this, x); !!n(this, r, Ct).call(this, i) && !((e || !t(this, N).call(this, i)) && (yield i), i === t(this, R));) {
      i = t(this, j)[i];
    }
  }
};
st = function* ({
  allowStale: e = this.allowStale
} = {}) {
  if (t(this, T)) {
    for (let i = t(this, R); !!n(this, r, Ct).call(this, i) && !((e || !t(this, N).call(this, i)) && (yield i), i === t(this, x));) {
      i = t(this, W)[i];
    }
  }
};
Ct = function (e) {
  return e !== undefined && t(this, E).get(t(this, y)[e]) === e;
};
At = function (e) {
  var l;
  var h;
  var a;
  let i = t(this, R);
  let s = t(this, y)[i];
  let o = t(this, d)[i];
  if (t(this, ot) && n(this, r, b).call(this, o)) {
    o.__abortController.abort(new Error("evicted"));
  } else if (t(this, Y) || t(this, D)) {
    if (t(this, Y)) {
      if ((l = t(this, H)) != null) {
        l.call(this, o, s, "evict");
      }
    }
    if (t(this, D)) {
      if ((h = t(this, C)) != null) {
        h.push([o, s, "evict"]);
      }
    }
  }
  t(this, nt).call(this, i);
  if ((a = t(this, I)) != null && a[i]) {
    clearTimeout(t(this, I)[i]);
    t(this, I)[i] = undefined;
  }
  if (e) {
    t(this, y)[i] = undefined;
    t(this, d)[i] = undefined;
    t(this, V).push(i);
  }
  if (t(this, T) === 1) {
    u(this, R, u(this, x, 0));
    t(this, V).length = 0;
  } else {
    u(this, R, t(this, W)[i]);
  }
  t(this, E).delete(s);
  bt(this, T)._--;
  return i;
};
Ot = function (e, i, s, o) {
  let l = i === undefined ? undefined : t(this, d)[i];
  if (n(this, r, b).call(this, l)) {
    return l;
  }
  let h = new Ft();
  let {
    signal: a
  } = s;
  if (a != null) {
    a.addEventListener("abort", () => h.abort(a.reason), {
      signal: h.signal
    });
  }
  let f = {
    signal: h.signal,
    options: s,
    context: o
  };
  let m = (O, G = false) => {
    let {
      aborted: w
    } = h.signal;
    let z = s.ignoreFetchAbort && O !== undefined;
    let S = s.ignoreFetchAbort || !!s.allowStaleOnFetchAbort && O !== undefined;
    if (s.status) {
      if (w && !G) {
        s.status.fetchAborted = true;
        s.status.fetchError = h.signal.reason;
        if (z) {
          s.status.fetchAbortIgnored = true;
        }
      } else {
        s.status.fetchResolved = true;
      }
    }
    if (w && !z && !G) {
      return v(h.signal.reason, S);
    }
    let _ = L;
    let F = t(this, d)[i];
    if (F === L || z && G && F === undefined) {
      if (O === undefined) {
        if (_.__staleWhileFetching !== undefined) {
          t(this, d)[i] = _.__staleWhileFetching;
        } else {
          n(this, r, ht).call(this, e, "fetch");
        }
      } else {
        if (s.status) {
          s.status.fetchUpdated = true;
        }
        this.set(e, O, f.options);
      }
    }
    return O;
  };
  let p = O => {
    if (s.status) {
      s.status.fetchRejected = true;
      s.status.fetchError = O;
    }
    return v(O, false);
  };
  let v = (O, G) => {
    let {
      aborted: w
    } = h.signal;
    let z = w && s.allowStaleOnFetchAbort;
    let S = z || s.allowStaleOnFetchRejection;
    let _ = S || s.noDeleteOnFetchRejection;
    let F = L;
    if (t(this, d)[i] === L) {
      if (!_ || !G && F.__staleWhileFetching === undefined) {
        n(this, r, ht).call(this, e, "fetch");
      } else if (!z) {
        t(this, d)[i] = F.__staleWhileFetching;
      }
    }
    if (S) {
      if (s.status && F.__staleWhileFetching !== undefined) {
        s.status.returnedStale = true;
      }
      return F.__staleWhileFetching;
    }
    if (F.__returned === F) {
      throw O;
    }
  };
  let J = (O, G) => {
    var z;
    let w = (z = t(this, ct)) == null ? undefined : z.call(this, e, l, f);
    if (w && w instanceof Promise) {
      w.then(S => O(S === undefined ? undefined : S), G);
    }
    h.signal.addEventListener("abort", () => {
      if (!s.ignoreFetchAbort || s.allowStaleOnFetchAbort) {
        O(undefined);
        if (s.allowStaleOnFetchAbort) {
          O = S => m(S, true);
        }
      }
    });
  };
  if (s.status) {
    s.status.fetchDispatched = true;
  }
  let L = new Promise(J).then(m, p);
  let K = Object.assign(L, {
    __abortController: h,
    __staleWhileFetching: l,
    __returned: undefined
  });
  if (i === undefined) {
    this.set(e, K, {
      ...f.options,
      status: undefined
    });
    i = t(this, E).get(e);
  } else {
    t(this, d)[i] = K;
  }
  return K;
};
b = function (e) {
  if (!t(this, ot)) {
    return false;
  }
  let i = e;
  return !!i && i instanceof Promise && i.hasOwnProperty("__staleWhileFetching") && i.__abortController instanceof Ft;
};
Rt = function (e, i) {
  t(this, j)[i] = e;
  t(this, W)[e] = i;
};
St = function (e) {
  if (e !== t(this, x)) {
    if (e === t(this, R)) {
      u(this, R, t(this, W)[e]);
    } else {
      n(this, r, Rt).call(this, t(this, j)[e], t(this, W)[e]);
    }
    n(this, r, Rt).call(this, t(this, x), e);
    u(this, x, e);
  }
};
ht = function (e, i) {
  var o;
  var l;
  var h;
  var a;
  var f;
  var m;
  let s = false;
  if (t(this, T) !== 0) {
    let p = t(this, E).get(e);
    if (p !== undefined) {
      if ((o = t(this, I)) != null && o[p]) {
        clearTimeout((l = t(this, I)) == null ? undefined : l[p]);
        t(this, I)[p] = undefined;
      }
      s = true;
      if (t(this, T) === 1) {
        n(this, r, Wt).call(this, i);
      } else {
        t(this, nt).call(this, p);
        let v = t(this, d)[p];
        if (n(this, r, b).call(this, v)) {
          v.__abortController.abort(new Error("deleted"));
        } else if (t(this, Y) || t(this, D)) {
          if (t(this, Y)) {
            if ((h = t(this, H)) != null) {
              h.call(this, v, e, i);
            }
          }
          if (t(this, D)) {
            if ((a = t(this, C)) != null) {
              a.push([v, e, i]);
            }
          }
        }
        t(this, E).delete(e);
        t(this, y)[p] = undefined;
        t(this, d)[p] = undefined;
        if (p === t(this, x)) {
          u(this, x, t(this, j)[p]);
        } else if (p === t(this, R)) {
          u(this, R, t(this, W)[p]);
        } else {
          let J = t(this, j)[p];
          t(this, W)[J] = t(this, W)[p];
          let L = t(this, W)[p];
          t(this, j)[L] = t(this, j)[p];
        }
        bt(this, T)._--;
        t(this, V).push(p);
      }
    }
  }
  if (t(this, D) && (f = t(this, C)) != null && f.length) {
    let p = t(this, C);
    let v;
    while (v = p == null ? undefined : p.shift()) {
      if ((m = t(this, P)) != null) {
        m.call(this, ...v);
      }
    }
  }
  return s;
};
Wt = function (e) {
  var i;
  var s;
  var o;
  var l;
  for (let h of n(this, r, st).call(this, {
    allowStale: true
  })) {
    let a = t(this, d)[h];
    if (n(this, r, b).call(this, a)) {
      a.__abortController.abort(new Error("deleted"));
    } else {
      let f = t(this, y)[h];
      if (t(this, Y)) {
        if ((i = t(this, H)) != null) {
          i.call(this, a, f, e);
        }
      }
      if (t(this, D)) {
        if ((s = t(this, C)) != null) {
          s.push([a, f, e]);
        }
      }
    }
  }
  t(this, E).clear();
  t(this, d).fill(undefined);
  t(this, y).fill(undefined);
  if (t(this, M) && t(this, X)) {
    t(this, M).fill(0);
    t(this, X).fill(0);
    for (let h of t(this, I) ?? []) {
      if (h !== undefined) {
        clearTimeout(h);
      }
    }
    if ((o = t(this, I)) != null) {
      o.fill(undefined);
    }
  }
  if (t(this, q)) {
    t(this, q).fill(0);
  }
  u(this, R, 0);
  u(this, x, 0);
  t(this, V).length = 0;
  u(this, $, 0);
  u(this, T, 0);
  if (t(this, D) && t(this, C)) {
    let h = t(this, C);
    let a;
    while (a = h == null ? undefined : h.shift()) {
      if ((l = t(this, P)) != null) {
        l.call(this, ...a);
      }
    }
  }
};
var Xt = wt;
export { Xt as L };