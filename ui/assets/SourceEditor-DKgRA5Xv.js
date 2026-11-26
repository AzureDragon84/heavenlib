var de = Object.defineProperty;
var he = (n, e, t) => e in n ? de(n, e, {
  enumerable: true,
  configurable: true,
  writable: true,
  value: t
}) : n[e] = t;
var b = (n, e, t) => he(n, typeof e != "symbol" ? e + "" : e, t);
import { r as g, j as r, t as pe, v as fe, p as ge } from "./vendor-react-DIn3f8FS.js";
import { E as me } from "./ErrorState-mSasR3MR.js";
import { E as m, a7 as xe, A, g as _, O as ye, j as ve, a8 as we, c as H, s as Z, f as be, $ as Se, a9 as I, q as je, a as Ee, R as _e, L as Ce } from "./index-CB_ymHI8.js";
import { j as C, u as ke } from "./vendor-redux-C7l8XcTz.js";
import { I as oe, F as D, B as R, O as Re, aj as ie, ak as ae, D as N, V as ce, ah as Te, a as Le, al as ze, am as De, P as Pe, m as Ie, G as le, t as $e, T as M, a6 as Oe, f as Ae, E as G, g as Me, s as Fe, S as te, an as B } from "./vendor-antd-fitava7F.js";
import { t as V } from "./throttle-Bgo4OJkw.js";
import { R as Ne } from "./ClearOutlined-Y7CsA2bH.js";
import { R as qe } from "./GithubOutlined-Da7GSM4y.js";
import { T as Ve, R as He, e as Ue, L as We } from "./index-DJ0P2BcG.js";
import { c as Be } from "./url-DQ6diVm5.js";
import { R as Ke } from "./StopOutlined-CVcNbZS6.js";
import { R as Ge } from "./PlayCircleOutlined-Crwfaeko.js";
import { F as Ye } from "./Favicon-B3Rm-62-.js";
import "./debounce-cirle_-O.js";
import "./isObject-C3e4t58V.js";
import "./isSymbol-C7jn4vLP.js";
var Je = {
  icon: {
    tag: "svg",
    attrs: {
      viewBox: "64 64 896 896",
      focusable: "false"
    },
    children: [{
      tag: "path",
      attrs: {
        d: "M296 250c-4.4 0-8 3.6-8 8v48c0 4.4 3.6 8 8 8h384c4.4 0 8-3.6 8-8v-48c0-4.4-3.6-8-8-8H296zm184 144H296c-4.4 0-8 3.6-8 8v48c0 4.4 3.6 8 8 8h184c4.4 0 8-3.6 8-8v-48c0-4.4-3.6-8-8-8zm-48 458H208V148h560v320c0 4.4 3.6 8 8 8h56c4.4 0 8-3.6 8-8V108c0-17.7-14.3-32-32-32H168c-17.7 0-32 14.3-32 32v784c0 17.7 14.3 32 32 32h264c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8zm440-88H728v-36.6c46.3-13.8 80-56.6 80-107.4 0-61.9-50.1-112-112-112s-112 50.1-112 112c0 50.7 33.7 93.6 80 107.4V764H520c-8.8 0-16 7.2-16 16v152c0 8.8 7.2 16 16 16h352c8.8 0 16-7.2 16-16V780c0-8.8-7.2-16-16-16zM646 620c0-27.6 22.4-50 50-50s50 22.4 50 50-22.4 50-50 50-50-22.4-50-50zm180 266H566v-60h260v60z"
      }
    }]
  },
  name: "audit",
  theme: "outlined"
};
function Y() {
  Y = Object.assign ? Object.assign.bind() : function (n) {
    for (var e = 1; e < arguments.length; e++) {
      var t = arguments[e];
      for (var s in t) {
        if (Object.prototype.hasOwnProperty.call(t, s)) {
          n[s] = t[s];
        }
      }
    }
    return n;
  };
  return Y.apply(this, arguments);
}
const Xe = (n, e) => g.createElement(oe, Y({}, n, {
  ref: e,
  icon: Je
}));
const Qe = g.forwardRef(Xe);
var Ze = {
  icon: {
    tag: "svg",
    attrs: {
      viewBox: "64 64 896 896",
      focusable: "false"
    },
    children: [{
      tag: "path",
      attrs: {
        d: "M740 161c-61.8 0-112 50.2-112 112 0 50.1 33.1 92.6 78.5 106.9v95.9L320 602.4V318.1c44.2-15 76-56.9 76-106.1 0-61.8-50.2-112-112-112s-112 50.2-112 112c0 49.2 31.8 91 76 106.1V706c-44.2 15-76 56.9-76 106.1 0 61.8 50.2 112 112 112s112-50.2 112-112c0-49.2-31.8-91-76-106.1v-27.8l423.5-138.7a50.52 50.52 0 0034.9-48.2V378.2c42.9-15.8 73.6-57 73.6-105.2 0-61.8-50.2-112-112-112zm-504 51a48.01 48.01 0 0196 0 48.01 48.01 0 01-96 0zm96 600a48.01 48.01 0 01-96 0 48.01 48.01 0 0196 0zm408-491a48.01 48.01 0 010-96 48.01 48.01 0 010 96z"
      }
    }]
  },
  name: "branches",
  theme: "outlined"
};
function J() {
  J = Object.assign ? Object.assign.bind() : function (n) {
    for (var e = 1; e < arguments.length; e++) {
      var t = arguments[e];
      for (var s in t) {
        if (Object.prototype.hasOwnProperty.call(t, s)) {
          n[s] = t[s];
        }
      }
    }
    return n;
  };
  return J.apply(this, arguments);
}
const et = (n, e) => g.createElement(oe, J({}, n, {
  ref: e,
  icon: Ze
}));
const tt = g.forwardRef(et);
const nt = ({
  isTestPanelCollapsed: n,
  onToggleTestPanelCollapse: e
}) => {
  const t = C(m.select.currentSource);
  return r.jsxs(r.Fragment, {
    children: [r.jsxs(D, {
      gap: 8,
      align: "center",
      style: {
        height: 49,
        fontSize: 16,
        padding: "0 20px",
        background: "#1a1a1a",
        overflow: "hidden",
        position: "relative",
        paddingRight: 50
      },
      children: [r.jsx(R, {
        shape: "circle",
        type: "text",
        icon: r.jsx(Re, {}),
        onClick: () => window.history.back()
      }), t && r.jsxs(R, {
        type: "link",
        size: "middle",
        title: "Edit file directly in Github",
        href: t.github_url,
        target: "_blank",
        rel: "external alternate",
        style: {
          fontSize: "inherit"
        },
        children: [r.jsx(xe, {
          style: {
            fontSize: 20
          }
        }), "/", t.file_path]
      }), r.jsx("div", {
        style: {
          flex: 1
        }
      }), r.jsx(R, {
        type: "text",
        onClick: () => e(),
        icon: n ? r.jsx(ie, {}) : r.jsx(ae, {}),
        style: {
          fontSize: 12,
          background: "#1d1f1f",
          borderRadius: 0,
          position: "absolute",
          top: 0,
          right: 0,
          width: 50,
          height: "100%"
        }
      })]
    }), r.jsx(N, {
      size: "small",
      style: {
        margin: 0
      }
    })]
  });
};
const rt = new Error("request for lock canceled");
function st(n, e, t, s) {
  function i(a) {
    if (a instanceof t) {
      return a;
    } else {
      return new t(function (d) {
        d(a);
      });
    }
  }
  return new (t ||= Promise)(function (a, d) {
    function f(o) {
      try {
        l(s.next(o));
      } catch (c) {
        d(c);
      }
    }
    function v(o) {
      try {
        l(s.throw(o));
      } catch (c) {
        d(c);
      }
    }
    function l(o) {
      if (o.done) {
        a(o.value);
      } else {
        i(o.value).then(f, v);
      }
    }
    l((s = s.apply(n, e || [])).next());
  });
}
class ot {
  constructor(e, t = rt) {
    this._value = e;
    this._cancelError = t;
    this._queue = [];
    this._weightedWaiters = [];
  }
  acquire(e = 1, t = 0) {
    if (e <= 0) {
      throw new Error(`invalid weight ${e}: must be positive`);
    }
    return new Promise((s, i) => {
      const a = {
        resolve: s,
        reject: i,
        weight: e,
        priority: t
      };
      const d = ue(this._queue, f => t <= f.priority);
      if (d === -1 && e <= this._value) {
        this._dispatchItem(a);
      } else {
        this._queue.splice(d + 1, 0, a);
      }
    });
  }
  runExclusive(e) {
    return st(this, arguments, undefined, function* (t, s = 1, i = 0) {
      const [a, d] = yield this.acquire(s, i);
      try {
        return yield t(a);
      } finally {
        d();
      }
    });
  }
  waitForUnlock(e = 1, t = 0) {
    if (e <= 0) {
      throw new Error(`invalid weight ${e}: must be positive`);
    }
    if (this._couldLockImmediately(e, t)) {
      return Promise.resolve();
    } else {
      return new Promise(s => {
        this._weightedWaiters[e - 1] ||= [];
        it(this._weightedWaiters[e - 1], {
          resolve: s,
          priority: t
        });
      });
    }
  }
  isLocked() {
    return this._value <= 0;
  }
  getValue() {
    return this._value;
  }
  setValue(e) {
    this._value = e;
    this._dispatchQueue();
  }
  release(e = 1) {
    if (e <= 0) {
      throw new Error(`invalid weight ${e}: must be positive`);
    }
    this._value += e;
    this._dispatchQueue();
  }
  cancel() {
    this._queue.forEach(e => e.reject(this._cancelError));
    this._queue = [];
  }
  _dispatchQueue() {
    for (this._drainUnlockWaiters(); this._queue.length > 0 && this._queue[0].weight <= this._value;) {
      this._dispatchItem(this._queue.shift());
      this._drainUnlockWaiters();
    }
  }
  _dispatchItem(e) {
    const t = this._value;
    this._value -= e.weight;
    e.resolve([t, this._newReleaser(e.weight)]);
  }
  _newReleaser(e) {
    let t = false;
    return () => {
      if (!t) {
        t = true;
        this.release(e);
      }
    };
  }
  _drainUnlockWaiters() {
    if (this._queue.length === 0) {
      for (let e = this._value; e > 0; e--) {
        const t = this._weightedWaiters[e - 1];
        if (t) {
          t.forEach(s => s.resolve());
          this._weightedWaiters[e - 1] = [];
        }
      }
    } else {
      const e = this._queue[0].priority;
      for (let t = this._value; t > 0; t--) {
        const s = this._weightedWaiters[t - 1];
        if (!s) {
          continue;
        }
        const i = s.findIndex(a => a.priority <= e);
        (i === -1 ? s : s.splice(0, i)).forEach(a => a.resolve());
      }
    }
  }
  _couldLockImmediately(e, t) {
    return (this._queue.length === 0 || this._queue[0].priority < t) && e <= this._value;
  }
}
function it(n, e) {
  const t = ue(n, s => e.priority <= s.priority);
  n.splice(t + 1, 0, e);
}
function ue(n, e) {
  for (let t = n.length - 1; t >= 0; t--) {
    if (e(n[t])) {
      return t;
    }
  }
  return -1;
}
function at(n, e, t, s) {
  function i(a) {
    if (a instanceof t) {
      return a;
    } else {
      return new t(function (d) {
        d(a);
      });
    }
  }
  return new (t ||= Promise)(function (a, d) {
    function f(o) {
      try {
        l(s.next(o));
      } catch (c) {
        d(c);
      }
    }
    function v(o) {
      try {
        l(s.throw(o));
      } catch (c) {
        d(c);
      }
    }
    function l(o) {
      if (o.done) {
        a(o.value);
      } else {
        i(o.value).then(f, v);
      }
    }
    l((s = s.apply(n, e || [])).next());
  });
}
class ct {
  constructor(e) {
    this._semaphore = new ot(1, e);
  }
  acquire() {
    return at(this, arguments, undefined, function* (e = 0) {
      const [, t] = yield this._semaphore.acquire(1, e);
      return t;
    });
  }
  runExclusive(e, t = 0) {
    return this._semaphore.runExclusive(() => e(), 1, t);
  }
  isLocked() {
    return this._semaphore.isLocked();
  }
  waitForUnlock(e = 0) {
    return this._semaphore.waitForUnlock(1, e);
  }
  release() {
    if (this._semaphore.isLocked()) {
      this._semaphore.release();
    }
  }
  cancel() {
    return this._semaphore.cancel();
  }
}
class lt {
  constructor(e) {
    b(this, "_ws");
    b(this, "_nextId", 0);
    b(this, "_pending", new Map());
    b(this, "onDiagnostics");
    b(this, "onApplyEdit");
    b(this, "onClose");
    this._ws = new WebSocket(e);
    this._ws.onmessage = ({
      data: t
    }) => {
      try {
        this._dispatch(JSON.parse(t));
      } catch {}
    };
    this._ws.onclose = t => {
      var s;
      if ((s = this.onClose) == null) {
        return undefined;
      } else {
        return s.call(this, t);
      }
    };
  }
  waitForOpen() {
    if (this._ws.readyState === WebSocket.OPEN) {
      return Promise.resolve();
    } else {
      return new Promise((e, t) => {
        this._ws.addEventListener("open", () => e(), {
          once: true
        });
        this._ws.addEventListener("error", () => t(new Error("LSP WebSocket error")), {
          once: true
        });
        this._ws.addEventListener("close", s => t(new Error(`LSP WebSocket closed before open (code ${s.code})`)), {
          once: true
        });
      });
    }
  }
  _dispatch(e) {
    var s;
    if (e.method === "workspace/applyEdit" && e.id != null) {
      const i = e.id;
      (async () => {
        const a = this.onApplyEdit ? await this.onApplyEdit(e.params).then(() => true).catch(() => false) : false;
        this._send({
          jsonrpc: "2.0",
          id: i,
          result: {
            applied: a
          }
        });
      })();
      return;
    }
    const t = e.id;
    if (t != null) {
      const i = this._pending.get(t);
      if (i) {
        this._pending.delete(t);
        if (e.error) {
          i[1](e.error);
        } else {
          i[0](e.result);
        }
      }
    }
    if (e.method === "textDocument/publishDiagnostics") {
      const i = e.params;
      if ((s = this.onDiagnostics) != null) {
        s.call(this, i.uri, i.diagnostics);
      }
    }
  }
  _send(e) {
    if (this._ws.readyState === WebSocket.OPEN) {
      this._ws.send(JSON.stringify(e));
    }
  }
  request(e, t) {
    const s = ++this._nextId;
    return new Promise((i, a) => {
      this._pending.set(s, [i, a]);
      this._send({
        jsonrpc: "2.0",
        id: s,
        method: e,
        params: t
      });
    });
  }
  notify(e, t) {
    this._send({
      jsonrpc: "2.0",
      method: e,
      params: t
    });
  }
  close() {
    for (const [, [, e]] of this._pending) {
      e(new Error("LSP client closed"));
    }
    this._pending.clear();
    this._ws.close();
  }
}
function k(n) {
  return {
    startLineNumber: n.start.line + 1,
    startColumn: n.start.character + 1,
    endLineNumber: n.end.line + 1,
    endColumn: n.end.character + 1
  };
}
function O(n) {
  return {
    line: n.lineNumber - 1,
    character: n.column - 1
  };
}
const ut = {
  1: 8,
  2: 4,
  3: 2,
  4: 1
};
function dt(n, e, t, s, i = {}, a) {
  const d = l => l === e.getModel();
  async function f(l, o) {
    try {
      return await t.request(l, o);
    } catch {
      return null;
    }
  }
  const v = [n.languages.registerCompletionItemProvider("python", {
    triggerCharacters: ["."],
    async provideCompletionItems(l, o) {
      if (!d(l)) {
        return null;
      }
      if (a != null) {
        a();
      }
      const c = await f("textDocument/completion", {
        textDocument: {
          uri: s
        },
        position: O(o)
      });
      const u = c == null ? [] : Array.isArray(c) ? c : c.items ?? [];
      const h = l.getWordUntilPosition(o);
      const y = {
        startLineNumber: o.lineNumber,
        startColumn: h.startColumn,
        endLineNumber: o.lineNumber,
        endColumn: h.endColumn
      };
      return {
        suggestions: u.map(p => {
          var x;
          var S;
          var j;
          var T;
          return {
            label: p.label,
            kind: p.kind ?? 1,
            insertTextRules: p.insertTextFormat === 2 ? 4 : undefined,
            insertText: ((x = p.textEdit) == null ? undefined : x.newText) ?? p.insertText ?? p.label,
            filterText: p.filterText ?? undefined,
            sortText: p.sortText ?? undefined,
            detail: p.detail ?? undefined,
            documentation: typeof p.documentation == "string" ? p.documentation : ((S = p.documentation) == null ? undefined : S.value) ?? undefined,
            range: (j = p.textEdit) != null && j.range ? k(p.textEdit.range) : y,
            additionalTextEdits: (T = p.additionalTextEdits) == null ? undefined : T.map(w => ({
              range: k(w.range),
              text: w.newText
            })),
            _lsp: p
          };
        })
      };
    },
    async resolveCompletionItem(l) {
      var y;
      var p;
      var x;
      const o = l._lsp;
      if (!o) {
        return l;
      }
      const c = await f("completionItem/resolve", o);
      if (!c) {
        return l;
      }
      const u = c.insertTextFormat === 2;
      const h = ((y = c.textEdit) == null ? undefined : y.newText) ?? c.insertText ?? undefined;
      return {
        ...l,
        insertTextRules: u ? 4 : l.insertTextRules,
        insertText: h ?? l.insertText,
        detail: c.detail ?? l.detail,
        documentation: c.documentation == null ? l.documentation : typeof c.documentation == "string" ? c.documentation : ((p = c.documentation) == null ? undefined : p.value) ?? l.documentation,
        additionalTextEdits: ((x = c.additionalTextEdits) == null ? undefined : x.map(S => ({
          range: k(S.range),
          text: S.newText
        }))) ?? l.additionalTextEdits
      };
    }
  }), n.languages.registerHoverProvider("python", {
    async provideHover(l, o) {
      if (!d(l)) {
        return null;
      }
      const c = await f("textDocument/hover", {
        textDocument: {
          uri: s
        },
        position: O(o)
      });
      if (c == null || !c.contents) {
        return null;
      }
      const u = Array.isArray(c.contents) ? c.contents : [c.contents];
      return {
        range: c.range ? k(c.range) : undefined,
        contents: u.map(h => ({
          value: typeof h == "string" ? h : (h == null ? undefined : h.value) ?? ""
        }))
      };
    }
  }), n.languages.registerDocumentFormattingEditProvider("python", {
    async provideDocumentFormattingEdits(l) {
      if (d(l)) {
        return ((await f("textDocument/formatting", {
          textDocument: {
            uri: s
          },
          options: {
            tabSize: 4,
            insertSpaces: true
          }
        })) ?? []).map(c => ({
          range: k(c.range),
          text: c.newText
        }));
      } else {
        return [];
      }
    }
  }), n.languages.registerSignatureHelpProvider("python", {
    signatureHelpTriggerCharacters: ["(", ","],
    signatureHelpRetriggerCharacters: [","],
    async provideSignatureHelp(l, o, c, u) {
      if (!d(l)) {
        return null;
      }
      const h = await f("textDocument/signatureHelp", {
        textDocument: {
          uri: s
        },
        position: O(o),
        context: {
          triggerKind: u.triggerKind,
          triggerCharacter: u.triggerCharacter,
          isRetrigger: u.isRetrigger
        }
      });
      if (h == null || !h.signatures.length) {
        return null;
      }
      const y = p => p == null ? undefined : {
        value: typeof p == "string" ? p : p.value
      };
      return {
        value: {
          signatures: h.signatures.map(p => ({
            label: p.label,
            documentation: y(p.documentation),
            parameters: (p.parameters ?? []).map(x => ({
              label: x.label,
              documentation: y(x.documentation)
            }))
          })),
          activeSignature: h.activeSignature ?? 0,
          activeParameter: h.activeParameter ?? 0
        },
        dispose() {}
      };
    }
  }), n.languages.registerRenameProvider("python", {
    async resolveRenameLocation(l, o) {
      if (!d(l)) {
        return null;
      }
      const c = await f("textDocument/prepareRename", {
        textDocument: {
          uri: s
        },
        position: O(o)
      });
      if (!c) {
        return null;
      }
      if ("defaultBehavior" in c) {
        const u = l.getWordAtPosition(o);
        if (u) {
          return {
            range: {
              startLineNumber: o.lineNumber,
              startColumn: u.startColumn,
              endLineNumber: o.lineNumber,
              endColumn: u.endColumn
            },
            text: u.word
          };
        } else {
          return {
            rejectReason: "Nothing to rename here."
          };
        }
      }
      return {
        range: k(c.range),
        text: c.placeholder
      };
    },
    async provideRenameEdits(l, o, c) {
      if (!d(l)) {
        return null;
      }
      const u = await f("textDocument/rename", {
        textDocument: {
          uri: s
        },
        position: O(o),
        newName: c
      });
      if (!u) {
        return null;
      }
      const h = [];
      if (u.documentChanges) {
        for (const y of u.documentChanges) {
          for (const p of y.edits) {
            h.push({
              resource: n.Uri.parse(y.textDocument.uri),
              versionId: undefined,
              textEdit: {
                range: k(p.range),
                text: p.newText
              }
            });
          }
        }
      } else if (u.changes) {
        for (const [y, p] of Object.entries(u.changes)) {
          for (const x of p) {
            h.push({
              resource: n.Uri.parse(y),
              versionId: undefined,
              textEdit: {
                range: k(x.range),
                text: x.newText
              }
            });
          }
        }
      }
      return {
        edits: h
      };
    }
  }), n.languages.registerDefinitionProvider("python", {
    async provideDefinition(l, o) {
      if (!d(l)) {
        return null;
      }
      const c = await f("textDocument/definition", {
        textDocument: {
          uri: s
        },
        position: O(o)
      });
      if (c) {
        return (Array.isArray(c) ? c : [c]).map(h => ({
          uri: n.Uri.parse(h.uri),
          range: k(h.range)
        }));
      } else {
        return null;
      }
    }
  }), n.languages.registerReferenceProvider("python", {
    async provideReferences(l, o, c) {
      if (!d(l)) {
        return null;
      }
      const u = await f("textDocument/references", {
        textDocument: {
          uri: s
        },
        position: O(o),
        context: {
          includeDeclaration: c.includeDeclaration
        }
      });
      if (u) {
        return u.map(h => ({
          uri: n.Uri.parse(h.uri),
          range: k(h.range)
        }));
      } else {
        return [];
      }
    }
  })];
  if (i.inlayHintProvider) {
    v.push(n.languages.registerInlayHintsProvider("python", {
      async provideInlayHints(l, o) {
        if (!d(l)) {
          return null;
        }
        const c = await f("textDocument/inlayHint", {
          textDocument: {
            uri: s
          },
          range: {
            start: {
              line: o.startLineNumber - 1,
              character: o.startColumn - 1
            },
            end: {
              line: o.endLineNumber - 1,
              character: o.endColumn - 1
            }
          }
        });
        if (c) {
          return {
            hints: c.map(u => ({
              position: {
                lineNumber: u.position.line + 1,
                column: u.position.character + 1
              },
              label: Array.isArray(u.label) ? u.label.map(h => h.value).join("") : u.label,
              kind: u.kind,
              paddingLeft: u.paddingLeft,
              paddingRight: u.paddingRight
            })),
            dispose() {}
          };
        } else {
          return null;
        }
      }
    }));
  }
  t.onDiagnostics = (l, o) => {
    if (l !== s) {
      return;
    }
    const c = e.getModel();
    if (c) {
      n.editor.setModelMarkers(c, "pylsp", o.map(u => ({
        ...k(u.range),
        severity: ut[u.severity] ?? 8,
        message: u.message,
        source: u.source
      })));
    }
  };
  t.onApplyEdit = async ({
    edit: l
  }) => {
    var u;
    if (!e.getModel()) {
      return;
    }
    const c = [];
    if (l.documentChanges) {
      for (const h of l.documentChanges) {
        if (h.textDocument.uri === s) {
          c.push(...h.edits);
        }
      }
    } else if ((u = l.changes) != null && u[s]) {
      c.push(...l.changes[s]);
    }
    if (c.length > 0) {
      e.executeEdits("pylsp", c.map(h => ({
        range: k(h.range),
        text: h.newText
      })));
    }
  };
  return () => {
    v.forEach(o => o.dispose());
    t.onDiagnostics = undefined;
    t.onApplyEdit = undefined;
    const l = e.getModel();
    if (l) {
      n.editor.setModelMarkers(l, "pylsp", []);
    }
  };
}
const P = {
  current: null
};
const ht = {
  textDocument: {
    synchronization: {},
    completion: {
      completionItem: {
        snippetSupport: true,
        commitCharactersSupport: true,
        documentationFormat: ["markdown", "plaintext"],
        deprecatedSupport: true,
        preselectSupport: true,
        insertReplaceSupport: true,
        labelDetailsSupport: true,
        tagSupport: {
          valueSet: [1]
        },
        insertTextModeSupport: {
          valueSet: [1, 2]
        },
        resolveSupport: {
          properties: ["detail", "documentation", "additionalTextEdits"]
        }
      },
      completionItemKind: {
        valueSet: Array.from({
          length: 25
        }, (n, e) => e + 1)
      },
      contextSupport: true
    },
    signatureHelp: {
      signatureInformation: {
        documentationFormat: ["markdown", "plaintext"],
        parameterInformation: {
          labelOffsetSupport: true
        },
        activeParameterSupport: true
      },
      contextSupport: true
    },
    hover: {
      contentFormat: ["markdown", "plaintext"]
    },
    definition: {},
    references: {},
    publishDiagnostics: {
      relatedInformation: true,
      tagSupport: {
        valueSet: [1, 2]
      }
    },
    formatting: {},
    rename: {
      prepareSupport: true,
      prepareSupportDefaultBehavior: 1
    },
    inlayHint: {}
  },
  workspace: {
    applyEdit: true,
    workspaceEdit: {
      documentChanges: true,
      normalizesLineEndings: true
    }
  }
};
function pt(n) {
  return `${window.location.origin.replace(/^http/, "ws")}/api/lsp?token=${encodeURIComponent(n)}`;
}
const K = 10;
const ft = 30000;
const gt = () => {
  const n = F();
  const e = C(A.select.isAdmin);
  const t = C(m.select.currentSource);
  const s = C(m.select.lspRetryKey);
  const i = d => {
    _.dispatch(m.action.setLspStatus(d));
  };
  const a = (d, f) => {
    _.dispatch(m.action.addLspLog({
      level: d,
      message: f
    }));
  };
  g.useEffect(() => {
    if (!e || !t || !n) {
      i("offline");
      return;
    }
    const d = A.select.authToken(_.getState());
    if (!d) {
      i("offline");
      return;
    }
    const {
      editor: f,
      monaco: v
    } = n;
    const l = `file:///workspace/${t.file_path}`;
    let o = false;
    let c;
    let u;
    const h = new Promise(j => {
      u = j;
    });
    const y = j => Promise.race([new Promise(T => {
      c = setTimeout(T, j);
    }), h]);
    let p;
    let x;
    let S;
    (async () => {
      let j = 0;
      let T = true;
      while (!o) {
        if (T) {
          a("info", `Connecting to LSP for ${t.file_path}`);
          i("connecting");
          T = false;
        } else if (j > 0) {
          const E = Math.min(ft, 2 ** j * 1000);
          a("warn", `Reconnecting in ${E / 1000}s (attempt ${j} / ${K})`);
          i("connecting");
          await y(E);
          if (o) {
            break;
          }
        } else {
          a("info", "Reconnecting to LSP...");
          i("connecting");
        }
        if (x != null) {
          x();
        }
        x = undefined;
        if (S != null) {
          S.dispose();
        }
        S = undefined;
        const w = new lt(pt(d));
        p = w;
        let $;
        const U = new Promise(E => {
          $ = E;
        });
        w.onClose = () => $();
        try {
          await w.waitForOpen();
          if (o) {
            w.close();
            break;
          }
          a("info", "WebSocket open — initializing language server");
          const E = await w.request("initialize", {
            processId: null,
            clientInfo: {
              name: "lncrawl-web",
              version: "1.0"
            },
            rootUri: "file:///workspace",
            capabilities: ht,
            workspaceFolders: [{
              uri: "file:///workspace",
              name: "lncrawl"
            }]
          });
          if (o) {
            w.close();
            break;
          }
          a("info", "Language server initialized");
          w.notify("initialized", {});
          w.notify("textDocument/didOpen", {
            textDocument: {
              uri: l,
              languageId: "python",
              version: 0,
              text: f.getValue()
            }
          });
          a("info", `Opened document: ${t.file_path}`);
          x = dt(v, f, w, l, (E == null ? undefined : E.capabilities) ?? {}, () => {
            var ee;
            if ((ee = P.current) == null) {
              return undefined;
            } else {
              return ee.call(P);
            }
          });
          i("ready");
          a("info", "LSP ready — completions, hover and diagnostics active");
          j = 0;
          let q = 1;
          let W;
          S = f.onDidChangeModelContent(() => {
            clearTimeout(W);
            W = setTimeout(() => {
              w.notify("textDocument/didChange", {
                textDocument: {
                  uri: l,
                  version: q++
                },
                contentChanges: [{
                  text: f.getValue()
                }]
              });
            }, 300);
          });
          P.current = () => {
            clearTimeout(W);
            w.notify("textDocument/didChange", {
              textDocument: {
                uri: l,
                version: q++
              },
              contentChanges: [{
                text: f.getValue()
              }]
            });
          };
          await Promise.race([U, h]);
          if (!o) {
            a("warn", "LSP connection dropped — will reconnect");
            P.current = null;
          }
        } catch (E) {
          if (o) {
            break;
          }
          j++;
          const q = E instanceof Error ? E.message : String(E);
          a("error", `Lost connection: ${q}`);
          if (j > K) {
            a("error", `Giving up after ${K} failed attempts`);
            i("error");
            break;
          }
        } finally {
          w.close();
        }
      }
    })();
    return () => {
      o = true;
      u();
      clearTimeout(c);
      P.current = null;
      if (S != null) {
        S.dispose();
      }
      if (x != null) {
        x();
      }
      try {
        if (p != null) {
          p.notify("textDocument/didClose", {
            textDocument: {
              uri: l
            }
          });
        }
      } catch {}
      if (p != null) {
        p.close();
      }
      a("info", "LSP disconnected");
      i("offline");
    };
  }, [e, t, s, n]);
  return null;
};
pe.config({
  paths: {
    vs: "https://cdn.jsdelivr.net/npm/monaco-editor@0.55.1/min/vs"
  }
});
class mt {
  constructor(e) {
    b(this, "_lock", new ct());
    b(this, "_state");
    b(this, "_aborter", new AbortController());
    b(this, "cancel", () => {
      this.save.cancel();
      this.undo.cancel();
      this.redo.cancel();
      this.format.cancel();
    });
    b(this, "initText", () => {
      const e = _.getState();
      const t = m.select.currentCode(e);
      const s = this.editor.getModel();
      s.setValue(t || "");
      if (!this.readOnly) {
        const i = s.getFullModelRange();
        const a = this.editor.getSelection();
        const d = m.select.currentDraft(e);
        if (d !== t) {
          s.pushEditOperations([], [{
            range: i,
            text: d
          }], () => a ? [a] : []);
        }
      }
    });
    b(this, "setReadOnly", e => {
      if (e !== this._state.readOnly) {
        this.cancel();
        this._state.readOnly = e;
        this._lock.runExclusive(this.initText);
      }
    });
    b(this, "format", V(() => {
      this._lock.runExclusive(async () => {
        var e;
        var t;
        if ((e = P.current) != null) {
          e.call(P);
        }
        await ((t = this.editor.getAction("editor.action.formatDocument")) == null ? undefined : t.run());
      });
    }, 100));
    b(this, "save", V(() => {
      this._lock.runExclusive(() => {
        const e = this.editor.getValue();
        const t = m.select.currentDraft(_.getState());
        if (e !== t) {
          _.dispatch(m.action.pushCodeChange(e));
        }
      });
    }, 100));
    b(this, "undo", V(() => {
      this._lock.runExclusive(async () => {
        const e = this.editor.getModel();
        if (e != null && e.canUndo()) {
          _.dispatch(m.action.popCodeChange());
          await e.undo();
        }
      });
    }, 100));
    b(this, "redo", V(() => {
      this._lock.runExclusive(async () => {
        const e = this.editor.getModel();
        if (e != null && e.canRedo()) {
          await e.redo();
        }
      });
    }, 100));
    b(this, "clear", () => {
      this.cancel();
      this._lock.runExclusive(() => {
        const e = this.editor.getSelection();
        _.dispatch(m.action.popCodeChange());
        const t = m.select.currentDraft(_.getState());
        this.editor.setValue(t || "");
        if (e) {
          this.editor.setSelection(e);
        }
      });
    });
    b(this, "goToLine", () => {
      this._lock.runExclusive(async () => {
        var e;
        this.editor.focus();
        await ((e = this.editor.getAction("editor.action.gotoLine")) == null ? undefined : e.run());
      });
    });
    this._state = e;
    this._lock.runExclusive(this.initText);
  }
  dispose() {
    this.cancel();
    this._aborter.abort();
  }
  get editor() {
    return this._state.editor;
  }
  get monaco() {
    return this._state.monaco;
  }
  get readOnly() {
    return this._state.readOnly;
  }
}
let z;
const X = new Set();
const xt = () => z;
const ne = n => {
  if (z != null) {
    z.dispose();
  }
  if (n) {
    z = new mt(n);
  } else {
    z = undefined;
  }
  for (const e of X) {
    e();
  }
  Object.assign(window, {
    $E: z
  });
  return z;
};
const F = () => {
  const [n, e] = g.useState(z);
  g.useEffect(() => {
    const t = () => {
      e(z);
    };
    X.add(t);
    return () => {
      X.delete(t);
    };
  }, []);
  return n;
};
const yt = () => {
  const n = F();
  g.useEffect(() => {
    if (!n) {
      return;
    }
    const {
      KeyCode: e,
      KeyMod: t
    } = n.monaco;
    n.editor.addCommand(t.CtrlCmd | e.KeyS, () => n.save());
    n.editor.addCommand(t.Shift | t.Alt | e.KeyF, () => n.format());
    n.editor.addCommand(t.Shift | t.Alt | e.KeyO, () => n.format());
  }, [n]);
  return null;
};
const L = ({
  title: n,
  children: e,
  disabled: t,
  onClick: s,
  ...i
}) => {
  const a = f => n ? r.jsx(ce, {
    title: n,
    styles: {
      container: {
        fontSize: 12,
        color: "#c3c3c8"
      }
    },
    children: f
  }) : f;
  const d = f => {
    var v;
    if (s && !t) {
      s(f);
    }
    if ((v = xt()) != null) {
      v.editor.focus();
    }
  };
  return a(r.jsx(R, {
    type: "text",
    ...i,
    onClick: d,
    style: {
      gap: 4,
      height: "100%",
      flexShrink: 0,
      borderRadius: 0,
      padding: "0 5px",
      fontSize: "inherit",
      fontFamily: "inherit",
      color: t ? "#888" : "inherit",
      cursor: t ? "default" : "pointer",
      ...i.style
    },
    children: e
  }));
};
const Q = {
  connecting: {
    color: "#e8a000",
    title: "Connecting..."
  },
  ready: {
    color: "#4caf50",
    title: "Ready"
  },
  error: {
    color: "#f44336",
    title: "Failed"
  },
  offline: {
    color: "#555",
    title: "Offline"
  }
};
const vt = {
  info: "#aaa",
  warn: "#e8a000",
  error: "#f44336"
};
const wt = ({
  status: n,
  onClose: e
}) => {
  const t = g.useRef(null);
  const s = C(m.select.lspLogs);
  g.useEffect(() => {
    var i;
    if ((i = t.current) != null) {
      i.scrollIntoView({
        behavior: "smooth"
      });
    }
  }, [s]);
  return r.jsxs("div", {
    style: {
      width: 340,
      position: "relative",
      background: "#1a1a1a",
      border: "1px solid #2a2a2a"
    },
    children: [r.jsxs(D, {
      align: "center",
      justify: "space-between",
      style: {
        fontSize: 14,
        height: 30
      },
      children: [r.jsxs("div", {
        style: {
          padding: "0 10px"
        },
        children: ["Language Server — ", Q[n].title]
      }), r.jsx(R, {
        type: "text",
        size: "small",
        shape: "square",
        icon: r.jsx(Le, {}),
        onClick: () => e(),
        style: {
          borderRadius: 0,
          height: "100%",
          width: 30
        }
      })]
    }), r.jsx("div", {
      style: {
        height: 1,
        background: "#2a2a2a"
      }
    }), r.jsxs("div", {
      style: {
        maxHeight: 200,
        overflowY: "auto",
        fontFamily: "monospace",
        fontSize: 11,
        lineHeight: "18px",
        padding: "5px 10px",
        wordBreak: "break-word"
      },
      children: [s.length === 0 ? r.jsx("div", {
        style: {
          color: "#666"
        },
        children: "No log entries yet."
      }) : s.map((i, a) => r.jsxs("div", {
        style: {
          color: vt[i.level]
        },
        children: [r.jsx("span", {
          style: {
            color: "#555",
            userSelect: "none"
          },
          children: ye(i.time).format("H:mm:ss")
        }), "\xA0", i.message]
      }, a)), r.jsx("div", {
        ref: t
      })]
    })]
  });
};
const bt = () => {
  const n = C(m.select.lspStatus);
  const [e, t] = g.useState(false);
  const s = () => {
    if (n !== "ready" && n !== "connecting") {
      _.dispatch(m.action.retryLsp());
    }
  };
  return r.jsx(Te, {
    arrow: false,
    open: e,
    onOpenChange: t,
    trigger: "click",
    placement: "topLeft",
    content: r.jsx(wt, {
      status: n,
      onClose: () => t(false)
    }),
    styles: {
      container: {
        padding: 0,
        borderRadius: 0,
        boxShadow: "0 0 10px rgba(0,0,0,.25)"
      }
    },
    children: r.jsxs(L, {
      onClick: s,
      children: [r.jsx("span", {
        style: {
          display: "inline-block",
          width: 9,
          height: 9,
          borderRadius: "50%",
          verticalAlign: "middle",
          background: Q[n].color
        }
      }), Q[n].title]
    })
  });
};
const St = () => {
  const n = F();
  const e = C(A.select.isAdmin);
  const [t, s] = g.useState({
    line: 1,
    col: 1
  });
  const [i, a] = g.useState(4);
  const [d, f] = g.useState(true);
  const [v, l] = g.useState(false);
  const [o, c] = g.useState(false);
  g.useEffect(() => {
    if (n) {
      n.setReadOnly(!e);
    }
  }, [e, n]);
  g.useEffect(() => {
    if (n) {
      n.editor.onDidChangeModelContent(n.save);
    }
  }, [n]);
  g.useEffect(() => {
    if (n) {
      n.editor.onDidChangeCursorPosition(u => {
        s({
          line: u.position.lineNumber,
          col: u.position.column
        });
      });
    }
  }, [n]);
  g.useEffect(() => {
    if (!n) {
      return;
    }
    const u = n.editor.getModel();
    if (!u) {
      return;
    }
    const h = () => {
      const y = u.getOptions();
      a(y.tabSize);
      f(y.insertSpaces);
      l(u.canUndo());
      c(u.canRedo());
    };
    queueMicrotask(h);
    u.onDidChangeContent(h);
  }, [n]);
  return {
    cursor: t,
    tabSize: i,
    insertSpaces: d,
    canRedo: o,
    canUndo: v
  };
};
const jt = () => {
  const n = St();
  const e = F();
  const t = C(m.select.currentSource);
  const [s, i] = g.useState(0);
  const a = g.useRef(new ResizeObserver(([d]) => {
    const f = d.target.clientWidth;
    i(Math.floor(f / 10) * 10);
  }));
  g.useEffect(() => {
    const d = a.current;
    return () => d.disconnect();
  }, []);
  if (e) {
    return r.jsxs(D, {
      align: "center",
      ref: d => {
        if (d) {
          a.current.observe(d);
        }
      },
      onClick: () => e.editor.focus(),
      style: {
        position: "sticky",
        bottom: 0,
        height: 23,
        flexShrink: 0,
        padding: "0 6px",
        fontSize: 11,
        overflow: "hidden",
        userSelect: "none",
        color: "#aaa",
        background: "#1c1c1c",
        fontFamily: "system-ui, sans-serif",
        boxShadow: "0 -2px 2px rgba(0, 0, 0, 0.1)"
      },
      children: [r.jsx(bt, {}), r.jsx("div", {
        style: {
          width: 5
        }
      }), e.readOnly ? r.jsx(L, {
        title: "Editing is disabled for now. You can still view and edit it on Github",
        children: "⊘ Read Only"
      }) : r.jsxs(r.Fragment, {
        children: [r.jsxs(L, {
          onClick: e.format,
          children: [r.jsx(Qe, {
            style: {
              fontSize: 14
            }
          }), s > 350 && "Format"]
        }), r.jsxs(L, {
          onClick: e.undo,
          disabled: !n.canUndo,
          children: [r.jsx(ze, {
            style: {
              fontSize: 14
            }
          }), s > 550 && "Undo"]
        }), r.jsxs(L, {
          onClick: e.redo,
          disabled: !n.canRedo,
          children: [r.jsx(De, {
            style: {
              fontSize: 14
            }
          }), s > 550 && "Redo"]
        }), (n.canUndo || n.canRedo) && r.jsx(Pe, {
          onConfirm: e.clear,
          okText: "Yes",
          cancelText: "No",
          title: "Are you sure to clear all changes?",
          children: r.jsx(L, {
            danger: true,
            children: r.jsx(Ne, {
              style: {
                fontSize: 14
              }
            })
          })
        })]
      }), r.jsx("div", {
        style: {
          flex: 1,
          minWidth: s > 300 ? 20 : 0
        }
      }), s > 325 && r.jsx(r.Fragment, {
        children: r.jsxs(L, {
          onClick: e.goToLine,
          children: ["Ln ", n.cursor.line, ", Col ", n.cursor.col]
        })
      }), s > 700 && r.jsx("div", {
        style: {
          width: 5
        }
      }), s > 750 && r.jsxs(r.Fragment, {
        children: [r.jsxs(L, {
          disabled: true,
          children: [n.insertSpaces ? "Spaces" : "Tab Size", ": ", n.tabSize]
        }), r.jsx("div", {
          style: {
            width: 5
          }
        })]
      }), t && r.jsxs(r.Fragment, {
        children: [r.jsxs(L, {
          disabled: true,
          title: `Version: ${t.version}`,
          children: [r.jsx(Ie, {
            style: {
              fontSize: 14
            }
          }), s > 700 && ve(we(Number(t.version) * 1000))]
        }), s > 700 && r.jsx("div", {
          style: {
            width: 5
          }
        })]
      }), t && r.jsxs(L, {
        href: t == null ? undefined : t.github_url,
        target: "_blank",
        rel: "external alternate",
        style: {
          color: "#6cf",
          flexShrink: 0
        },
        children: [r.jsx(qe, {
          style: {
            fontSize: 14
          }
        }), s > 450 && "View on Github"]
      })]
    });
  }
};
const Et = [{
  label: "Esc",
  command: "escape"
}, "sep", {
  label: "←",
  command: "cursorLeft"
}, {
  label: "↑",
  command: "cursorUp"
}, {
  label: "↓",
  command: "cursorDown"
}, {
  label: "→",
  command: "cursorRight"
}, "sep", {
  label: "Home",
  command: "cursorHome"
}, {
  label: "End",
  command: "cursorEnd"
}];
const _t = () => {
  const n = F();
  if (!n) {
    return null;
  }
  const {
    editor: e
  } = n;
  const t = s => {
    const i = e.getDomNode();
    switch (s) {
      case "escape":
        if (i != null) {
          i.dispatchEvent(new KeyboardEvent("keydown", {
            key: "Escape",
            bubbles: true
          }));
        }
        break;
      default:
        e.trigger("mobile-keybar", s, null);
    }
    e.focus();
  };
  return r.jsx(D, {
    gap: 4,
    align: "center",
    style: {
      overflowX: "auto",
      background: "#1e1e1e",
      borderTop: "1px solid #333",
      padding: "4px 6px",
      flexShrink: 0
    },
    children: Et.map((s, i) => s === "sep" ? r.jsx(N, {
      vertical: true,
      style: {
        margin: 0
      }
    }, i) : r.jsx(R, {
      block: true,
      size: "small",
      onPointerDown: a => {
        a.preventDefault();
        t(s.command);
      },
      style: {
        flex: 1,
        flexShrink: 0,
        color: "#ccc",
        background: "#2d2d2d",
        fontSize: 12,
        fontWeight: 600,
        cursor: "pointer",
        userSelect: "none"
      },
      children: s.label
    }, s.command))
  });
};
function Ct() {
  const n = "virtualKeyboard" in navigator;
  const e = window.matchMedia("(pointer: coarse)").matches && !window.matchMedia("(pointer: fine)").matches;
  return !n && e;
}
const kt = () => {
  const n = le.useBreakpoint();
  const e = C(A.select.isAdmin);
  g.useEffect(() => () => {
    ne(null);
  }, []);
  const t = !n.md;
  return r.jsxs(D, {
    vertical: true,
    style: {
      height: "100%"
    },
    children: [r.jsx(yt, {}), r.jsx(gt, {}), r.jsx("div", {
      style: {
        flex: 1,
        overflow: "hidden"
      },
      children: r.jsx(fe, {
        height: "100%",
        theme: "vs-dark",
        language: "python",
        onMount: (s, i) => {
          ne({
            editor: s,
            monaco: i,
            readOnly: !e
          });
        },
        options: {
          readOnly: !e,
          padding: {
            top: 10,
            bottom: 10
          },
          lineNumbersMinChars: n.xl ? 4 : 3,
          fontSize: 14,
          tabSize: 4,
          insertSpaces: true,
          formatOnPaste: true,
          automaticLayout: true,
          renderWhitespace: "all",
          rulers: [100],
          minimap: {
            enabled: false
          },
          scrollBeyondLastLine: true,
          fontFamily: "\"Fira Code\", \"JetBrains Mono\", Consolas, monospace",
          tabCompletion: "on",
          folding: !t,
          glyphMargin: !t,
          stickyScroll: {
            enabled: !t
          },
          scrollbar: {
            horizontal: t ? "hidden" : "auto"
          }
        }
      })
    }), Ct() && r.jsx(_t, {}), r.jsx(N, {
      style: {
        margin: 0
      }
    }), r.jsx(jt, {})]
  });
};
function Rt(n) {
  const e = ke();
  const [t, s] = g.useState(true);
  const [i, a] = g.useState();
  const [d, f] = g.useState(0);
  g.useEffect(() => {
    async function l() {
      s(true);
      a(undefined);
      if (n) {
        try {
          const [o, c] = await Promise.all([H.get(`/api/source/${n}`).then(({
            data: u
          }) => u), H.get(`/api/source/${n}/code`).then(({
            data: u
          }) => u)]);
          e(m.action.setCurrent({
            source: o,
            code: c
          }));
        } catch (o) {
          a(Z(o));
          e(m.action.setCurrent(null));
        } finally {
          s(false);
        }
      }
    }
    queueMicrotask(l);
  }, [n, e, d]);
  const v = g.useCallback(() => {
    f(l => l + 1);
  }, []);
  return {
    loading: t,
    error: i,
    refresh: v
  };
}
const Tt = ({
  onSelect: n
}) => {
  const {
    token: e
  } = $e.useToken();
  const t = C(m.select.urlHistory);
  if (t == null || !t.length) {
    return null;
  }
  const s = t.map(({
    url: i,
    time: a
  }, d) => ({
    key: i + d,
    onClick: () => n(i),
    label: r.jsxs(r.Fragment, {
      children: [i, r.jsxs(M.Text, {
        type: "secondary",
        style: {
          fontSize: 11,
          textAlign: "right",
          paddingLeft: 5
        },
        children: ["· ", be(a)]
      })]
    })
  }));
  return r.jsx(Oe, {
    trigger: ["click"],
    autoAdjustOverflow: true,
    styles: {
      item: {
        width: 350,
        maxWidth: "90dvh"
      },
      root: {
        height: 300,
        overflow: "auto"
      }
    },
    menu: {
      items: s,
      style: {
        height: "max-content",
        overflow: "hidden"
      }
    },
    children: r.jsxs(R, {
      type: "text",
      size: "small",
      icon: r.jsx(Se, {}),
      style: {
        color: e.colorTextSecondary
      },
      children: ["History ", r.jsx(Ae, {})]
    })
  });
};
const Lt = () => {
  const n = F();
  const e = g.useRef(new AbortController());
  const t = C(m.select.currentSource);
  const [s] = G.useForm();
  const [i, a] = g.useState([]);
  const [d, f] = g.useState(I.idle);
  const v = g.useCallback(() => {
    e.current.abort();
    e.current = new AbortController();
  }, []);
  const l = g.useCallback(async () => {
    v();
    if (t == null || !t.domain || !n) {
      return;
    }
    const o = n.editor.getValue();
    if (!o) {
      return;
    }
    const c = m.select.currentDraft(_.getState());
    if (o !== c) {
      _.dispatch(m.action.pushCodeChange(o));
    }
    try {
      a([]);
      f(I.running);
      const u = await s.validateFields(["url"]);
      const h = Be(u.url);
      s.setFieldValue("url", h);
      _.dispatch(m.action.addNovelUrl(h));
      const y = A.select.authorization(_.getState());
      const p = await fetch(`${je}/api/source/${t.domain}/test`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(y ? {
            Authorization: y
          } : {})
        },
        body: JSON.stringify({
          url: h,
          content: o
        }),
        signal: e.current.signal
      });
      if (!p.ok || !p.body) {
        throw new Error(`HTTP ${p.status}`);
      }
      let x = false;
      const S = new TextDecoder();
      const j = p.body.getReader();
      while (!e.current.signal.aborted) {
        const {
          done: T,
          value: w
        } = await j.read();
        if (T) {
          break;
        }
        const $ = S.decode(w, {
          stream: true
        });
        const U = $.split(`
`).filter(E => E.trim());
        a(E => [...E, ...U]);
        if ($.includes(Ve)) {
          x = true;
        }
      }
      f(x ? I.passed : I.failed);
    } catch (u) {
      a(h => [...h, `<!> ${Z(u)}`]);
      f(I.failed);
    }
  }, [n, t == null ? undefined : t.domain, s, v]);
  g.useEffect(() => {
    if (!n) {
      return;
    }
    const {
      editor: o,
      monaco: {
        KeyMod: c,
        KeyCode: u
      }
    } = n;
    o.addCommand(c.CtrlCmd | u.KeyR, l);
  }, [n, l]);
  return {
    form: s,
    logs: i,
    status: d,
    runTest: l,
    abortTest: v
  };
};
const zt = ({
  form: n,
  source: e
}) => {
  const t = C(m.select.lastTestUrl) || "";
  return r.jsxs(G, {
    form: n,
    layout: "vertical",
    initialValues: {
      url: t
    },
    children: [r.jsxs(D, {
      gap: 10,
      align: "center",
      justify: "space-between",
      children: [r.jsxs("div", {
        children: [r.jsx(M.Text, {
          type: "success",
          children: "*"
        }), " Novel URL"]
      }), r.jsx(Tt, {
        onSelect: s => n.setFieldValue("url", s)
      })]
    }), r.jsx(G.Item, {
      name: "url",
      style: {
        marginBottom: 8,
        marginTop: 4
      },
      rules: [{
        required: true,
        message: "Enter Novel URL to run test"
      }, {
        type: "url",
        message: "Enter a valid URL"
      }],
      children: r.jsx(Me.TextArea, {
        rows: 3,
        size: "large",
        autoComplete: "novel-page-url",
        placeholder: `${e.url}/novel/example`,
        style: {
          resize: "none",
          outline: "none",
          fontFamily: "'IBM Plex Serif', Georgia, serif"
        },
        styles: {
          textarea: {
            overflowX: "hidden",
            overflowY: "hidden",
            scrollbarWidth: "none",
            msOverflowStyle: "none"
          }
        }
      })
    })]
  });
};
const Dt = ({
  logs: n,
  status: e
}) => {
  const [t, s] = Fe.useMessage();
  const i = C(m.select.hasChanges);
  const a = !i || e !== I.passed;
  const [d, f] = g.useState(true);
  const [v, l] = g.useState(false);
  const [o, c] = g.useState();
  g.useEffect(() => {
    (async () => {
      try {
        const y = _.getState();
        const p = m.select.currentSource(y);
        if (!p) {
          return;
        }
        f(true);
        const {
          data: x
        } = await H.get(`/api/source/${p.domain}/pr`);
        c(x);
      } catch {} finally {
        f(false);
      }
    })();
  }, []);
  const u = async () => {
    l(true);
    try {
      const h = _.getState();
      const y = A.select.user(h);
      const p = m.select.currentSource(h);
      const x = m.select.currentDraft(h);
      if (!p || !y) {
        return;
      }
      const S = Ue(n);
      const j = `${window.location.origin}/user/${y.id}`;
      const T = `Update source: ${p.domain}`;
      const w = `> Submitted by [${y.name}](${j})
> From: ${window.location.href}
> File: ${p.github_url}

\`\`\`
${S}
\`\`\``;
      const {
        data: $
      } = await H.post(`/api/source/${p.domain}/pr`, {
        title: T,
        body: w,
        content: x
      });
      c($);
      t.success(`Pull Request #${$.number} submitted!`);
    } catch (h) {
      t.error(Z(h));
    } finally {
      l(false);
    }
  };
  if (!d) {
    return r.jsxs(r.Fragment, {
      children: [s, o && r.jsxs(D, {
        wrap: true,
        gap: 5,
        style: {
          marginBottom: 5
        },
        children: ["Pull Request:", r.jsxs(M.Link, {
          strong: true,
          target: "_blank",
          href: o.url,
          rel: "external alternate",
          style: {
            flex: 1,
            minWidth: 50
          },
          children: ["#", o.number]
        }), r.jsxs(M.Text, {
          type: "secondary",
          children: [r.jsx(tt, {}), " ", o.branch]
        })]
      }), r.jsx(ce, {
        title: i ? a ? "Please ensure the tests are passing before submitting a Pull Request." : undefined : "No code changes to submit",
        children: r.jsxs(R, {
          block: true,
          size: "large",
          type: "primary",
          disabled: a,
          loading: v,
          onClick: u,
          icon: r.jsx(He, {}),
          style: {
            borderRadius: 0
          },
          children: [o ? "Update" : "Submit", " PR"]
        })
      })]
    });
  }
};
const Pt = ({
  status: n
}) => {
  switch (n) {
    case I.passed:
      return r.jsxs(te, {
        size: 6,
        children: [r.jsx(_e, {
          style: {
            color: "#52c41a"
          }
        }), r.jsx(M.Text, {
          type: "success",
          children: "Passed"
        })]
      });
    case I.failed:
      return r.jsxs(te, {
        size: 6,
        children: [r.jsx(Ee, {
          style: {
            color: "#ff4d4f"
          }
        }), r.jsx(M.Text, {
          type: "danger",
          children: "Failed"
        })]
      });
    default:
      return null;
  }
};
const It = () => {
  const n = C(A.select.isAdmin);
  const e = C(m.select.currentSource);
  const {
    form: t,
    status: s,
    logs: i,
    runTest: a,
    abortTest: d
  } = Lt();
  return r.jsxs(r.Fragment, {
    children: [e && r.jsx(zt, {
      form: t,
      source: e
    }), r.jsxs(D, {
      gap: 10,
      align: "center",
      style: {
        marginBottom: 12
      },
      children: [s === I.running ? r.jsx(R, {
        type: "primary",
        onClick: d,
        icon: r.jsx(Ke, {}),
        children: "Stop Test"
      }) : r.jsx(R, {
        type: "primary",
        onClick: a,
        icon: r.jsx(Ge, {}),
        children: "Run Test"
      }), r.jsx(Pt, {
        status: s
      })]
    }), r.jsx(We, {
      status: s,
      logs: i
    }), n && r.jsxs(r.Fragment, {
      children: [r.jsx(N, {
        size: "small"
      }), r.jsx(Dt, {
        status: s,
        logs: i
      })]
    })]
  });
};
const $t = ({
  isEditorCollapsed: n,
  onToggleEditorCollapse: e
}) => {
  const t = C(m.select.currentSource);
  return r.jsxs(r.Fragment, {
    children: [r.jsxs(D, {
      gap: 8,
      align: "center",
      justify: "center",
      style: {
        height: 49,
        fontSize: 16,
        padding: "0 20px",
        background: "#1a1a1a",
        overflow: "hidden",
        position: "relative",
        paddingLeft: 50
      },
      children: [r.jsx(R, {
        type: "text",
        onClick: () => e(),
        icon: n ? r.jsx(ae, {}) : r.jsx(ie, {}),
        style: {
          fontSize: 12,
          background: "#1d1f1f",
          borderRadius: 0,
          position: "absolute",
          top: 0,
          left: 0,
          width: 50,
          height: "100%"
        }
      }), t && r.jsxs(R, {
        type: "link",
        size: "middle",
        href: t.url,
        rel: "nofollow noopener noreferrer",
        target: "_blank",
        style: {
          fontSize: "inherit"
        },
        children: [r.jsx(Ye, {
          url: t.url
        }), t.domain]
      })]
    }), r.jsx(N, {
      size: "small",
      style: {
        margin: 0
      }
    })]
  });
};
const re = "65%";
const se = "35%";
const Ot = () => {
  const n = le.useBreakpoint();
  const [e, t] = g.useState(re);
  const [s, i] = g.useState(se);
  const a = g.useMemo(() => e === 0, [e]);
  const d = g.useMemo(() => s === 0, [s]);
  const f = () => {
    t(0);
    i("100%");
  };
  const v = () => {
    t("100%");
    i(0);
  };
  const l = () => {
    t(re);
    i(se);
  };
  const o = g.useCallback(() => {
    if (a) {
      if (n.xl) {
        l();
      } else {
        v();
      }
    } else {
      f();
    }
  }, [a, n.xl]);
  const c = g.useCallback(() => {
    if (d) {
      if (n.xl) {
        l();
      } else {
        f();
      }
    } else {
      v();
    }
  }, [d, n.xl]);
  g.useEffect(() => {
    if (n.xl === false) {
      if (!d && !a) {
        queueMicrotask(v);
      }
    }
  }, [n.xl, a, d]);
  return {
    editorSize: e,
    setEditorSize: t,
    testerSize: s,
    setTesterSize: i,
    isEditorCollapsed: a,
    isTesterCollapsed: d,
    onToggleEditorCollapse: o,
    onToggleTestPanelCollapse: c
  };
};
const en = () => {
  const n = Ot();
  const {
    domain: e
  } = ge();
  const {
    loading: t,
    error: s,
    refresh: i
  } = Rt(e);
  if (t) {
    return r.jsx(Ce, {
      style: {
        width: "100%"
      }
    });
  } else if (s) {
    return r.jsx(me, {
      error: s,
      title: "Failed to load source",
      onRetry: i
    });
  } else {
    return r.jsxs(B, {
      style: {
        overflow: "hidden",
        height: "calc(100 * var(--visual-vh, 1dvh))"
      },
      onResize: ([a, d]) => {
        const f = a * 100 / (a + d);
        n.setEditorSize(`${Math.round(f)}%`);
        n.setTesterSize(d);
      },
      children: [r.jsxs(B.Panel, {
        size: n.editorSize,
        style: {
          overflow: "hidden"
        },
        collapsible: {
          showCollapsibleIcon: false,
          start: true,
          end: true
        },
        children: [r.jsx(nt, {
          isTestPanelCollapsed: n.isTesterCollapsed,
          onToggleTestPanelCollapse: n.onToggleTestPanelCollapse
        }), r.jsx("div", {
          style: {
            height: "calc(100% - 50px)",
            position: "relative"
          },
          children: r.jsx(kt, {})
        })]
      }), r.jsxs(B.Panel, {
        size: n.testerSize,
        style: {
          overflow: "hidden"
        },
        collapsible: {
          showCollapsibleIcon: false,
          start: true,
          end: true
        },
        children: [r.jsx($t, {
          isEditorCollapsed: n.isEditorCollapsed,
          onToggleEditorCollapse: n.onToggleEditorCollapse
        }), r.jsx(D, {
          vertical: true,
          style: {
            height: "calc(100% - 50px)",
            padding: "15px 10px"
          },
          children: r.jsx(It, {})
        })]
      })]
    });
  }
};
export { en as SourceEditorPage };