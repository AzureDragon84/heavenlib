import { g as Tt, j as Je } from "./vendor-react-DIn3f8FS.js";
function yr(e, n) {
  const t = {};
  return (e[e.length - 1] === "" ? [...e, ""] : e).join((t.padRight ? " " : "") + "," + (t.padLeft === false ? "" : " ")).trim();
}
const xr = /^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u;
const kr = /^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u;
const br = {};
function Un(e, n) {
  return (br.jsx ? kr : xr).test(e);
}
const wr = /[ \t\n\f\r]/g;
function Sr(e) {
  if (typeof e == "object") {
    if (e.type === "text") {
      return Vn(e.value);
    } else {
      return false;
    }
  } else {
    return Vn(e);
  }
}
function Vn(e) {
  return e.replace(wr, "") === "";
}
class je {
  constructor(n, t, r) {
    this.normal = t;
    this.property = n;
    if (r) {
      this.space = r;
    }
  }
}
je.prototype.normal = {};
je.prototype.property = {};
je.prototype.space = undefined;
function At(e, n) {
  const t = {};
  const r = {};
  for (const i of e) {
    Object.assign(t, i.property);
    Object.assign(r, i.normal);
  }
  return new je(t, r, n);
}
function hn(e) {
  return e.toLowerCase();
}
class J {
  constructor(n, t) {
    this.attribute = t;
    this.property = n;
  }
}
J.prototype.attribute = "";
J.prototype.booleanish = false;
J.prototype.boolean = false;
J.prototype.commaOrSpaceSeparated = false;
J.prototype.commaSeparated = false;
J.prototype.defined = false;
J.prototype.mustUseProperty = false;
J.prototype.number = false;
J.prototype.overloadedBoolean = false;
J.prototype.property = "";
J.prototype.spaceSeparated = false;
J.prototype.space = undefined;
let Cr = 0;
const D = ke();
const W = ke();
const mn = ke();
const k = ke();
const q = ke();
const Ie = ke();
const ee = ke();
function ke() {
  return 2 ** ++Cr;
}
const dn = Object.freeze(Object.defineProperty({
  __proto__: null,
  boolean: D,
  booleanish: W,
  commaOrSpaceSeparated: ee,
  commaSeparated: Ie,
  number: k,
  overloadedBoolean: mn,
  spaceSeparated: q
}, Symbol.toStringTag, {
  value: "Module"
}));
const Ze = Object.keys(dn);
class Cn extends J {
  constructor(n, t, r, i) {
    let l = -1;
    super(n, t);
    qn(this, "space", i);
    if (typeof r == "number") {
      while (++l < Ze.length) {
        const o = Ze[l];
        qn(this, Ze[l], (r & dn[o]) === dn[o]);
      }
    }
  }
}
Cn.prototype.defined = true;
function qn(e, n, t) {
  if (t) {
    e[n] = t;
  }
}
function Ae(e) {
  const n = {};
  const t = {};
  for (const [r, i] of Object.entries(e.properties)) {
    const l = new Cn(r, e.transform(e.attributes || {}, r), i, e.space);
    if (e.mustUseProperty && e.mustUseProperty.includes(r)) {
      l.mustUseProperty = true;
    }
    n[r] = l;
    t[hn(r)] = r;
    t[hn(l.attribute)] = r;
  }
  return new je(n, t, e.space);
}
const Pt = Ae({
  properties: {
    ariaActiveDescendant: null,
    ariaAtomic: W,
    ariaAutoComplete: null,
    ariaBusy: W,
    ariaChecked: W,
    ariaColCount: k,
    ariaColIndex: k,
    ariaColSpan: k,
    ariaControls: q,
    ariaCurrent: null,
    ariaDescribedBy: q,
    ariaDetails: null,
    ariaDisabled: W,
    ariaDropEffect: q,
    ariaErrorMessage: null,
    ariaExpanded: W,
    ariaFlowTo: q,
    ariaGrabbed: W,
    ariaHasPopup: null,
    ariaHidden: W,
    ariaInvalid: null,
    ariaKeyShortcuts: null,
    ariaLabel: null,
    ariaLabelledBy: q,
    ariaLevel: k,
    ariaLive: null,
    ariaModal: W,
    ariaMultiLine: W,
    ariaMultiSelectable: W,
    ariaOrientation: null,
    ariaOwns: q,
    ariaPlaceholder: null,
    ariaPosInSet: k,
    ariaPressed: W,
    ariaReadOnly: W,
    ariaRelevant: null,
    ariaRequired: W,
    ariaRoleDescription: q,
    ariaRowCount: k,
    ariaRowIndex: k,
    ariaRowSpan: k,
    ariaSelected: W,
    ariaSetSize: k,
    ariaSort: null,
    ariaValueMax: k,
    ariaValueMin: k,
    ariaValueNow: k,
    ariaValueText: null,
    role: null
  },
  transform(e, n) {
    if (n === "role") {
      return n;
    } else {
      return "aria-" + n.slice(4).toLowerCase();
    }
  }
});
function zt(e, n) {
  if (n in e) {
    return e[n];
  } else {
    return n;
  }
}
function Lt(e, n) {
  return zt(e, n.toLowerCase());
}
const Er = Ae({
  attributes: {
    acceptcharset: "accept-charset",
    classname: "class",
    htmlfor: "for",
    httpequiv: "http-equiv"
  },
  mustUseProperty: ["checked", "multiple", "muted", "selected"],
  properties: {
    abbr: null,
    accept: Ie,
    acceptCharset: q,
    accessKey: q,
    action: null,
    allow: null,
    allowFullScreen: D,
    allowPaymentRequest: D,
    allowUserMedia: D,
    alt: null,
    as: null,
    async: D,
    autoCapitalize: null,
    autoComplete: q,
    autoFocus: D,
    autoPlay: D,
    blocking: q,
    capture: null,
    charSet: null,
    checked: D,
    cite: null,
    className: q,
    cols: k,
    colSpan: null,
    content: null,
    contentEditable: W,
    controls: D,
    controlsList: q,
    coords: k | Ie,
    crossOrigin: null,
    data: null,
    dateTime: null,
    decoding: null,
    default: D,
    defer: D,
    dir: null,
    dirName: null,
    disabled: D,
    download: mn,
    draggable: W,
    encType: null,
    enterKeyHint: null,
    fetchPriority: null,
    form: null,
    formAction: null,
    formEncType: null,
    formMethod: null,
    formNoValidate: D,
    formTarget: null,
    headers: q,
    height: k,
    hidden: mn,
    high: k,
    href: null,
    hrefLang: null,
    htmlFor: q,
    httpEquiv: q,
    id: null,
    imageSizes: null,
    imageSrcSet: null,
    inert: D,
    inputMode: null,
    integrity: null,
    is: null,
    isMap: D,
    itemId: null,
    itemProp: q,
    itemRef: q,
    itemScope: D,
    itemType: q,
    kind: null,
    label: null,
    lang: null,
    language: null,
    list: null,
    loading: null,
    loop: D,
    low: k,
    manifest: null,
    max: null,
    maxLength: k,
    media: null,
    method: null,
    min: null,
    minLength: k,
    multiple: D,
    muted: D,
    name: null,
    nonce: null,
    noModule: D,
    noValidate: D,
    onAbort: null,
    onAfterPrint: null,
    onAuxClick: null,
    onBeforeMatch: null,
    onBeforePrint: null,
    onBeforeToggle: null,
    onBeforeUnload: null,
    onBlur: null,
    onCancel: null,
    onCanPlay: null,
    onCanPlayThrough: null,
    onChange: null,
    onClick: null,
    onClose: null,
    onContextLost: null,
    onContextMenu: null,
    onContextRestored: null,
    onCopy: null,
    onCueChange: null,
    onCut: null,
    onDblClick: null,
    onDrag: null,
    onDragEnd: null,
    onDragEnter: null,
    onDragExit: null,
    onDragLeave: null,
    onDragOver: null,
    onDragStart: null,
    onDrop: null,
    onDurationChange: null,
    onEmptied: null,
    onEnded: null,
    onError: null,
    onFocus: null,
    onFormData: null,
    onHashChange: null,
    onInput: null,
    onInvalid: null,
    onKeyDown: null,
    onKeyPress: null,
    onKeyUp: null,
    onLanguageChange: null,
    onLoad: null,
    onLoadedData: null,
    onLoadedMetadata: null,
    onLoadEnd: null,
    onLoadStart: null,
    onMessage: null,
    onMessageError: null,
    onMouseDown: null,
    onMouseEnter: null,
    onMouseLeave: null,
    onMouseMove: null,
    onMouseOut: null,
    onMouseOver: null,
    onMouseUp: null,
    onOffline: null,
    onOnline: null,
    onPageHide: null,
    onPageShow: null,
    onPaste: null,
    onPause: null,
    onPlay: null,
    onPlaying: null,
    onPopState: null,
    onProgress: null,
    onRateChange: null,
    onRejectionHandled: null,
    onReset: null,
    onResize: null,
    onScroll: null,
    onScrollEnd: null,
    onSecurityPolicyViolation: null,
    onSeeked: null,
    onSeeking: null,
    onSelect: null,
    onSlotChange: null,
    onStalled: null,
    onStorage: null,
    onSubmit: null,
    onSuspend: null,
    onTimeUpdate: null,
    onToggle: null,
    onUnhandledRejection: null,
    onUnload: null,
    onVolumeChange: null,
    onWaiting: null,
    onWheel: null,
    open: D,
    optimum: k,
    pattern: null,
    ping: q,
    placeholder: null,
    playsInline: D,
    popover: null,
    popoverTarget: null,
    popoverTargetAction: null,
    poster: null,
    preload: null,
    readOnly: D,
    referrerPolicy: null,
    rel: q,
    required: D,
    reversed: D,
    rows: k,
    rowSpan: k,
    sandbox: q,
    scope: null,
    scoped: D,
    seamless: D,
    selected: D,
    shadowRootClonable: D,
    shadowRootDelegatesFocus: D,
    shadowRootMode: null,
    shape: null,
    size: k,
    sizes: null,
    slot: null,
    span: k,
    spellCheck: W,
    src: null,
    srcDoc: null,
    srcLang: null,
    srcSet: null,
    start: k,
    step: null,
    style: null,
    tabIndex: k,
    target: null,
    title: null,
    translate: null,
    type: null,
    typeMustMatch: D,
    useMap: null,
    value: W,
    width: k,
    wrap: null,
    writingSuggestions: null,
    align: null,
    aLink: null,
    archive: q,
    axis: null,
    background: null,
    bgColor: null,
    border: k,
    borderColor: null,
    bottomMargin: k,
    cellPadding: null,
    cellSpacing: null,
    char: null,
    charOff: null,
    classId: null,
    clear: null,
    code: null,
    codeBase: null,
    codeType: null,
    color: null,
    compact: D,
    declare: D,
    event: null,
    face: null,
    frame: null,
    frameBorder: null,
    hSpace: k,
    leftMargin: k,
    link: null,
    longDesc: null,
    lowSrc: null,
    marginHeight: k,
    marginWidth: k,
    noResize: D,
    noHref: D,
    noShade: D,
    noWrap: D,
    object: null,
    profile: null,
    prompt: null,
    rev: null,
    rightMargin: k,
    rules: null,
    scheme: null,
    scrolling: W,
    standby: null,
    summary: null,
    text: null,
    topMargin: k,
    valueType: null,
    version: null,
    vAlign: null,
    vLink: null,
    vSpace: k,
    allowTransparency: null,
    autoCorrect: null,
    autoSave: null,
    disablePictureInPicture: D,
    disableRemotePlayback: D,
    prefix: null,
    property: null,
    results: k,
    security: null,
    unselectable: null
  },
  space: "html",
  transform: Lt
});
const Ir = Ae({
  attributes: {
    accentHeight: "accent-height",
    alignmentBaseline: "alignment-baseline",
    arabicForm: "arabic-form",
    baselineShift: "baseline-shift",
    capHeight: "cap-height",
    className: "class",
    clipPath: "clip-path",
    clipRule: "clip-rule",
    colorInterpolation: "color-interpolation",
    colorInterpolationFilters: "color-interpolation-filters",
    colorProfile: "color-profile",
    colorRendering: "color-rendering",
    crossOrigin: "crossorigin",
    dataType: "datatype",
    dominantBaseline: "dominant-baseline",
    enableBackground: "enable-background",
    fillOpacity: "fill-opacity",
    fillRule: "fill-rule",
    floodColor: "flood-color",
    floodOpacity: "flood-opacity",
    fontFamily: "font-family",
    fontSize: "font-size",
    fontSizeAdjust: "font-size-adjust",
    fontStretch: "font-stretch",
    fontStyle: "font-style",
    fontVariant: "font-variant",
    fontWeight: "font-weight",
    glyphName: "glyph-name",
    glyphOrientationHorizontal: "glyph-orientation-horizontal",
    glyphOrientationVertical: "glyph-orientation-vertical",
    hrefLang: "hreflang",
    horizAdvX: "horiz-adv-x",
    horizOriginX: "horiz-origin-x",
    horizOriginY: "horiz-origin-y",
    imageRendering: "image-rendering",
    letterSpacing: "letter-spacing",
    lightingColor: "lighting-color",
    markerEnd: "marker-end",
    markerMid: "marker-mid",
    markerStart: "marker-start",
    navDown: "nav-down",
    navDownLeft: "nav-down-left",
    navDownRight: "nav-down-right",
    navLeft: "nav-left",
    navNext: "nav-next",
    navPrev: "nav-prev",
    navRight: "nav-right",
    navUp: "nav-up",
    navUpLeft: "nav-up-left",
    navUpRight: "nav-up-right",
    onAbort: "onabort",
    onActivate: "onactivate",
    onAfterPrint: "onafterprint",
    onBeforePrint: "onbeforeprint",
    onBegin: "onbegin",
    onCancel: "oncancel",
    onCanPlay: "oncanplay",
    onCanPlayThrough: "oncanplaythrough",
    onChange: "onchange",
    onClick: "onclick",
    onClose: "onclose",
    onCopy: "oncopy",
    onCueChange: "oncuechange",
    onCut: "oncut",
    onDblClick: "ondblclick",
    onDrag: "ondrag",
    onDragEnd: "ondragend",
    onDragEnter: "ondragenter",
    onDragExit: "ondragexit",
    onDragLeave: "ondragleave",
    onDragOver: "ondragover",
    onDragStart: "ondragstart",
    onDrop: "ondrop",
    onDurationChange: "ondurationchange",
    onEmptied: "onemptied",
    onEnd: "onend",
    onEnded: "onended",
    onError: "onerror",
    onFocus: "onfocus",
    onFocusIn: "onfocusin",
    onFocusOut: "onfocusout",
    onHashChange: "onhashchange",
    onInput: "oninput",
    onInvalid: "oninvalid",
    onKeyDown: "onkeydown",
    onKeyPress: "onkeypress",
    onKeyUp: "onkeyup",
    onLoad: "onload",
    onLoadedData: "onloadeddata",
    onLoadedMetadata: "onloadedmetadata",
    onLoadStart: "onloadstart",
    onMessage: "onmessage",
    onMouseDown: "onmousedown",
    onMouseEnter: "onmouseenter",
    onMouseLeave: "onmouseleave",
    onMouseMove: "onmousemove",
    onMouseOut: "onmouseout",
    onMouseOver: "onmouseover",
    onMouseUp: "onmouseup",
    onMouseWheel: "onmousewheel",
    onOffline: "onoffline",
    onOnline: "ononline",
    onPageHide: "onpagehide",
    onPageShow: "onpageshow",
    onPaste: "onpaste",
    onPause: "onpause",
    onPlay: "onplay",
    onPlaying: "onplaying",
    onPopState: "onpopstate",
    onProgress: "onprogress",
    onRateChange: "onratechange",
    onRepeat: "onrepeat",
    onReset: "onreset",
    onResize: "onresize",
    onScroll: "onscroll",
    onSeeked: "onseeked",
    onSeeking: "onseeking",
    onSelect: "onselect",
    onShow: "onshow",
    onStalled: "onstalled",
    onStorage: "onstorage",
    onSubmit: "onsubmit",
    onSuspend: "onsuspend",
    onTimeUpdate: "ontimeupdate",
    onToggle: "ontoggle",
    onUnload: "onunload",
    onVolumeChange: "onvolumechange",
    onWaiting: "onwaiting",
    onZoom: "onzoom",
    overlinePosition: "overline-position",
    overlineThickness: "overline-thickness",
    paintOrder: "paint-order",
    panose1: "panose-1",
    pointerEvents: "pointer-events",
    referrerPolicy: "referrerpolicy",
    renderingIntent: "rendering-intent",
    shapeRendering: "shape-rendering",
    stopColor: "stop-color",
    stopOpacity: "stop-opacity",
    strikethroughPosition: "strikethrough-position",
    strikethroughThickness: "strikethrough-thickness",
    strokeDashArray: "stroke-dasharray",
    strokeDashOffset: "stroke-dashoffset",
    strokeLineCap: "stroke-linecap",
    strokeLineJoin: "stroke-linejoin",
    strokeMiterLimit: "stroke-miterlimit",
    strokeOpacity: "stroke-opacity",
    strokeWidth: "stroke-width",
    tabIndex: "tabindex",
    textAnchor: "text-anchor",
    textDecoration: "text-decoration",
    textRendering: "text-rendering",
    transformOrigin: "transform-origin",
    typeOf: "typeof",
    underlinePosition: "underline-position",
    underlineThickness: "underline-thickness",
    unicodeBidi: "unicode-bidi",
    unicodeRange: "unicode-range",
    unitsPerEm: "units-per-em",
    vAlphabetic: "v-alphabetic",
    vHanging: "v-hanging",
    vIdeographic: "v-ideographic",
    vMathematical: "v-mathematical",
    vectorEffect: "vector-effect",
    vertAdvY: "vert-adv-y",
    vertOriginX: "vert-origin-x",
    vertOriginY: "vert-origin-y",
    wordSpacing: "word-spacing",
    writingMode: "writing-mode",
    xHeight: "x-height",
    playbackOrder: "playbackorder",
    timelineBegin: "timelinebegin"
  },
  properties: {
    about: ee,
    accentHeight: k,
    accumulate: null,
    additive: null,
    alignmentBaseline: null,
    alphabetic: k,
    amplitude: k,
    arabicForm: null,
    ascent: k,
    attributeName: null,
    attributeType: null,
    azimuth: k,
    bandwidth: null,
    baselineShift: null,
    baseFrequency: null,
    baseProfile: null,
    bbox: null,
    begin: null,
    bias: k,
    by: null,
    calcMode: null,
    capHeight: k,
    className: q,
    clip: null,
    clipPath: null,
    clipPathUnits: null,
    clipRule: null,
    color: null,
    colorInterpolation: null,
    colorInterpolationFilters: null,
    colorProfile: null,
    colorRendering: null,
    content: null,
    contentScriptType: null,
    contentStyleType: null,
    crossOrigin: null,
    cursor: null,
    cx: null,
    cy: null,
    d: null,
    dataType: null,
    defaultAction: null,
    descent: k,
    diffuseConstant: k,
    direction: null,
    display: null,
    dur: null,
    divisor: k,
    dominantBaseline: null,
    download: D,
    dx: null,
    dy: null,
    edgeMode: null,
    editable: null,
    elevation: k,
    enableBackground: null,
    end: null,
    event: null,
    exponent: k,
    externalResourcesRequired: null,
    fill: null,
    fillOpacity: k,
    fillRule: null,
    filter: null,
    filterRes: null,
    filterUnits: null,
    floodColor: null,
    floodOpacity: null,
    focusable: null,
    focusHighlight: null,
    fontFamily: null,
    fontSize: null,
    fontSizeAdjust: null,
    fontStretch: null,
    fontStyle: null,
    fontVariant: null,
    fontWeight: null,
    format: null,
    fr: null,
    from: null,
    fx: null,
    fy: null,
    g1: Ie,
    g2: Ie,
    glyphName: Ie,
    glyphOrientationHorizontal: null,
    glyphOrientationVertical: null,
    glyphRef: null,
    gradientTransform: null,
    gradientUnits: null,
    handler: null,
    hanging: k,
    hatchContentUnits: null,
    hatchUnits: null,
    height: null,
    href: null,
    hrefLang: null,
    horizAdvX: k,
    horizOriginX: k,
    horizOriginY: k,
    id: null,
    ideographic: k,
    imageRendering: null,
    initialVisibility: null,
    in: null,
    in2: null,
    intercept: k,
    k,
    k1: k,
    k2: k,
    k3: k,
    k4: k,
    kernelMatrix: ee,
    kernelUnitLength: null,
    keyPoints: null,
    keySplines: null,
    keyTimes: null,
    kerning: null,
    lang: null,
    lengthAdjust: null,
    letterSpacing: null,
    lightingColor: null,
    limitingConeAngle: k,
    local: null,
    markerEnd: null,
    markerMid: null,
    markerStart: null,
    markerHeight: null,
    markerUnits: null,
    markerWidth: null,
    mask: null,
    maskContentUnits: null,
    maskUnits: null,
    mathematical: null,
    max: null,
    media: null,
    mediaCharacterEncoding: null,
    mediaContentEncodings: null,
    mediaSize: k,
    mediaTime: null,
    method: null,
    min: null,
    mode: null,
    name: null,
    navDown: null,
    navDownLeft: null,
    navDownRight: null,
    navLeft: null,
    navNext: null,
    navPrev: null,
    navRight: null,
    navUp: null,
    navUpLeft: null,
    navUpRight: null,
    numOctaves: null,
    observer: null,
    offset: null,
    onAbort: null,
    onActivate: null,
    onAfterPrint: null,
    onBeforePrint: null,
    onBegin: null,
    onCancel: null,
    onCanPlay: null,
    onCanPlayThrough: null,
    onChange: null,
    onClick: null,
    onClose: null,
    onCopy: null,
    onCueChange: null,
    onCut: null,
    onDblClick: null,
    onDrag: null,
    onDragEnd: null,
    onDragEnter: null,
    onDragExit: null,
    onDragLeave: null,
    onDragOver: null,
    onDragStart: null,
    onDrop: null,
    onDurationChange: null,
    onEmptied: null,
    onEnd: null,
    onEnded: null,
    onError: null,
    onFocus: null,
    onFocusIn: null,
    onFocusOut: null,
    onHashChange: null,
    onInput: null,
    onInvalid: null,
    onKeyDown: null,
    onKeyPress: null,
    onKeyUp: null,
    onLoad: null,
    onLoadedData: null,
    onLoadedMetadata: null,
    onLoadStart: null,
    onMessage: null,
    onMouseDown: null,
    onMouseEnter: null,
    onMouseLeave: null,
    onMouseMove: null,
    onMouseOut: null,
    onMouseOver: null,
    onMouseUp: null,
    onMouseWheel: null,
    onOffline: null,
    onOnline: null,
    onPageHide: null,
    onPageShow: null,
    onPaste: null,
    onPause: null,
    onPlay: null,
    onPlaying: null,
    onPopState: null,
    onProgress: null,
    onRateChange: null,
    onRepeat: null,
    onReset: null,
    onResize: null,
    onScroll: null,
    onSeeked: null,
    onSeeking: null,
    onSelect: null,
    onShow: null,
    onStalled: null,
    onStorage: null,
    onSubmit: null,
    onSuspend: null,
    onTimeUpdate: null,
    onToggle: null,
    onUnload: null,
    onVolumeChange: null,
    onWaiting: null,
    onZoom: null,
    opacity: null,
    operator: null,
    order: null,
    orient: null,
    orientation: null,
    origin: null,
    overflow: null,
    overlay: null,
    overlinePosition: k,
    overlineThickness: k,
    paintOrder: null,
    panose1: null,
    path: null,
    pathLength: k,
    patternContentUnits: null,
    patternTransform: null,
    patternUnits: null,
    phase: null,
    ping: q,
    pitch: null,
    playbackOrder: null,
    pointerEvents: null,
    points: null,
    pointsAtX: k,
    pointsAtY: k,
    pointsAtZ: k,
    preserveAlpha: null,
    preserveAspectRatio: null,
    primitiveUnits: null,
    propagate: null,
    property: ee,
    r: null,
    radius: null,
    referrerPolicy: null,
    refX: null,
    refY: null,
    rel: ee,
    rev: ee,
    renderingIntent: null,
    repeatCount: null,
    repeatDur: null,
    requiredExtensions: ee,
    requiredFeatures: ee,
    requiredFonts: ee,
    requiredFormats: ee,
    resource: null,
    restart: null,
    result: null,
    rotate: null,
    rx: null,
    ry: null,
    scale: null,
    seed: null,
    shapeRendering: null,
    side: null,
    slope: null,
    snapshotTime: null,
    specularConstant: k,
    specularExponent: k,
    spreadMethod: null,
    spacing: null,
    startOffset: null,
    stdDeviation: null,
    stemh: null,
    stemv: null,
    stitchTiles: null,
    stopColor: null,
    stopOpacity: null,
    strikethroughPosition: k,
    strikethroughThickness: k,
    string: null,
    stroke: null,
    strokeDashArray: ee,
    strokeDashOffset: null,
    strokeLineCap: null,
    strokeLineJoin: null,
    strokeMiterLimit: k,
    strokeOpacity: k,
    strokeWidth: null,
    style: null,
    surfaceScale: k,
    syncBehavior: null,
    syncBehaviorDefault: null,
    syncMaster: null,
    syncTolerance: null,
    syncToleranceDefault: null,
    systemLanguage: ee,
    tabIndex: k,
    tableValues: null,
    target: null,
    targetX: k,
    targetY: k,
    textAnchor: null,
    textDecoration: null,
    textRendering: null,
    textLength: null,
    timelineBegin: null,
    title: null,
    transformBehavior: null,
    type: null,
    typeOf: ee,
    to: null,
    transform: null,
    transformOrigin: null,
    u1: null,
    u2: null,
    underlinePosition: k,
    underlineThickness: k,
    unicode: null,
    unicodeBidi: null,
    unicodeRange: null,
    unitsPerEm: k,
    values: null,
    vAlphabetic: k,
    vMathematical: k,
    vectorEffect: null,
    vHanging: k,
    vIdeographic: k,
    version: null,
    vertAdvY: k,
    vertOriginX: k,
    vertOriginY: k,
    viewBox: null,
    viewTarget: null,
    visibility: null,
    width: null,
    widths: null,
    wordSpacing: null,
    writingMode: null,
    x: null,
    x1: null,
    x2: null,
    xChannelSelector: null,
    xHeight: k,
    y: null,
    y1: null,
    y2: null,
    yChannelSelector: null,
    z: null,
    zoomAndPan: null
  },
  space: "svg",
  transform: zt
});
const vt = Ae({
  properties: {
    xLinkActuate: null,
    xLinkArcRole: null,
    xLinkHref: null,
    xLinkRole: null,
    xLinkShow: null,
    xLinkTitle: null,
    xLinkType: null
  },
  space: "xlink",
  transform(e, n) {
    return "xlink:" + n.slice(5).toLowerCase();
  }
});
const Dt = Ae({
  attributes: {
    xmlnsxlink: "xmlns:xlink"
  },
  properties: {
    xmlnsXLink: null,
    xmlns: null
  },
  space: "xmlns",
  transform: Lt
});
const Ot = Ae({
  properties: {
    xmlBase: null,
    xmlLang: null,
    xmlSpace: null
  },
  space: "xml",
  transform(e, n) {
    return "xml:" + n.slice(3).toLowerCase();
  }
});
const Tr = {
  classId: "classID",
  dataType: "datatype",
  itemId: "itemID",
  strokeDashArray: "strokeDasharray",
  strokeDashOffset: "strokeDashoffset",
  strokeLineCap: "strokeLinecap",
  strokeLineJoin: "strokeLinejoin",
  strokeMiterLimit: "strokeMiterlimit",
  typeOf: "typeof",
  xLinkActuate: "xlinkActuate",
  xLinkArcRole: "xlinkArcrole",
  xLinkHref: "xlinkHref",
  xLinkRole: "xlinkRole",
  xLinkShow: "xlinkShow",
  xLinkTitle: "xlinkTitle",
  xLinkType: "xlinkType",
  xmlnsXLink: "xmlnsXlink"
};
const Ar = /[A-Z]/g;
const $n = /-[a-z]/g;
const Pr = /^data[-\w.:]+$/i;
function zr(e, n) {
  const t = hn(n);
  let r = n;
  let i = J;
  if (t in e.normal) {
    return e.property[e.normal[t]];
  }
  if (t.length > 4 && t.slice(0, 4) === "data" && Pr.test(n)) {
    if (n.charAt(4) === "-") {
      const l = n.slice(5).replace($n, vr);
      r = "data" + l.charAt(0).toUpperCase() + l.slice(1);
    } else {
      const l = n.slice(4);
      if (!$n.test(l)) {
        let o = l.replace(Ar, Lr);
        if (o.charAt(0) !== "-") {
          o = "-" + o;
        }
        n = "data" + o;
      }
    }
    i = Cn;
  }
  return new i(r, n);
}
function Lr(e) {
  return "-" + e.toLowerCase();
}
function vr(e) {
  return e.charAt(1).toUpperCase();
}
const Dr = At([Pt, Er, vt, Dt, Ot], "html");
const En = At([Pt, Ir, vt, Dt, Ot], "svg");
function Or(e) {
  return e.join(" ").trim();
}
var Ce = {};
var en;
var Wn;
function _r() {
  if (Wn) {
    return en;
  }
  Wn = 1;
  var e = /\/\*[^*]*\*+([^/*][^*]*\*+)*\//g;
  var n = /\n/g;
  var t = /^\s*/;
  var r = /^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/;
  var i = /^:\s*/;
  var l = /^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/;
  var o = /^[;\s]*/;
  var u = /^\s+|\s+$/g;
  var c = `
`;
  var a = "/";
  var s = "*";
  var f = "";
  var d = "comment";
  var p = "declaration";
  function w(I, x) {
    if (typeof I != "string") {
      throw new TypeError("First argument must be a string");
    }
    if (!I) {
      return [];
    }
    x = x || {};
    var L = 1;
    var E = 1;
    function B(P) {
      var S = P.match(n);
      if (S) {
        L += S.length;
      }
      var M = P.lastIndexOf(c);
      E = ~M ? P.length - M : E + P.length;
    }
    function H() {
      var P = {
        line: L,
        column: E
      };
      return function (S) {
        S.position = new y(P);
        F();
        return S;
      };
    }
    function y(P) {
      this.start = P;
      this.end = {
        line: L,
        column: E
      };
      this.source = x.source;
    }
    y.prototype.content = I;
    function _(P) {
      var S = new Error(x.source + ":" + L + ":" + E + ": " + P);
      S.reason = P;
      S.filename = x.source;
      S.line = L;
      S.column = E;
      S.source = I;
      if (!x.silent) {
        throw S;
      }
    }
    function U(P) {
      var S = P.exec(I);
      if (S) {
        var M = S[0];
        B(M);
        I = I.slice(M.length);
        return S;
      }
    }
    function F() {
      U(t);
    }
    function R(P) {
      var S;
      for (P = P || []; S = A();) {
        if (S !== false) {
          P.push(S);
        }
      }
      return P;
    }
    function A() {
      var P = H();
      if (a == I.charAt(0) && s == I.charAt(1)) {
        for (var S = 2; f != I.charAt(S) && (s != I.charAt(S) || a != I.charAt(S + 1));) {
          ++S;
        }
        S += 2;
        if (f === I.charAt(S - 1)) {
          return _("End of comment missing");
        }
        var M = I.slice(2, S - 2);
        E += 2;
        B(M);
        I = I.slice(S);
        E += 2;
        return P({
          type: d,
          comment: M
        });
      }
    }
    function T() {
      var P = H();
      var S = U(r);
      if (S) {
        A();
        if (!U(i)) {
          return _("property missing ':'");
        }
        var M = U(l);
        var Y = P({
          type: p,
          property: C(S[0].replace(e, f)),
          value: M ? C(M[0].replace(e, f)) : f
        });
        U(o);
        return Y;
      }
    }
    function V() {
      var P = [];
      R(P);
      for (var S; S = T();) {
        if (S !== false) {
          P.push(S);
          R(P);
        }
      }
      return P;
    }
    F();
    return V();
  }
  function C(I) {
    if (I) {
      return I.replace(u, f);
    } else {
      return f;
    }
  }
  en = w;
  return en;
}
var Yn;
function Nr() {
  if (Yn) {
    return Ce;
  }
  Yn = 1;
  var e = Ce && Ce.__importDefault || function (r) {
    if (r && r.__esModule) {
      return r;
    } else {
      return {
        default: r
      };
    }
  };
  Object.defineProperty(Ce, "__esModule", {
    value: true
  });
  Ce.default = t;
  const n = e(_r());
  function t(r, i) {
    let l = null;
    if (!r || typeof r != "string") {
      return l;
    }
    const o = (0, n.default)(r);
    const u = typeof i == "function";
    o.forEach(c => {
      if (c.type !== "declaration") {
        return;
      }
      const {
        property: a,
        value: s
      } = c;
      if (u) {
        i(a, s, c);
      } else if (s) {
        l = l || {};
        l[a] = s;
      }
    });
    return l;
  }
  return Ce;
}
var De = {};
var Xn;
function Fr() {
  if (Xn) {
    return De;
  }
  Xn = 1;
  Object.defineProperty(De, "__esModule", {
    value: true
  });
  De.camelCase = undefined;
  var e = /^--[a-zA-Z0-9_-]+$/;
  var n = /-([a-z])/g;
  var t = /^[^-]+$/;
  var r = /^-(webkit|moz|ms|o|khtml)-/;
  var i = /^-(ms)-/;
  function l(a) {
    return !a || t.test(a) || e.test(a);
  }
  function o(a, s) {
    return s.toUpperCase();
  }
  function u(a, s) {
    return `${s}-`;
  }
  function c(a, s = {}) {
    if (l(a)) {
      return a;
    } else {
      a = a.toLowerCase();
      if (s.reactCompat) {
        a = a.replace(i, u);
      } else {
        a = a.replace(r, u);
      }
      return a.replace(n, o);
    }
  }
  De.camelCase = c;
  return De;
}
var Oe;
var Qn;
function Rr() {
  if (Qn) {
    return Oe;
  }
  Qn = 1;
  var e = Oe && Oe.__importDefault || function (i) {
    if (i && i.__esModule) {
      return i;
    } else {
      return {
        default: i
      };
    }
  };
  var n = e(Nr());
  var t = Fr();
  function r(i, l) {
    var o = {};
    if (!!i && typeof i == "string") {
      (0, n.default)(i, function (u, c) {
        if (u && c) {
          o[(0, t.camelCase)(u, l)] = c;
        }
      });
    }
    return o;
  }
  r.default = r;
  Oe = r;
  return Oe;
}
var Mr = Rr();
const Br = Tt(Mr);
const _t = Nt("end");
const In = Nt("start");
function Nt(e) {
  return n;
  function n(t) {
    const r = t && t.position && t.position[e] || {};
    if (typeof r.line == "number" && r.line > 0 && typeof r.column == "number" && r.column > 0) {
      return {
        line: r.line,
        column: r.column,
        offset: typeof r.offset == "number" && r.offset > -1 ? r.offset : undefined
      };
    }
  }
}
function jr(e) {
  const n = In(e);
  const t = _t(e);
  if (n && t) {
    return {
      start: n,
      end: t
    };
  }
}
function Fe(e) {
  if (!e || typeof e != "object") {
    return "";
  } else if ("position" in e || "type" in e) {
    return Kn(e.position);
  } else if ("start" in e || "end" in e) {
    return Kn(e);
  } else if ("line" in e || "column" in e) {
    return gn(e);
  } else {
    return "";
  }
}
function gn(e) {
  return Gn(e && e.line) + ":" + Gn(e && e.column);
}
function Kn(e) {
  return gn(e && e.start) + "-" + gn(e && e.end);
}
function Gn(e) {
  if (e && typeof e == "number") {
    return e;
  } else {
    return 1;
  }
}
class Q extends Error {
  constructor(n, t, r) {
    super();
    if (typeof t == "string") {
      r = t;
      t = undefined;
    }
    let i = "";
    let l = {};
    let o = false;
    if (t) {
      if ("line" in t && "column" in t) {
        l = {
          place: t
        };
      } else if ("start" in t && "end" in t) {
        l = {
          place: t
        };
      } else if ("type" in t) {
        l = {
          ancestors: [t],
          place: t.position
        };
      } else {
        l = {
          ...t
        };
      }
    }
    if (typeof n == "string") {
      i = n;
    } else if (!l.cause && n) {
      o = true;
      i = n.message;
      l.cause = n;
    }
    if (!l.ruleId && !l.source && typeof r == "string") {
      const c = r.indexOf(":");
      if (c === -1) {
        l.ruleId = r;
      } else {
        l.source = r.slice(0, c);
        l.ruleId = r.slice(c + 1);
      }
    }
    if (!l.place && l.ancestors && l.ancestors) {
      const c = l.ancestors[l.ancestors.length - 1];
      if (c) {
        l.place = c.position;
      }
    }
    const u = l.place && "start" in l.place ? l.place.start : l.place;
    this.ancestors = l.ancestors || undefined;
    this.cause = l.cause || undefined;
    this.column = u ? u.column : undefined;
    this.fatal = undefined;
    this.file = "";
    this.message = i;
    this.line = u ? u.line : undefined;
    this.name = Fe(l.place) || "1:1";
    this.place = l.place || undefined;
    this.reason = this.message;
    this.ruleId = l.ruleId || undefined;
    this.source = l.source || undefined;
    this.stack = o && l.cause && typeof l.cause.stack == "string" ? l.cause.stack : "";
    this.actual = undefined;
    this.expected = undefined;
    this.note = undefined;
    this.url = undefined;
  }
}
Q.prototype.file = "";
Q.prototype.name = "";
Q.prototype.reason = "";
Q.prototype.message = "";
Q.prototype.stack = "";
Q.prototype.column = undefined;
Q.prototype.line = undefined;
Q.prototype.ancestors = undefined;
Q.prototype.cause = undefined;
Q.prototype.fatal = undefined;
Q.prototype.place = undefined;
Q.prototype.ruleId = undefined;
Q.prototype.source = undefined;
const Tn = {}.hasOwnProperty;
const Hr = new Map();
const Ur = /[A-Z]/g;
const Vr = new Set(["table", "tbody", "thead", "tfoot", "tr"]);
const qr = new Set(["td", "th"]);
const Ft = "https://github.com/syntax-tree/hast-util-to-jsx-runtime";
function $r(e, n) {
  if (!n || n.Fragment === undefined) {
    throw new TypeError("Expected `Fragment` in options");
  }
  const t = n.filePath || undefined;
  let r;
  if (n.development) {
    if (typeof n.jsxDEV != "function") {
      throw new TypeError("Expected `jsxDEV` in options when `development: true`");
    }
    r = Zr(t, n.jsxDEV);
  } else {
    if (typeof n.jsx != "function") {
      throw new TypeError("Expected `jsx` in production options");
    }
    if (typeof n.jsxs != "function") {
      throw new TypeError("Expected `jsxs` in production options");
    }
    r = Jr(t, n.jsx, n.jsxs);
  }
  const i = {
    Fragment: n.Fragment,
    ancestors: [],
    components: n.components || {},
    create: r,
    elementAttributeNameCase: n.elementAttributeNameCase || "react",
    evaluater: n.createEvaluater ? n.createEvaluater() : undefined,
    filePath: t,
    ignoreInvalidStyle: n.ignoreInvalidStyle || false,
    passKeys: n.passKeys !== false,
    passNode: n.passNode || false,
    schema: n.space === "svg" ? En : Dr,
    stylePropertyNameCase: n.stylePropertyNameCase || "dom",
    tableCellAlignToStyle: n.tableCellAlignToStyle !== false
  };
  const l = Rt(i, e, undefined);
  if (l && typeof l != "string") {
    return l;
  } else {
    return i.create(e, i.Fragment, {
      children: l || undefined
    }, undefined);
  }
}
function Rt(e, n, t) {
  if (n.type === "element") {
    return Wr(e, n, t);
  }
  if (n.type === "mdxFlowExpression" || n.type === "mdxTextExpression") {
    return Yr(e, n);
  }
  if (n.type === "mdxJsxFlowElement" || n.type === "mdxJsxTextElement") {
    return Qr(e, n, t);
  }
  if (n.type === "mdxjsEsm") {
    return Xr(e, n);
  }
  if (n.type === "root") {
    return Kr(e, n, t);
  }
  if (n.type === "text") {
    return Gr(e, n);
  }
}
function Wr(e, n, t) {
  const r = e.schema;
  let i = r;
  if (n.tagName.toLowerCase() === "svg" && r.space === "html") {
    i = En;
    e.schema = i;
  }
  e.ancestors.push(n);
  const l = Bt(e, n.tagName, false);
  const o = ei(e, n);
  let u = Pn(e, n);
  if (Vr.has(n.tagName)) {
    u = u.filter(function (c) {
      if (typeof c == "string") {
        return !Sr(c);
      } else {
        return true;
      }
    });
  }
  Mt(e, o, l, n);
  An(o, u);
  e.ancestors.pop();
  e.schema = r;
  return e.create(n, l, o, t);
}
function Yr(e, n) {
  if (n.data && n.data.estree && e.evaluater) {
    const r = n.data.estree.body[0];
    r.type;
    return e.evaluater.evaluateExpression(r.expression);
  }
  Be(e, n.position);
}
function Xr(e, n) {
  if (n.data && n.data.estree && e.evaluater) {
    return e.evaluater.evaluateProgram(n.data.estree);
  }
  Be(e, n.position);
}
function Qr(e, n, t) {
  const r = e.schema;
  let i = r;
  if (n.name === "svg" && r.space === "html") {
    i = En;
    e.schema = i;
  }
  e.ancestors.push(n);
  const l = n.name === null ? e.Fragment : Bt(e, n.name, true);
  const o = ni(e, n);
  const u = Pn(e, n);
  Mt(e, o, l, n);
  An(o, u);
  e.ancestors.pop();
  e.schema = r;
  return e.create(n, l, o, t);
}
function Kr(e, n, t) {
  const r = {};
  An(r, Pn(e, n));
  return e.create(n, e.Fragment, r, t);
}
function Gr(e, n) {
  return n.value;
}
function Mt(e, n, t, r) {
  if (typeof t != "string" && t !== e.Fragment && e.passNode) {
    n.node = r;
  }
}
function An(e, n) {
  if (n.length > 0) {
    const t = n.length > 1 ? n : n[0];
    if (t) {
      e.children = t;
    }
  }
}
function Jr(e, n, t) {
  return r;
  function r(i, l, o, u) {
    const a = Array.isArray(o.children) ? t : n;
    if (u) {
      return a(l, o, u);
    } else {
      return a(l, o);
    }
  }
}
function Zr(e, n) {
  return t;
  function t(r, i, l, o) {
    const u = Array.isArray(l.children);
    const c = In(r);
    return n(i, l, o, u, {
      columnNumber: c ? c.column - 1 : undefined,
      fileName: e,
      lineNumber: c ? c.line : undefined
    }, undefined);
  }
}
function ei(e, n) {
  const t = {};
  let r;
  let i;
  for (i in n.properties) {
    if (i !== "children" && Tn.call(n.properties, i)) {
      const l = ti(e, i, n.properties[i]);
      if (l) {
        const [o, u] = l;
        if (e.tableCellAlignToStyle && o === "align" && typeof u == "string" && qr.has(n.tagName)) {
          r = u;
        } else {
          t[o] = u;
        }
      }
    }
  }
  if (r) {
    const l = t.style ||= {};
    l[e.stylePropertyNameCase === "css" ? "text-align" : "textAlign"] = r;
  }
  return t;
}
function ni(e, n) {
  const t = {};
  for (const r of n.attributes) {
    if (r.type === "mdxJsxExpressionAttribute") {
      if (r.data && r.data.estree && e.evaluater) {
        const l = r.data.estree.body[0];
        l.type;
        const o = l.expression;
        o.type;
        const u = o.properties[0];
        u.type;
        Object.assign(t, e.evaluater.evaluateExpression(u.argument));
      } else {
        Be(e, n.position);
      }
    } else {
      const i = r.name;
      let l;
      if (r.value && typeof r.value == "object") {
        if (r.value.data && r.value.data.estree && e.evaluater) {
          const u = r.value.data.estree.body[0];
          u.type;
          l = e.evaluater.evaluateExpression(u.expression);
        } else {
          Be(e, n.position);
        }
      } else {
        l = r.value === null ? true : r.value;
      }
      t[i] = l;
    }
  }
  return t;
}
function Pn(e, n) {
  const t = [];
  let r = -1;
  const i = e.passKeys ? new Map() : Hr;
  while (++r < n.children.length) {
    const l = n.children[r];
    let o;
    if (e.passKeys) {
      const c = l.type === "element" ? l.tagName : l.type === "mdxJsxFlowElement" || l.type === "mdxJsxTextElement" ? l.name : undefined;
      if (c) {
        const a = i.get(c) || 0;
        o = c + "-" + a;
        i.set(c, a + 1);
      }
    }
    const u = Rt(e, l, o);
    if (u !== undefined) {
      t.push(u);
    }
  }
  return t;
}
function ti(e, n, t) {
  const r = zr(e.schema, n);
  if (t != null && (typeof t != "number" || !Number.isNaN(t))) {
    if (Array.isArray(t)) {
      t = r.commaSeparated ? yr(t) : Or(t);
    }
    if (r.property === "style") {
      let i = typeof t == "object" ? t : ri(e, String(t));
      if (e.stylePropertyNameCase === "css") {
        i = ii(i);
      }
      return ["style", i];
    }
    return [e.elementAttributeNameCase === "react" && r.space ? Tr[r.property] || r.property : r.attribute, t];
  }
}
function ri(e, n) {
  try {
    return Br(n, {
      reactCompat: true
    });
  } catch (t) {
    if (e.ignoreInvalidStyle) {
      return {};
    }
    const r = t;
    const i = new Q("Cannot parse `style` attribute", {
      ancestors: e.ancestors,
      cause: r,
      ruleId: "style",
      source: "hast-util-to-jsx-runtime"
    });
    i.file = e.filePath || undefined;
    i.url = Ft + "#cannot-parse-style-attribute";
    throw i;
  }
}
function Bt(e, n, t) {
  let r;
  if (!t) {
    r = {
      type: "Literal",
      value: n
    };
  } else if (n.includes(".")) {
    const i = n.split(".");
    let l = -1;
    let o;
    while (++l < i.length) {
      const u = Un(i[l]) ? {
        type: "Identifier",
        name: i[l]
      } : {
        type: "Literal",
        value: i[l]
      };
      o = o ? {
        type: "MemberExpression",
        object: o,
        property: u,
        computed: !!l && u.type === "Literal",
        optional: false
      } : u;
    }
    r = o;
  } else {
    r = Un(n) && !/^[a-z]/.test(n) ? {
      type: "Identifier",
      name: n
    } : {
      type: "Literal",
      value: n
    };
  }
  if (r.type === "Literal") {
    const i = r.value;
    if (Tn.call(e.components, i)) {
      return e.components[i];
    } else {
      return i;
    }
  }
  if (e.evaluater) {
    return e.evaluater.evaluateExpression(r);
  }
  Be(e);
}
function Be(e, n) {
  const t = new Q("Cannot handle MDX estrees without `createEvaluater`", {
    ancestors: e.ancestors,
    place: n,
    ruleId: "mdx-estree",
    source: "hast-util-to-jsx-runtime"
  });
  t.file = e.filePath || undefined;
  t.url = Ft + "#cannot-handle-mdx-estrees-without-createevaluater";
  throw t;
}
function ii(e) {
  const n = {};
  let t;
  for (t in e) {
    if (Tn.call(e, t)) {
      n[li(t)] = e[t];
    }
  }
  return n;
}
function li(e) {
  let n = e.replace(Ur, oi);
  if (n.slice(0, 3) === "ms-") {
    n = "-" + n;
  }
  return n;
}
function oi(e) {
  return "-" + e.toLowerCase();
}
const nn = {
  action: ["form"],
  cite: ["blockquote", "del", "ins", "q"],
  data: ["object"],
  formAction: ["button", "input"],
  href: ["a", "area", "base", "link"],
  icon: ["menuitem"],
  itemId: null,
  manifest: ["html"],
  ping: ["a", "area"],
  poster: ["video"],
  src: ["audio", "embed", "iframe", "img", "input", "script", "source", "track", "video"]
};
const ui = {};
function ai(e, n) {
  const t = ui;
  const r = typeof t.includeImageAlt == "boolean" ? t.includeImageAlt : true;
  const i = typeof t.includeHtml == "boolean" ? t.includeHtml : true;
  return jt(e, r, i);
}
function jt(e, n, t) {
  if (si(e)) {
    if ("value" in e) {
      if (e.type === "html" && !t) {
        return "";
      } else {
        return e.value;
      }
    }
    if (n && "alt" in e && e.alt) {
      return e.alt;
    }
    if ("children" in e) {
      return Jn(e.children, n, t);
    }
  }
  if (Array.isArray(e)) {
    return Jn(e, n, t);
  } else {
    return "";
  }
}
function Jn(e, n, t) {
  const r = [];
  let i = -1;
  while (++i < e.length) {
    r[i] = jt(e[i], n, t);
  }
  return r.join("");
}
function si(e) {
  return !!e && typeof e == "object";
}
const Zn = document.createElement("i");
function zn(e) {
  const n = "&" + e + ";";
  Zn.innerHTML = n;
  const t = Zn.textContent;
  if (t.charCodeAt(t.length - 1) === 59 && e !== "semi" || t === n) {
    return false;
  } else {
    return t;
  }
}
function se(e, n, t, r) {
  const i = e.length;
  let l = 0;
  let o;
  if (n < 0) {
    n = -n > i ? 0 : i + n;
  } else {
    n = n > i ? i : n;
  }
  t = t > 0 ? t : 0;
  if (r.length < 10000) {
    o = Array.from(r);
    o.unshift(n, t);
    e.splice(...o);
  } else {
    for (t && e.splice(n, t); l < r.length;) {
      o = r.slice(l, l + 10000);
      o.unshift(n, 0);
      e.splice(...o);
      l += 10000;
      n += 10000;
    }
  }
}
function te(e, n) {
  if (e.length > 0) {
    se(e, e.length, 0, n);
    return e;
  } else {
    return n;
  }
}
const et = {}.hasOwnProperty;
function ci(e) {
  const n = {};
  let t = -1;
  while (++t < e.length) {
    pi(n, e[t]);
  }
  return n;
}
function pi(e, n) {
  let t;
  for (t in n) {
    const i = (et.call(e, t) ? e[t] : undefined) || (e[t] = {});
    const l = n[t];
    let o;
    if (l) {
      for (o in l) {
        if (!et.call(i, o)) {
          i[o] = [];
        }
        const u = l[o];
        fi(i[o], Array.isArray(u) ? u : u ? [u] : []);
      }
    }
  }
}
function fi(e, n) {
  let t = -1;
  const r = [];
  while (++t < n.length) {
    (n[t].add === "after" ? e : r).push(n[t]);
  }
  se(e, 0, 0, r);
}
function Ht(e, n) {
  const t = Number.parseInt(e, n);
  if (t < 9 || t === 11 || t > 13 && t < 32 || t > 126 && t < 160 || t > 55295 && t < 57344 || t > 64975 && t < 65008 || (t & 65535) === 65535 || (t & 65535) === 65534 || t > 1114111) {
    return "�";
  } else {
    return String.fromCodePoint(t);
  }
}
function Te(e) {
  return e.replace(/[\t\n\r ]+/g, " ").replace(/^ | $/g, "").toLowerCase().toUpperCase();
}
const ae = ge(/[A-Za-z]/);
const ne = ge(/[\dA-Za-z]/);
const hi = ge(/[#-'*+\--9=?A-Z^-~]/);
function yn(e) {
  return e !== null && (e < 32 || e === 127);
}
const xn = ge(/\d/);
const mi = ge(/[\dA-Fa-f]/);
const di = ge(/[!-/:-@[-`{-~]/);
function z(e) {
  return e !== null && e < -2;
}
function G(e) {
  return e !== null && (e < 0 || e === 32);
}
function N(e) {
  return e === -2 || e === -1 || e === 32;
}
const gi = ge(new RegExp("\\p{P}|\\p{S}", "u"));
const yi = ge(/\s/);
function ge(e) {
  return n;
  function n(t) {
    return t !== null && t > -1 && e.test(String.fromCharCode(t));
  }
}
function Pe(e) {
  const n = [];
  let t = -1;
  let r = 0;
  let i = 0;
  while (++t < e.length) {
    const l = e.charCodeAt(t);
    let o = "";
    if (l === 37 && ne(e.charCodeAt(t + 1)) && ne(e.charCodeAt(t + 2))) {
      i = 2;
    } else if (l < 128) {
      if (!/[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(l))) {
        o = String.fromCharCode(l);
      }
    } else if (l > 55295 && l < 57344) {
      const u = e.charCodeAt(t + 1);
      if (l < 56320 && u > 56319 && u < 57344) {
        o = String.fromCharCode(l, u);
        i = 1;
      } else {
        o = "�";
      }
    } else {
      o = String.fromCharCode(l);
    }
    if (o) {
      n.push(e.slice(r, t), encodeURIComponent(o));
      r = t + i + 1;
      o = "";
    }
    if (i) {
      t += i;
      i = 0;
    }
  }
  return n.join("") + e.slice(r);
}
function $(e, n, t, r) {
  const i = r ? r - 1 : Number.POSITIVE_INFINITY;
  let l = 0;
  return o;
  function o(c) {
    if (N(c)) {
      e.enter(t);
      return u(c);
    } else {
      return n(c);
    }
  }
  function u(c) {
    if (N(c) && l++ < i) {
      e.consume(c);
      return u;
    } else {
      e.exit(t);
      return n(c);
    }
  }
}
const xi = {
  tokenize: ki
};
function ki(e) {
  const n = e.attempt(this.parser.constructs.contentInitial, r, i);
  let t;
  return n;
  function r(u) {
    if (u === null) {
      e.consume(u);
      return;
    }
    e.enter("lineEnding");
    e.consume(u);
    e.exit("lineEnding");
    return $(e, n, "linePrefix");
  }
  function i(u) {
    e.enter("paragraph");
    return l(u);
  }
  function l(u) {
    const c = e.enter("chunkText", {
      contentType: "text",
      previous: t
    });
    if (t) {
      t.next = c;
    }
    t = c;
    return o(u);
  }
  function o(u) {
    if (u === null) {
      e.exit("chunkText");
      e.exit("paragraph");
      e.consume(u);
      return;
    }
    if (z(u)) {
      e.consume(u);
      e.exit("chunkText");
      return l;
    } else {
      e.consume(u);
      return o;
    }
  }
}
const bi = {
  tokenize: wi
};
const nt = {
  tokenize: Si
};
function wi(e) {
  const n = this;
  const t = [];
  let r = 0;
  let i;
  let l;
  let o;
  return u;
  function u(E) {
    if (r < t.length) {
      const B = t[r];
      n.containerState = B[1];
      return e.attempt(B[0].continuation, c, a)(E);
    }
    return a(E);
  }
  function c(E) {
    r++;
    if (n.containerState._closeFlow) {
      n.containerState._closeFlow = undefined;
      if (i) {
        L();
      }
      const B = n.events.length;
      let H = B;
      let y;
      while (H--) {
        if (n.events[H][0] === "exit" && n.events[H][1].type === "chunkFlow") {
          y = n.events[H][1].end;
          break;
        }
      }
      x(r);
      let _ = B;
      while (_ < n.events.length) {
        n.events[_][1].end = {
          ...y
        };
        _++;
      }
      se(n.events, H + 1, 0, n.events.slice(B));
      n.events.length = _;
      return a(E);
    }
    return u(E);
  }
  function a(E) {
    if (r === t.length) {
      if (!i) {
        return d(E);
      }
      if (i.currentConstruct && i.currentConstruct.concrete) {
        return w(E);
      }
      n.interrupt = !!i.currentConstruct && !i._gfmTableDynamicInterruptHack;
    }
    n.containerState = {};
    return e.check(nt, s, f)(E);
  }
  function s(E) {
    if (i) {
      L();
    }
    x(r);
    return d(E);
  }
  function f(E) {
    n.parser.lazy[n.now().line] = r !== t.length;
    o = n.now().offset;
    return w(E);
  }
  function d(E) {
    n.containerState = {};
    return e.attempt(nt, p, w)(E);
  }
  function p(E) {
    r++;
    t.push([n.currentConstruct, n.containerState]);
    return d(E);
  }
  function w(E) {
    if (E === null) {
      if (i) {
        L();
      }
      x(0);
      e.consume(E);
      return;
    }
    i = i || n.parser.flow(n.now());
    e.enter("chunkFlow", {
      _tokenizer: i,
      contentType: "flow",
      previous: l
    });
    return C(E);
  }
  function C(E) {
    if (E === null) {
      I(e.exit("chunkFlow"), true);
      x(0);
      e.consume(E);
      return;
    }
    if (z(E)) {
      e.consume(E);
      I(e.exit("chunkFlow"));
      r = 0;
      n.interrupt = undefined;
      return u;
    } else {
      e.consume(E);
      return C;
    }
  }
  function I(E, B) {
    const H = n.sliceStream(E);
    if (B) {
      H.push(null);
    }
    E.previous = l;
    if (l) {
      l.next = E;
    }
    l = E;
    i.defineSkip(E.start);
    i.write(H);
    if (n.parser.lazy[E.start.line]) {
      let y = i.events.length;
      while (y--) {
        if (i.events[y][1].start.offset < o && (!i.events[y][1].end || i.events[y][1].end.offset > o)) {
          return;
        }
      }
      const _ = n.events.length;
      let U = _;
      let F;
      let R;
      while (U--) {
        if (n.events[U][0] === "exit" && n.events[U][1].type === "chunkFlow") {
          if (F) {
            R = n.events[U][1].end;
            break;
          }
          F = true;
        }
      }
      x(r);
      y = _;
      while (y < n.events.length) {
        n.events[y][1].end = {
          ...R
        };
        y++;
      }
      se(n.events, U + 1, 0, n.events.slice(_));
      n.events.length = y;
    }
  }
  function x(E) {
    let B = t.length;
    while (B-- > E) {
      const H = t[B];
      n.containerState = H[1];
      H[0].exit.call(n, e);
    }
    t.length = E;
  }
  function L() {
    i.write([null]);
    l = undefined;
    i = undefined;
    n.containerState._closeFlow = undefined;
  }
}
function Si(e, n, t) {
  return $(e, e.attempt(this.parser.constructs.document, n, t), "linePrefix", this.parser.constructs.disable.null.includes("codeIndented") ? undefined : 4);
}
function tt(e) {
  if (e === null || G(e) || yi(e)) {
    return 1;
  }
  if (gi(e)) {
    return 2;
  }
}
function Ln(e, n, t) {
  const r = [];
  let i = -1;
  while (++i < e.length) {
    const l = e[i].resolveAll;
    if (l && !r.includes(l)) {
      n = l(n, t);
      r.push(l);
    }
  }
  return n;
}
const kn = {
  name: "attention",
  resolveAll: Ci,
  tokenize: Ei
};
function Ci(e, n) {
  let t = -1;
  let r;
  let i;
  let l;
  let o;
  let u;
  let c;
  let a;
  let s;
  while (++t < e.length) {
    if (e[t][0] === "enter" && e[t][1].type === "attentionSequence" && e[t][1]._close) {
      for (r = t; r--;) {
        if (e[r][0] === "exit" && e[r][1].type === "attentionSequence" && e[r][1]._open && n.sliceSerialize(e[r][1]).charCodeAt(0) === n.sliceSerialize(e[t][1]).charCodeAt(0)) {
          if ((e[r][1]._close || e[t][1]._open) && (e[t][1].end.offset - e[t][1].start.offset) % 3 && !((e[r][1].end.offset - e[r][1].start.offset + e[t][1].end.offset - e[t][1].start.offset) % 3)) {
            continue;
          }
          c = e[r][1].end.offset - e[r][1].start.offset > 1 && e[t][1].end.offset - e[t][1].start.offset > 1 ? 2 : 1;
          const f = {
            ...e[r][1].end
          };
          const d = {
            ...e[t][1].start
          };
          rt(f, -c);
          rt(d, c);
          o = {
            type: c > 1 ? "strongSequence" : "emphasisSequence",
            start: f,
            end: {
              ...e[r][1].end
            }
          };
          u = {
            type: c > 1 ? "strongSequence" : "emphasisSequence",
            start: {
              ...e[t][1].start
            },
            end: d
          };
          l = {
            type: c > 1 ? "strongText" : "emphasisText",
            start: {
              ...e[r][1].end
            },
            end: {
              ...e[t][1].start
            }
          };
          i = {
            type: c > 1 ? "strong" : "emphasis",
            start: {
              ...o.start
            },
            end: {
              ...u.end
            }
          };
          e[r][1].end = {
            ...o.start
          };
          e[t][1].start = {
            ...u.end
          };
          a = [];
          if (e[r][1].end.offset - e[r][1].start.offset) {
            a = te(a, [["enter", e[r][1], n], ["exit", e[r][1], n]]);
          }
          a = te(a, [["enter", i, n], ["enter", o, n], ["exit", o, n], ["enter", l, n]]);
          a = te(a, Ln(n.parser.constructs.insideSpan.null, e.slice(r + 1, t), n));
          a = te(a, [["exit", l, n], ["enter", u, n], ["exit", u, n], ["exit", i, n]]);
          if (e[t][1].end.offset - e[t][1].start.offset) {
            s = 2;
            a = te(a, [["enter", e[t][1], n], ["exit", e[t][1], n]]);
          } else {
            s = 0;
          }
          se(e, r - 1, t - r + 3, a);
          t = r + a.length - s - 2;
          break;
        }
      }
    }
  }
  for (t = -1; ++t < e.length;) {
    if (e[t][1].type === "attentionSequence") {
      e[t][1].type = "data";
    }
  }
  return e;
}
function Ei(e, n) {
  const t = this.parser.constructs.attentionMarkers.null;
  const r = this.previous;
  const i = tt(r);
  let l;
  return o;
  function o(c) {
    l = c;
    e.enter("attentionSequence");
    return u(c);
  }
  function u(c) {
    if (c === l) {
      e.consume(c);
      return u;
    }
    const a = e.exit("attentionSequence");
    const s = tt(c);
    const f = !s || s === 2 && i || t.includes(c);
    const d = !i || i === 2 && s || t.includes(r);
    a._open = !!(l === 42 ? f : f && (i || !d));
    a._close = !!(l === 42 ? d : d && (s || !f));
    return n(c);
  }
}
function rt(e, n) {
  e.column += n;
  e.offset += n;
  e._bufferIndex += n;
}
const Ii = {
  name: "autolink",
  tokenize: Ti
};
function Ti(e, n, t) {
  let r = 0;
  return i;
  function i(p) {
    e.enter("autolink");
    e.enter("autolinkMarker");
    e.consume(p);
    e.exit("autolinkMarker");
    e.enter("autolinkProtocol");
    return l;
  }
  function l(p) {
    if (ae(p)) {
      e.consume(p);
      return o;
    } else if (p === 64) {
      return t(p);
    } else {
      return a(p);
    }
  }
  function o(p) {
    if (p === 43 || p === 45 || p === 46 || ne(p)) {
      r = 1;
      return u(p);
    } else {
      return a(p);
    }
  }
  function u(p) {
    if (p === 58) {
      e.consume(p);
      r = 0;
      return c;
    } else if ((p === 43 || p === 45 || p === 46 || ne(p)) && r++ < 32) {
      e.consume(p);
      return u;
    } else {
      r = 0;
      return a(p);
    }
  }
  function c(p) {
    if (p === 62) {
      e.exit("autolinkProtocol");
      e.enter("autolinkMarker");
      e.consume(p);
      e.exit("autolinkMarker");
      e.exit("autolink");
      return n;
    } else if (p === null || p === 32 || p === 60 || yn(p)) {
      return t(p);
    } else {
      e.consume(p);
      return c;
    }
  }
  function a(p) {
    if (p === 64) {
      e.consume(p);
      return s;
    } else if (hi(p)) {
      e.consume(p);
      return a;
    } else {
      return t(p);
    }
  }
  function s(p) {
    if (ne(p)) {
      return f(p);
    } else {
      return t(p);
    }
  }
  function f(p) {
    if (p === 46) {
      e.consume(p);
      r = 0;
      return s;
    } else if (p === 62) {
      e.exit("autolinkProtocol").type = "autolinkEmail";
      e.enter("autolinkMarker");
      e.consume(p);
      e.exit("autolinkMarker");
      e.exit("autolink");
      return n;
    } else {
      return d(p);
    }
  }
  function d(p) {
    if ((p === 45 || ne(p)) && r++ < 63) {
      const w = p === 45 ? d : f;
      e.consume(p);
      return w;
    }
    return t(p);
  }
}
const Qe = {
  partial: true,
  tokenize: Ai
};
function Ai(e, n, t) {
  return r;
  function r(l) {
    if (N(l)) {
      return $(e, i, "linePrefix")(l);
    } else {
      return i(l);
    }
  }
  function i(l) {
    if (l === null || z(l)) {
      return n(l);
    } else {
      return t(l);
    }
  }
}
const Ut = {
  continuation: {
    tokenize: zi
  },
  exit: Li,
  name: "blockQuote",
  tokenize: Pi
};
function Pi(e, n, t) {
  const r = this;
  return i;
  function i(o) {
    if (o === 62) {
      const u = r.containerState;
      if (!u.open) {
        e.enter("blockQuote", {
          _container: true
        });
        u.open = true;
      }
      e.enter("blockQuotePrefix");
      e.enter("blockQuoteMarker");
      e.consume(o);
      e.exit("blockQuoteMarker");
      return l;
    }
    return t(o);
  }
  function l(o) {
    if (N(o)) {
      e.enter("blockQuotePrefixWhitespace");
      e.consume(o);
      e.exit("blockQuotePrefixWhitespace");
      e.exit("blockQuotePrefix");
      return n;
    } else {
      e.exit("blockQuotePrefix");
      return n(o);
    }
  }
}
function zi(e, n, t) {
  const r = this;
  return i;
  function i(o) {
    if (N(o)) {
      return $(e, l, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? undefined : 4)(o);
    } else {
      return l(o);
    }
  }
  function l(o) {
    return e.attempt(Ut, n, t)(o);
  }
}
function Li(e) {
  e.exit("blockQuote");
}
const Vt = {
  name: "characterEscape",
  tokenize: vi
};
function vi(e, n, t) {
  return r;
  function r(l) {
    e.enter("characterEscape");
    e.enter("escapeMarker");
    e.consume(l);
    e.exit("escapeMarker");
    return i;
  }
  function i(l) {
    if (di(l)) {
      e.enter("characterEscapeValue");
      e.consume(l);
      e.exit("characterEscapeValue");
      e.exit("characterEscape");
      return n;
    } else {
      return t(l);
    }
  }
}
const qt = {
  name: "characterReference",
  tokenize: Di
};
function Di(e, n, t) {
  const r = this;
  let i = 0;
  let l;
  let o;
  return u;
  function u(f) {
    e.enter("characterReference");
    e.enter("characterReferenceMarker");
    e.consume(f);
    e.exit("characterReferenceMarker");
    return c;
  }
  function c(f) {
    if (f === 35) {
      e.enter("characterReferenceMarkerNumeric");
      e.consume(f);
      e.exit("characterReferenceMarkerNumeric");
      return a;
    } else {
      e.enter("characterReferenceValue");
      l = 31;
      o = ne;
      return s(f);
    }
  }
  function a(f) {
    if (f === 88 || f === 120) {
      e.enter("characterReferenceMarkerHexadecimal");
      e.consume(f);
      e.exit("characterReferenceMarkerHexadecimal");
      e.enter("characterReferenceValue");
      l = 6;
      o = mi;
      return s;
    } else {
      e.enter("characterReferenceValue");
      l = 7;
      o = xn;
      return s(f);
    }
  }
  function s(f) {
    if (f === 59 && i) {
      const d = e.exit("characterReferenceValue");
      if (o === ne && !zn(r.sliceSerialize(d))) {
        return t(f);
      } else {
        e.enter("characterReferenceMarker");
        e.consume(f);
        e.exit("characterReferenceMarker");
        e.exit("characterReference");
        return n;
      }
    }
    if (o(f) && i++ < l) {
      e.consume(f);
      return s;
    } else {
      return t(f);
    }
  }
}
const it = {
  partial: true,
  tokenize: _i
};
const lt = {
  concrete: true,
  name: "codeFenced",
  tokenize: Oi
};
function Oi(e, n, t) {
  const r = this;
  const i = {
    partial: true,
    tokenize: H
  };
  let l = 0;
  let o = 0;
  let u;
  return c;
  function c(y) {
    return a(y);
  }
  function a(y) {
    const _ = r.events[r.events.length - 1];
    l = _ && _[1].type === "linePrefix" ? _[2].sliceSerialize(_[1], true).length : 0;
    u = y;
    e.enter("codeFenced");
    e.enter("codeFencedFence");
    e.enter("codeFencedFenceSequence");
    return s(y);
  }
  function s(y) {
    if (y === u) {
      o++;
      e.consume(y);
      return s;
    } else if (o < 3) {
      return t(y);
    } else {
      e.exit("codeFencedFenceSequence");
      if (N(y)) {
        return $(e, f, "whitespace")(y);
      } else {
        return f(y);
      }
    }
  }
  function f(y) {
    if (y === null || z(y)) {
      e.exit("codeFencedFence");
      if (r.interrupt) {
        return n(y);
      } else {
        return e.check(it, C, B)(y);
      }
    } else {
      e.enter("codeFencedFenceInfo");
      e.enter("chunkString", {
        contentType: "string"
      });
      return d(y);
    }
  }
  function d(y) {
    if (y === null || z(y)) {
      e.exit("chunkString");
      e.exit("codeFencedFenceInfo");
      return f(y);
    } else if (N(y)) {
      e.exit("chunkString");
      e.exit("codeFencedFenceInfo");
      return $(e, p, "whitespace")(y);
    } else if (y === 96 && y === u) {
      return t(y);
    } else {
      e.consume(y);
      return d;
    }
  }
  function p(y) {
    if (y === null || z(y)) {
      return f(y);
    } else {
      e.enter("codeFencedFenceMeta");
      e.enter("chunkString", {
        contentType: "string"
      });
      return w(y);
    }
  }
  function w(y) {
    if (y === null || z(y)) {
      e.exit("chunkString");
      e.exit("codeFencedFenceMeta");
      return f(y);
    } else if (y === 96 && y === u) {
      return t(y);
    } else {
      e.consume(y);
      return w;
    }
  }
  function C(y) {
    return e.attempt(i, B, I)(y);
  }
  function I(y) {
    e.enter("lineEnding");
    e.consume(y);
    e.exit("lineEnding");
    return x;
  }
  function x(y) {
    if (l > 0 && N(y)) {
      return $(e, L, "linePrefix", l + 1)(y);
    } else {
      return L(y);
    }
  }
  function L(y) {
    if (y === null || z(y)) {
      return e.check(it, C, B)(y);
    } else {
      e.enter("codeFlowValue");
      return E(y);
    }
  }
  function E(y) {
    if (y === null || z(y)) {
      e.exit("codeFlowValue");
      return L(y);
    } else {
      e.consume(y);
      return E;
    }
  }
  function B(y) {
    e.exit("codeFenced");
    return n(y);
  }
  function H(y, _, U) {
    let F = 0;
    return R;
    function R(S) {
      y.enter("lineEnding");
      y.consume(S);
      y.exit("lineEnding");
      return A;
    }
    function A(S) {
      y.enter("codeFencedFence");
      if (N(S)) {
        return $(y, T, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? undefined : 4)(S);
      } else {
        return T(S);
      }
    }
    function T(S) {
      if (S === u) {
        y.enter("codeFencedFenceSequence");
        return V(S);
      } else {
        return U(S);
      }
    }
    function V(S) {
      if (S === u) {
        F++;
        y.consume(S);
        return V;
      } else if (F >= o) {
        y.exit("codeFencedFenceSequence");
        if (N(S)) {
          return $(y, P, "whitespace")(S);
        } else {
          return P(S);
        }
      } else {
        return U(S);
      }
    }
    function P(S) {
      if (S === null || z(S)) {
        y.exit("codeFencedFence");
        return _(S);
      } else {
        return U(S);
      }
    }
  }
}
function _i(e, n, t) {
  const r = this;
  return i;
  function i(o) {
    if (o === null) {
      return t(o);
    } else {
      e.enter("lineEnding");
      e.consume(o);
      e.exit("lineEnding");
      return l;
    }
  }
  function l(o) {
    if (r.parser.lazy[r.now().line]) {
      return t(o);
    } else {
      return n(o);
    }
  }
}
const tn = {
  name: "codeIndented",
  tokenize: Fi
};
const Ni = {
  partial: true,
  tokenize: Ri
};
function Fi(e, n, t) {
  const r = this;
  return i;
  function i(a) {
    e.enter("codeIndented");
    return $(e, l, "linePrefix", 5)(a);
  }
  function l(a) {
    const s = r.events[r.events.length - 1];
    if (s && s[1].type === "linePrefix" && s[2].sliceSerialize(s[1], true).length >= 4) {
      return o(a);
    } else {
      return t(a);
    }
  }
  function o(a) {
    if (a === null) {
      return c(a);
    } else if (z(a)) {
      return e.attempt(Ni, o, c)(a);
    } else {
      e.enter("codeFlowValue");
      return u(a);
    }
  }
  function u(a) {
    if (a === null || z(a)) {
      e.exit("codeFlowValue");
      return o(a);
    } else {
      e.consume(a);
      return u;
    }
  }
  function c(a) {
    e.exit("codeIndented");
    return n(a);
  }
}
function Ri(e, n, t) {
  const r = this;
  return i;
  function i(o) {
    if (r.parser.lazy[r.now().line]) {
      return t(o);
    } else if (z(o)) {
      e.enter("lineEnding");
      e.consume(o);
      e.exit("lineEnding");
      return i;
    } else {
      return $(e, l, "linePrefix", 5)(o);
    }
  }
  function l(o) {
    const u = r.events[r.events.length - 1];
    if (u && u[1].type === "linePrefix" && u[2].sliceSerialize(u[1], true).length >= 4) {
      return n(o);
    } else if (z(o)) {
      return i(o);
    } else {
      return t(o);
    }
  }
}
const Mi = {
  name: "codeText",
  previous: ji,
  resolve: Bi,
  tokenize: Hi
};
function Bi(e) {
  let n = e.length - 4;
  let t = 3;
  let r;
  let i;
  if ((e[t][1].type === "lineEnding" || e[t][1].type === "space") && (e[n][1].type === "lineEnding" || e[n][1].type === "space")) {
    for (r = t; ++r < n;) {
      if (e[r][1].type === "codeTextData") {
        e[t][1].type = "codeTextPadding";
        e[n][1].type = "codeTextPadding";
        t += 2;
        n -= 2;
        break;
      }
    }
  }
  r = t - 1;
  n++;
  while (++r <= n) {
    if (i === undefined) {
      if (r !== n && e[r][1].type !== "lineEnding") {
        i = r;
      }
    } else if (r === n || e[r][1].type === "lineEnding") {
      e[i][1].type = "codeTextData";
      if (r !== i + 2) {
        e[i][1].end = e[r - 1][1].end;
        e.splice(i + 2, r - i - 2);
        n -= r - i - 2;
        r = i + 2;
      }
      i = undefined;
    }
  }
  return e;
}
function ji(e) {
  return e !== 96 || this.events[this.events.length - 1][1].type === "characterEscape";
}
function Hi(e, n, t) {
  let r = 0;
  let i;
  let l;
  return o;
  function o(f) {
    e.enter("codeText");
    e.enter("codeTextSequence");
    return u(f);
  }
  function u(f) {
    if (f === 96) {
      e.consume(f);
      r++;
      return u;
    } else {
      e.exit("codeTextSequence");
      return c(f);
    }
  }
  function c(f) {
    if (f === null) {
      return t(f);
    } else if (f === 32) {
      e.enter("space");
      e.consume(f);
      e.exit("space");
      return c;
    } else if (f === 96) {
      l = e.enter("codeTextSequence");
      i = 0;
      return s(f);
    } else if (z(f)) {
      e.enter("lineEnding");
      e.consume(f);
      e.exit("lineEnding");
      return c;
    } else {
      e.enter("codeTextData");
      return a(f);
    }
  }
  function a(f) {
    if (f === null || f === 32 || f === 96 || z(f)) {
      e.exit("codeTextData");
      return c(f);
    } else {
      e.consume(f);
      return a;
    }
  }
  function s(f) {
    if (f === 96) {
      e.consume(f);
      i++;
      return s;
    } else if (i === r) {
      e.exit("codeTextSequence");
      e.exit("codeText");
      return n(f);
    } else {
      l.type = "codeTextData";
      return a(f);
    }
  }
}
class Ui {
  constructor(n) {
    this.left = n ? [...n] : [];
    this.right = [];
  }
  get(n) {
    if (n < 0 || n >= this.left.length + this.right.length) {
      throw new RangeError("Cannot access index `" + n + "` in a splice buffer of size `" + (this.left.length + this.right.length) + "`");
    }
    if (n < this.left.length) {
      return this.left[n];
    } else {
      return this.right[this.right.length - n + this.left.length - 1];
    }
  }
  get length() {
    return this.left.length + this.right.length;
  }
  shift() {
    this.setCursor(0);
    return this.right.pop();
  }
  slice(n, t) {
    const r = t ?? Number.POSITIVE_INFINITY;
    if (r < this.left.length) {
      return this.left.slice(n, r);
    } else if (n > this.left.length) {
      return this.right.slice(this.right.length - r + this.left.length, this.right.length - n + this.left.length).reverse();
    } else {
      return this.left.slice(n).concat(this.right.slice(this.right.length - r + this.left.length).reverse());
    }
  }
  splice(n, t, r) {
    const i = t || 0;
    this.setCursor(Math.trunc(n));
    const l = this.right.splice(this.right.length - i, Number.POSITIVE_INFINITY);
    if (r) {
      _e(this.left, r);
    }
    return l.reverse();
  }
  pop() {
    this.setCursor(Number.POSITIVE_INFINITY);
    return this.left.pop();
  }
  push(n) {
    this.setCursor(Number.POSITIVE_INFINITY);
    this.left.push(n);
  }
  pushMany(n) {
    this.setCursor(Number.POSITIVE_INFINITY);
    _e(this.left, n);
  }
  unshift(n) {
    this.setCursor(0);
    this.right.push(n);
  }
  unshiftMany(n) {
    this.setCursor(0);
    _e(this.right, n.reverse());
  }
  setCursor(n) {
    if (n !== this.left.length && (!(n > this.left.length) || this.right.length !== 0) && (!(n < 0) || this.left.length !== 0)) {
      if (n < this.left.length) {
        const t = this.left.splice(n, Number.POSITIVE_INFINITY);
        _e(this.right, t.reverse());
      } else {
        const t = this.right.splice(this.left.length + this.right.length - n, Number.POSITIVE_INFINITY);
        _e(this.left, t.reverse());
      }
    }
  }
}
function _e(e, n) {
  let t = 0;
  if (n.length < 10000) {
    e.push(...n);
  } else {
    while (t < n.length) {
      e.push(...n.slice(t, t + 10000));
      t += 10000;
    }
  }
}
function $t(e) {
  const n = {};
  let t = -1;
  let r;
  let i;
  let l;
  let o;
  let u;
  let c;
  let a;
  const s = new Ui(e);
  while (++t < s.length) {
    while (t in n) {
      t = n[t];
    }
    r = s.get(t);
    if (t && r[1].type === "chunkFlow" && s.get(t - 1)[1].type === "listItemPrefix" && (c = r[1]._tokenizer.events, l = 0, l < c.length && c[l][1].type === "lineEndingBlank" && (l += 2), l < c.length && c[l][1].type === "content")) {
      while (++l < c.length && c[l][1].type !== "content") {
        if (c[l][1].type === "chunkText") {
          c[l][1]._isInFirstContentOfListItem = true;
          l++;
        }
      }
    }
    if (r[0] === "enter") {
      if (r[1].contentType) {
        Object.assign(n, Vi(s, t));
        t = n[t];
        a = true;
      }
    } else if (r[1]._container) {
      l = t;
      i = undefined;
      while (l--) {
        o = s.get(l);
        if (o[1].type === "lineEnding" || o[1].type === "lineEndingBlank") {
          if (o[0] === "enter") {
            if (i) {
              s.get(i)[1].type = "lineEndingBlank";
            }
            o[1].type = "lineEnding";
            i = l;
          }
        } else if (o[1].type !== "linePrefix" && o[1].type !== "listItemIndent") {
          break;
        }
      }
      if (i) {
        r[1].end = {
          ...s.get(i)[1].start
        };
        u = s.slice(i, t);
        u.unshift(r);
        s.splice(i, t - i + 1, u);
      }
    }
  }
  se(e, 0, Number.POSITIVE_INFINITY, s.slice(0));
  return !a;
}
function Vi(e, n) {
  const t = e.get(n)[1];
  const r = e.get(n)[2];
  let i = n - 1;
  const l = [];
  let o = t._tokenizer;
  if (!o) {
    o = r.parser[t.contentType](t.start);
    if (t._contentTypeTextTrailing) {
      o._contentTypeTextTrailing = true;
    }
  }
  const u = o.events;
  const c = [];
  const a = {};
  let s;
  let f;
  let d = -1;
  let p = t;
  let w = 0;
  let C = 0;
  const I = [C];
  while (p) {
    while (e.get(++i)[1] !== p);
    l.push(i);
    if (!p._tokenizer) {
      s = r.sliceStream(p);
      if (!p.next) {
        s.push(null);
      }
      if (f) {
        o.defineSkip(p.start);
      }
      if (p._isInFirstContentOfListItem) {
        o._gfmTasklistFirstContentOfListItem = true;
      }
      o.write(s);
      if (p._isInFirstContentOfListItem) {
        o._gfmTasklistFirstContentOfListItem = undefined;
      }
    }
    f = p;
    p = p.next;
  }
  for (p = t; ++d < u.length;) {
    if (u[d][0] === "exit" && u[d - 1][0] === "enter" && u[d][1].type === u[d - 1][1].type && u[d][1].start.line !== u[d][1].end.line) {
      C = d + 1;
      I.push(C);
      p._tokenizer = undefined;
      p.previous = undefined;
      p = p.next;
    }
  }
  o.events = [];
  if (p) {
    p._tokenizer = undefined;
    p.previous = undefined;
  } else {
    I.pop();
  }
  d = I.length;
  while (d--) {
    const x = u.slice(I[d], I[d + 1]);
    const L = l.pop();
    c.push([L, L + x.length - 1]);
    e.splice(L, 2, x);
  }
  c.reverse();
  d = -1;
  while (++d < c.length) {
    a[w + c[d][0]] = w + c[d][1];
    w += c[d][1] - c[d][0] - 1;
  }
  return a;
}
const qi = {
  resolve: Wi,
  tokenize: Yi
};
const $i = {
  partial: true,
  tokenize: Xi
};
function Wi(e) {
  $t(e);
  return e;
}
function Yi(e, n) {
  let t;
  return r;
  function r(u) {
    e.enter("content");
    t = e.enter("chunkContent", {
      contentType: "content"
    });
    return i(u);
  }
  function i(u) {
    if (u === null) {
      return l(u);
    } else if (z(u)) {
      return e.check($i, o, l)(u);
    } else {
      e.consume(u);
      return i;
    }
  }
  function l(u) {
    e.exit("chunkContent");
    e.exit("content");
    return n(u);
  }
  function o(u) {
    e.consume(u);
    e.exit("chunkContent");
    t.next = e.enter("chunkContent", {
      contentType: "content",
      previous: t
    });
    t = t.next;
    return i;
  }
}
function Xi(e, n, t) {
  const r = this;
  return i;
  function i(o) {
    e.exit("chunkContent");
    e.enter("lineEnding");
    e.consume(o);
    e.exit("lineEnding");
    return $(e, l, "linePrefix");
  }
  function l(o) {
    if (o === null || z(o)) {
      return t(o);
    }
    const u = r.events[r.events.length - 1];
    if (!r.parser.constructs.disable.null.includes("codeIndented") && u && u[1].type === "linePrefix" && u[2].sliceSerialize(u[1], true).length >= 4) {
      return n(o);
    } else {
      return e.interrupt(r.parser.constructs.flow, t, n)(o);
    }
  }
}
function Wt(e, n, t, r, i, l, o, u, c) {
  const a = c || Number.POSITIVE_INFINITY;
  let s = 0;
  return f;
  function f(x) {
    if (x === 60) {
      e.enter(r);
      e.enter(i);
      e.enter(l);
      e.consume(x);
      e.exit(l);
      return d;
    } else if (x === null || x === 32 || x === 41 || yn(x)) {
      return t(x);
    } else {
      e.enter(r);
      e.enter(o);
      e.enter(u);
      e.enter("chunkString", {
        contentType: "string"
      });
      return C(x);
    }
  }
  function d(x) {
    if (x === 62) {
      e.enter(l);
      e.consume(x);
      e.exit(l);
      e.exit(i);
      e.exit(r);
      return n;
    } else {
      e.enter(u);
      e.enter("chunkString", {
        contentType: "string"
      });
      return p(x);
    }
  }
  function p(x) {
    if (x === 62) {
      e.exit("chunkString");
      e.exit(u);
      return d(x);
    } else if (x === null || x === 60 || z(x)) {
      return t(x);
    } else {
      e.consume(x);
      if (x === 92) {
        return w;
      } else {
        return p;
      }
    }
  }
  function w(x) {
    if (x === 60 || x === 62 || x === 92) {
      e.consume(x);
      return p;
    } else {
      return p(x);
    }
  }
  function C(x) {
    if (!s && (x === null || x === 41 || G(x))) {
      e.exit("chunkString");
      e.exit(u);
      e.exit(o);
      e.exit(r);
      return n(x);
    } else if (s < a && x === 40) {
      e.consume(x);
      s++;
      return C;
    } else if (x === 41) {
      e.consume(x);
      s--;
      return C;
    } else if (x === null || x === 32 || x === 40 || yn(x)) {
      return t(x);
    } else {
      e.consume(x);
      if (x === 92) {
        return I;
      } else {
        return C;
      }
    }
  }
  function I(x) {
    if (x === 40 || x === 41 || x === 92) {
      e.consume(x);
      return C;
    } else {
      return C(x);
    }
  }
}
function Yt(e, n, t, r, i, l) {
  const o = this;
  let u = 0;
  let c;
  return a;
  function a(p) {
    e.enter(r);
    e.enter(i);
    e.consume(p);
    e.exit(i);
    e.enter(l);
    return s;
  }
  function s(p) {
    if (u > 999 || p === null || p === 91 || p === 93 && !c || p === 94 && !u && "_hiddenFootnoteSupport" in o.parser.constructs) {
      return t(p);
    } else if (p === 93) {
      e.exit(l);
      e.enter(i);
      e.consume(p);
      e.exit(i);
      e.exit(r);
      return n;
    } else if (z(p)) {
      e.enter("lineEnding");
      e.consume(p);
      e.exit("lineEnding");
      return s;
    } else {
      e.enter("chunkString", {
        contentType: "string"
      });
      return f(p);
    }
  }
  function f(p) {
    if (p === null || p === 91 || p === 93 || z(p) || u++ > 999) {
      e.exit("chunkString");
      return s(p);
    } else {
      e.consume(p);
      c ||= !N(p);
      if (p === 92) {
        return d;
      } else {
        return f;
      }
    }
  }
  function d(p) {
    if (p === 91 || p === 92 || p === 93) {
      e.consume(p);
      u++;
      return f;
    } else {
      return f(p);
    }
  }
}
function Xt(e, n, t, r, i, l) {
  let o;
  return u;
  function u(d) {
    if (d === 34 || d === 39 || d === 40) {
      e.enter(r);
      e.enter(i);
      e.consume(d);
      e.exit(i);
      o = d === 40 ? 41 : d;
      return c;
    } else {
      return t(d);
    }
  }
  function c(d) {
    if (d === o) {
      e.enter(i);
      e.consume(d);
      e.exit(i);
      e.exit(r);
      return n;
    } else {
      e.enter(l);
      return a(d);
    }
  }
  function a(d) {
    if (d === o) {
      e.exit(l);
      return c(o);
    } else if (d === null) {
      return t(d);
    } else if (z(d)) {
      e.enter("lineEnding");
      e.consume(d);
      e.exit("lineEnding");
      return $(e, a, "linePrefix");
    } else {
      e.enter("chunkString", {
        contentType: "string"
      });
      return s(d);
    }
  }
  function s(d) {
    if (d === o || d === null || z(d)) {
      e.exit("chunkString");
      return a(d);
    } else {
      e.consume(d);
      if (d === 92) {
        return f;
      } else {
        return s;
      }
    }
  }
  function f(d) {
    if (d === o || d === 92) {
      e.consume(d);
      return s;
    } else {
      return s(d);
    }
  }
}
function Re(e, n) {
  let t;
  return r;
  function r(i) {
    if (z(i)) {
      e.enter("lineEnding");
      e.consume(i);
      e.exit("lineEnding");
      t = true;
      return r;
    } else if (N(i)) {
      return $(e, r, t ? "linePrefix" : "lineSuffix")(i);
    } else {
      return n(i);
    }
  }
}
const Qi = {
  name: "definition",
  tokenize: Gi
};
const Ki = {
  partial: true,
  tokenize: Ji
};
function Gi(e, n, t) {
  const r = this;
  let i;
  return l;
  function l(p) {
    e.enter("definition");
    return o(p);
  }
  function o(p) {
    return Yt.call(r, e, u, t, "definitionLabel", "definitionLabelMarker", "definitionLabelString")(p);
  }
  function u(p) {
    i = Te(r.sliceSerialize(r.events[r.events.length - 1][1]).slice(1, -1));
    if (p === 58) {
      e.enter("definitionMarker");
      e.consume(p);
      e.exit("definitionMarker");
      return c;
    } else {
      return t(p);
    }
  }
  function c(p) {
    if (G(p)) {
      return Re(e, a)(p);
    } else {
      return a(p);
    }
  }
  function a(p) {
    return Wt(e, s, t, "definitionDestination", "definitionDestinationLiteral", "definitionDestinationLiteralMarker", "definitionDestinationRaw", "definitionDestinationString")(p);
  }
  function s(p) {
    return e.attempt(Ki, f, f)(p);
  }
  function f(p) {
    if (N(p)) {
      return $(e, d, "whitespace")(p);
    } else {
      return d(p);
    }
  }
  function d(p) {
    if (p === null || z(p)) {
      e.exit("definition");
      r.parser.defined.push(i);
      return n(p);
    } else {
      return t(p);
    }
  }
}
function Ji(e, n, t) {
  return r;
  function r(u) {
    if (G(u)) {
      return Re(e, i)(u);
    } else {
      return t(u);
    }
  }
  function i(u) {
    return Xt(e, l, t, "definitionTitle", "definitionTitleMarker", "definitionTitleString")(u);
  }
  function l(u) {
    if (N(u)) {
      return $(e, o, "whitespace")(u);
    } else {
      return o(u);
    }
  }
  function o(u) {
    if (u === null || z(u)) {
      return n(u);
    } else {
      return t(u);
    }
  }
}
const Zi = {
  name: "hardBreakEscape",
  tokenize: el
};
function el(e, n, t) {
  return r;
  function r(l) {
    e.enter("hardBreakEscape");
    e.consume(l);
    return i;
  }
  function i(l) {
    if (z(l)) {
      e.exit("hardBreakEscape");
      return n(l);
    } else {
      return t(l);
    }
  }
}
const nl = {
  name: "headingAtx",
  resolve: tl,
  tokenize: rl
};
function tl(e, n) {
  let t = e.length - 2;
  let r = 3;
  let i;
  let l;
  if (e[r][1].type === "whitespace") {
    r += 2;
  }
  if (t - 2 > r && e[t][1].type === "whitespace") {
    t -= 2;
  }
  if (e[t][1].type === "atxHeadingSequence" && (r === t - 1 || t - 4 > r && e[t - 2][1].type === "whitespace")) {
    t -= r + 1 === t ? 2 : 4;
  }
  if (t > r) {
    i = {
      type: "atxHeadingText",
      start: e[r][1].start,
      end: e[t][1].end
    };
    l = {
      type: "chunkText",
      start: e[r][1].start,
      end: e[t][1].end,
      contentType: "text"
    };
    se(e, r, t - r + 1, [["enter", i, n], ["enter", l, n], ["exit", l, n], ["exit", i, n]]);
  }
  return e;
}
function rl(e, n, t) {
  let r = 0;
  return i;
  function i(s) {
    e.enter("atxHeading");
    return l(s);
  }
  function l(s) {
    e.enter("atxHeadingSequence");
    return o(s);
  }
  function o(s) {
    if (s === 35 && r++ < 6) {
      e.consume(s);
      return o;
    } else if (s === null || G(s)) {
      e.exit("atxHeadingSequence");
      return u(s);
    } else {
      return t(s);
    }
  }
  function u(s) {
    if (s === 35) {
      e.enter("atxHeadingSequence");
      return c(s);
    } else if (s === null || z(s)) {
      e.exit("atxHeading");
      return n(s);
    } else if (N(s)) {
      return $(e, u, "whitespace")(s);
    } else {
      e.enter("atxHeadingText");
      return a(s);
    }
  }
  function c(s) {
    if (s === 35) {
      e.consume(s);
      return c;
    } else {
      e.exit("atxHeadingSequence");
      return u(s);
    }
  }
  function a(s) {
    if (s === null || s === 35 || G(s)) {
      e.exit("atxHeadingText");
      return u(s);
    } else {
      e.consume(s);
      return a;
    }
  }
}
const il = ["address", "article", "aside", "base", "basefont", "blockquote", "body", "caption", "center", "col", "colgroup", "dd", "details", "dialog", "dir", "div", "dl", "dt", "fieldset", "figcaption", "figure", "footer", "form", "frame", "frameset", "h1", "h2", "h3", "h4", "h5", "h6", "head", "header", "hr", "html", "iframe", "legend", "li", "link", "main", "menu", "menuitem", "nav", "noframes", "ol", "optgroup", "option", "p", "param", "search", "section", "summary", "table", "tbody", "td", "tfoot", "th", "thead", "title", "tr", "track", "ul"];
const ot = ["pre", "script", "style", "textarea"];
const ll = {
  concrete: true,
  name: "htmlFlow",
  resolveTo: al,
  tokenize: sl
};
const ol = {
  partial: true,
  tokenize: pl
};
const ul = {
  partial: true,
  tokenize: cl
};
function al(e) {
  let n = e.length;
  while (n-- && (e[n][0] !== "enter" || e[n][1].type !== "htmlFlow"));
  if (n > 1 && e[n - 2][1].type === "linePrefix") {
    e[n][1].start = e[n - 2][1].start;
    e[n + 1][1].start = e[n - 2][1].start;
    e.splice(n - 2, 2);
  }
  return e;
}
function sl(e, n, t) {
  const r = this;
  let i;
  let l;
  let o;
  let u;
  let c;
  return a;
  function a(m) {
    return s(m);
  }
  function s(m) {
    e.enter("htmlFlow");
    e.enter("htmlFlowData");
    e.consume(m);
    return f;
  }
  function f(m) {
    if (m === 33) {
      e.consume(m);
      return d;
    } else if (m === 47) {
      e.consume(m);
      l = true;
      return C;
    } else if (m === 63) {
      e.consume(m);
      i = 3;
      if (r.interrupt) {
        return n;
      } else {
        return h;
      }
    } else if (ae(m)) {
      e.consume(m);
      o = String.fromCharCode(m);
      return I;
    } else {
      return t(m);
    }
  }
  function d(m) {
    if (m === 45) {
      e.consume(m);
      i = 2;
      return p;
    } else if (m === 91) {
      e.consume(m);
      i = 5;
      u = 0;
      return w;
    } else if (ae(m)) {
      e.consume(m);
      i = 4;
      if (r.interrupt) {
        return n;
      } else {
        return h;
      }
    } else {
      return t(m);
    }
  }
  function p(m) {
    if (m === 45) {
      e.consume(m);
      if (r.interrupt) {
        return n;
      } else {
        return h;
      }
    } else {
      return t(m);
    }
  }
  function w(m) {
    const le = "CDATA[";
    if (m === le.charCodeAt(u++)) {
      e.consume(m);
      if (u === le.length) {
        if (r.interrupt) {
          return n;
        } else {
          return T;
        }
      } else {
        return w;
      }
    } else {
      return t(m);
    }
  }
  function C(m) {
    if (ae(m)) {
      e.consume(m);
      o = String.fromCharCode(m);
      return I;
    } else {
      return t(m);
    }
  }
  function I(m) {
    if (m === null || m === 47 || m === 62 || G(m)) {
      const le = m === 47;
      const ye = o.toLowerCase();
      if (!le && !l && ot.includes(ye)) {
        i = 1;
        if (r.interrupt) {
          return n(m);
        } else {
          return T(m);
        }
      } else if (il.includes(o.toLowerCase())) {
        i = 6;
        if (le) {
          e.consume(m);
          return x;
        } else if (r.interrupt) {
          return n(m);
        } else {
          return T(m);
        }
      } else {
        i = 7;
        if (r.interrupt && !r.parser.lazy[r.now().line]) {
          return t(m);
        } else if (l) {
          return L(m);
        } else {
          return E(m);
        }
      }
    }
    if (m === 45 || ne(m)) {
      e.consume(m);
      o += String.fromCharCode(m);
      return I;
    } else {
      return t(m);
    }
  }
  function x(m) {
    if (m === 62) {
      e.consume(m);
      if (r.interrupt) {
        return n;
      } else {
        return T;
      }
    } else {
      return t(m);
    }
  }
  function L(m) {
    if (N(m)) {
      e.consume(m);
      return L;
    } else {
      return R(m);
    }
  }
  function E(m) {
    if (m === 47) {
      e.consume(m);
      return R;
    } else if (m === 58 || m === 95 || ae(m)) {
      e.consume(m);
      return B;
    } else if (N(m)) {
      e.consume(m);
      return E;
    } else {
      return R(m);
    }
  }
  function B(m) {
    if (m === 45 || m === 46 || m === 58 || m === 95 || ne(m)) {
      e.consume(m);
      return B;
    } else {
      return H(m);
    }
  }
  function H(m) {
    if (m === 61) {
      e.consume(m);
      return y;
    } else if (N(m)) {
      e.consume(m);
      return H;
    } else {
      return E(m);
    }
  }
  function y(m) {
    if (m === null || m === 60 || m === 61 || m === 62 || m === 96) {
      return t(m);
    } else if (m === 34 || m === 39) {
      e.consume(m);
      c = m;
      return _;
    } else if (N(m)) {
      e.consume(m);
      return y;
    } else {
      return U(m);
    }
  }
  function _(m) {
    if (m === c) {
      e.consume(m);
      c = null;
      return F;
    } else if (m === null || z(m)) {
      return t(m);
    } else {
      e.consume(m);
      return _;
    }
  }
  function U(m) {
    if (m === null || m === 34 || m === 39 || m === 47 || m === 60 || m === 61 || m === 62 || m === 96 || G(m)) {
      return H(m);
    } else {
      e.consume(m);
      return U;
    }
  }
  function F(m) {
    if (m === 47 || m === 62 || N(m)) {
      return E(m);
    } else {
      return t(m);
    }
  }
  function R(m) {
    if (m === 62) {
      e.consume(m);
      return A;
    } else {
      return t(m);
    }
  }
  function A(m) {
    if (m === null || z(m)) {
      return T(m);
    } else if (N(m)) {
      e.consume(m);
      return A;
    } else {
      return t(m);
    }
  }
  function T(m) {
    if (m === 45 && i === 2) {
      e.consume(m);
      return M;
    } else if (m === 60 && i === 1) {
      e.consume(m);
      return Y;
    } else if (m === 62 && i === 4) {
      e.consume(m);
      return ie;
    } else if (m === 63 && i === 3) {
      e.consume(m);
      return h;
    } else if (m === 93 && i === 5) {
      e.consume(m);
      return ce;
    } else if (z(m) && (i === 6 || i === 7)) {
      e.exit("htmlFlowData");
      return e.check(ol, pe, V)(m);
    } else if (m === null || z(m)) {
      e.exit("htmlFlowData");
      return V(m);
    } else {
      e.consume(m);
      return T;
    }
  }
  function V(m) {
    return e.check(ul, P, pe)(m);
  }
  function P(m) {
    e.enter("lineEnding");
    e.consume(m);
    e.exit("lineEnding");
    return S;
  }
  function S(m) {
    if (m === null || z(m)) {
      return V(m);
    } else {
      e.enter("htmlFlowData");
      return T(m);
    }
  }
  function M(m) {
    if (m === 45) {
      e.consume(m);
      return h;
    } else {
      return T(m);
    }
  }
  function Y(m) {
    if (m === 47) {
      e.consume(m);
      o = "";
      return re;
    } else {
      return T(m);
    }
  }
  function re(m) {
    if (m === 62) {
      const le = o.toLowerCase();
      if (ot.includes(le)) {
        e.consume(m);
        return ie;
      } else {
        return T(m);
      }
    }
    if (ae(m) && o.length < 8) {
      e.consume(m);
      o += String.fromCharCode(m);
      return re;
    } else {
      return T(m);
    }
  }
  function ce(m) {
    if (m === 93) {
      e.consume(m);
      return h;
    } else {
      return T(m);
    }
  }
  function h(m) {
    if (m === 62) {
      e.consume(m);
      return ie;
    } else if (m === 45 && i === 2) {
      e.consume(m);
      return h;
    } else {
      return T(m);
    }
  }
  function ie(m) {
    if (m === null || z(m)) {
      e.exit("htmlFlowData");
      return pe(m);
    } else {
      e.consume(m);
      return ie;
    }
  }
  function pe(m) {
    e.exit("htmlFlow");
    return n(m);
  }
}
function cl(e, n, t) {
  const r = this;
  return i;
  function i(o) {
    if (z(o)) {
      e.enter("lineEnding");
      e.consume(o);
      e.exit("lineEnding");
      return l;
    } else {
      return t(o);
    }
  }
  function l(o) {
    if (r.parser.lazy[r.now().line]) {
      return t(o);
    } else {
      return n(o);
    }
  }
}
function pl(e, n, t) {
  return r;
  function r(i) {
    e.enter("lineEnding");
    e.consume(i);
    e.exit("lineEnding");
    return e.attempt(Qe, n, t);
  }
}
const fl = {
  name: "htmlText",
  tokenize: hl
};
function hl(e, n, t) {
  const r = this;
  let i;
  let l;
  let o;
  return u;
  function u(h) {
    e.enter("htmlText");
    e.enter("htmlTextData");
    e.consume(h);
    return c;
  }
  function c(h) {
    if (h === 33) {
      e.consume(h);
      return a;
    } else if (h === 47) {
      e.consume(h);
      return H;
    } else if (h === 63) {
      e.consume(h);
      return E;
    } else if (ae(h)) {
      e.consume(h);
      return U;
    } else {
      return t(h);
    }
  }
  function a(h) {
    if (h === 45) {
      e.consume(h);
      return s;
    } else if (h === 91) {
      e.consume(h);
      l = 0;
      return w;
    } else if (ae(h)) {
      e.consume(h);
      return L;
    } else {
      return t(h);
    }
  }
  function s(h) {
    if (h === 45) {
      e.consume(h);
      return p;
    } else {
      return t(h);
    }
  }
  function f(h) {
    if (h === null) {
      return t(h);
    } else if (h === 45) {
      e.consume(h);
      return d;
    } else if (z(h)) {
      o = f;
      return Y(h);
    } else {
      e.consume(h);
      return f;
    }
  }
  function d(h) {
    if (h === 45) {
      e.consume(h);
      return p;
    } else {
      return f(h);
    }
  }
  function p(h) {
    if (h === 62) {
      return M(h);
    } else if (h === 45) {
      return d(h);
    } else {
      return f(h);
    }
  }
  function w(h) {
    const ie = "CDATA[";
    if (h === ie.charCodeAt(l++)) {
      e.consume(h);
      if (l === ie.length) {
        return C;
      } else {
        return w;
      }
    } else {
      return t(h);
    }
  }
  function C(h) {
    if (h === null) {
      return t(h);
    } else if (h === 93) {
      e.consume(h);
      return I;
    } else if (z(h)) {
      o = C;
      return Y(h);
    } else {
      e.consume(h);
      return C;
    }
  }
  function I(h) {
    if (h === 93) {
      e.consume(h);
      return x;
    } else {
      return C(h);
    }
  }
  function x(h) {
    if (h === 62) {
      return M(h);
    } else if (h === 93) {
      e.consume(h);
      return x;
    } else {
      return C(h);
    }
  }
  function L(h) {
    if (h === null || h === 62) {
      return M(h);
    } else if (z(h)) {
      o = L;
      return Y(h);
    } else {
      e.consume(h);
      return L;
    }
  }
  function E(h) {
    if (h === null) {
      return t(h);
    } else if (h === 63) {
      e.consume(h);
      return B;
    } else if (z(h)) {
      o = E;
      return Y(h);
    } else {
      e.consume(h);
      return E;
    }
  }
  function B(h) {
    if (h === 62) {
      return M(h);
    } else {
      return E(h);
    }
  }
  function H(h) {
    if (ae(h)) {
      e.consume(h);
      return y;
    } else {
      return t(h);
    }
  }
  function y(h) {
    if (h === 45 || ne(h)) {
      e.consume(h);
      return y;
    } else {
      return _(h);
    }
  }
  function _(h) {
    if (z(h)) {
      o = _;
      return Y(h);
    } else if (N(h)) {
      e.consume(h);
      return _;
    } else {
      return M(h);
    }
  }
  function U(h) {
    if (h === 45 || ne(h)) {
      e.consume(h);
      return U;
    } else if (h === 47 || h === 62 || G(h)) {
      return F(h);
    } else {
      return t(h);
    }
  }
  function F(h) {
    if (h === 47) {
      e.consume(h);
      return M;
    } else if (h === 58 || h === 95 || ae(h)) {
      e.consume(h);
      return R;
    } else if (z(h)) {
      o = F;
      return Y(h);
    } else if (N(h)) {
      e.consume(h);
      return F;
    } else {
      return M(h);
    }
  }
  function R(h) {
    if (h === 45 || h === 46 || h === 58 || h === 95 || ne(h)) {
      e.consume(h);
      return R;
    } else {
      return A(h);
    }
  }
  function A(h) {
    if (h === 61) {
      e.consume(h);
      return T;
    } else if (z(h)) {
      o = A;
      return Y(h);
    } else if (N(h)) {
      e.consume(h);
      return A;
    } else {
      return F(h);
    }
  }
  function T(h) {
    if (h === null || h === 60 || h === 61 || h === 62 || h === 96) {
      return t(h);
    } else if (h === 34 || h === 39) {
      e.consume(h);
      i = h;
      return V;
    } else if (z(h)) {
      o = T;
      return Y(h);
    } else if (N(h)) {
      e.consume(h);
      return T;
    } else {
      e.consume(h);
      return P;
    }
  }
  function V(h) {
    if (h === i) {
      e.consume(h);
      i = undefined;
      return S;
    } else if (h === null) {
      return t(h);
    } else if (z(h)) {
      o = V;
      return Y(h);
    } else {
      e.consume(h);
      return V;
    }
  }
  function P(h) {
    if (h === null || h === 34 || h === 39 || h === 60 || h === 61 || h === 96) {
      return t(h);
    } else if (h === 47 || h === 62 || G(h)) {
      return F(h);
    } else {
      e.consume(h);
      return P;
    }
  }
  function S(h) {
    if (h === 47 || h === 62 || G(h)) {
      return F(h);
    } else {
      return t(h);
    }
  }
  function M(h) {
    if (h === 62) {
      e.consume(h);
      e.exit("htmlTextData");
      e.exit("htmlText");
      return n;
    } else {
      return t(h);
    }
  }
  function Y(h) {
    e.exit("htmlTextData");
    e.enter("lineEnding");
    e.consume(h);
    e.exit("lineEnding");
    return re;
  }
  function re(h) {
    if (N(h)) {
      return $(e, ce, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? undefined : 4)(h);
    } else {
      return ce(h);
    }
  }
  function ce(h) {
    e.enter("htmlTextData");
    return o(h);
  }
}
const vn = {
  name: "labelEnd",
  resolveAll: yl,
  resolveTo: xl,
  tokenize: kl
};
const ml = {
  tokenize: bl
};
const dl = {
  tokenize: wl
};
const gl = {
  tokenize: Sl
};
function yl(e) {
  let n = -1;
  const t = [];
  while (++n < e.length) {
    const r = e[n][1];
    t.push(e[n]);
    if (r.type === "labelImage" || r.type === "labelLink" || r.type === "labelEnd") {
      const i = r.type === "labelImage" ? 4 : 2;
      r.type = "data";
      n += i;
    }
  }
  if (e.length !== t.length) {
    se(e, 0, e.length, t);
  }
  return e;
}
function xl(e, n) {
  let t = e.length;
  let r = 0;
  let i;
  let l;
  let o;
  let u;
  while (t--) {
    i = e[t][1];
    if (l) {
      if (i.type === "link" || i.type === "labelLink" && i._inactive) {
        break;
      }
      if (e[t][0] === "enter" && i.type === "labelLink") {
        i._inactive = true;
      }
    } else if (o) {
      if (e[t][0] === "enter" && (i.type === "labelImage" || i.type === "labelLink") && !i._balanced && (l = t, i.type !== "labelLink")) {
        r = 2;
        break;
      }
    } else if (i.type === "labelEnd") {
      o = t;
    }
  }
  const c = {
    type: e[l][1].type === "labelLink" ? "link" : "image",
    start: {
      ...e[l][1].start
    },
    end: {
      ...e[e.length - 1][1].end
    }
  };
  const a = {
    type: "label",
    start: {
      ...e[l][1].start
    },
    end: {
      ...e[o][1].end
    }
  };
  const s = {
    type: "labelText",
    start: {
      ...e[l + r + 2][1].end
    },
    end: {
      ...e[o - 2][1].start
    }
  };
  u = [["enter", c, n], ["enter", a, n]];
  u = te(u, e.slice(l + 1, l + r + 3));
  u = te(u, [["enter", s, n]]);
  u = te(u, Ln(n.parser.constructs.insideSpan.null, e.slice(l + r + 4, o - 3), n));
  u = te(u, [["exit", s, n], e[o - 2], e[o - 1], ["exit", a, n]]);
  u = te(u, e.slice(o + 1));
  u = te(u, [["exit", c, n]]);
  se(e, l, e.length, u);
  return e;
}
function kl(e, n, t) {
  const r = this;
  let i = r.events.length;
  let l;
  let o;
  while (i--) {
    if ((r.events[i][1].type === "labelImage" || r.events[i][1].type === "labelLink") && !r.events[i][1]._balanced) {
      l = r.events[i][1];
      break;
    }
  }
  return u;
  function u(d) {
    if (l) {
      if (l._inactive) {
        return f(d);
      } else {
        o = r.parser.defined.includes(Te(r.sliceSerialize({
          start: l.end,
          end: r.now()
        })));
        e.enter("labelEnd");
        e.enter("labelMarker");
        e.consume(d);
        e.exit("labelMarker");
        e.exit("labelEnd");
        return c;
      }
    } else {
      return t(d);
    }
  }
  function c(d) {
    if (d === 40) {
      return e.attempt(ml, s, o ? s : f)(d);
    } else if (d === 91) {
      return e.attempt(dl, s, o ? a : f)(d);
    } else if (o) {
      return s(d);
    } else {
      return f(d);
    }
  }
  function a(d) {
    return e.attempt(gl, s, f)(d);
  }
  function s(d) {
    return n(d);
  }
  function f(d) {
    l._balanced = true;
    return t(d);
  }
}
function bl(e, n, t) {
  return r;
  function r(f) {
    e.enter("resource");
    e.enter("resourceMarker");
    e.consume(f);
    e.exit("resourceMarker");
    return i;
  }
  function i(f) {
    if (G(f)) {
      return Re(e, l)(f);
    } else {
      return l(f);
    }
  }
  function l(f) {
    if (f === 41) {
      return s(f);
    } else {
      return Wt(e, o, u, "resourceDestination", "resourceDestinationLiteral", "resourceDestinationLiteralMarker", "resourceDestinationRaw", "resourceDestinationString", 32)(f);
    }
  }
  function o(f) {
    if (G(f)) {
      return Re(e, c)(f);
    } else {
      return s(f);
    }
  }
  function u(f) {
    return t(f);
  }
  function c(f) {
    if (f === 34 || f === 39 || f === 40) {
      return Xt(e, a, t, "resourceTitle", "resourceTitleMarker", "resourceTitleString")(f);
    } else {
      return s(f);
    }
  }
  function a(f) {
    if (G(f)) {
      return Re(e, s)(f);
    } else {
      return s(f);
    }
  }
  function s(f) {
    if (f === 41) {
      e.enter("resourceMarker");
      e.consume(f);
      e.exit("resourceMarker");
      e.exit("resource");
      return n;
    } else {
      return t(f);
    }
  }
}
function wl(e, n, t) {
  const r = this;
  return i;
  function i(u) {
    return Yt.call(r, e, l, o, "reference", "referenceMarker", "referenceString")(u);
  }
  function l(u) {
    if (r.parser.defined.includes(Te(r.sliceSerialize(r.events[r.events.length - 1][1]).slice(1, -1)))) {
      return n(u);
    } else {
      return t(u);
    }
  }
  function o(u) {
    return t(u);
  }
}
function Sl(e, n, t) {
  return r;
  function r(l) {
    e.enter("reference");
    e.enter("referenceMarker");
    e.consume(l);
    e.exit("referenceMarker");
    return i;
  }
  function i(l) {
    if (l === 93) {
      e.enter("referenceMarker");
      e.consume(l);
      e.exit("referenceMarker");
      e.exit("reference");
      return n;
    } else {
      return t(l);
    }
  }
}
const Cl = {
  name: "labelStartImage",
  resolveAll: vn.resolveAll,
  tokenize: El
};
function El(e, n, t) {
  const r = this;
  return i;
  function i(u) {
    e.enter("labelImage");
    e.enter("labelImageMarker");
    e.consume(u);
    e.exit("labelImageMarker");
    return l;
  }
  function l(u) {
    if (u === 91) {
      e.enter("labelMarker");
      e.consume(u);
      e.exit("labelMarker");
      e.exit("labelImage");
      return o;
    } else {
      return t(u);
    }
  }
  function o(u) {
    if (u === 94 && "_hiddenFootnoteSupport" in r.parser.constructs) {
      return t(u);
    } else {
      return n(u);
    }
  }
}
const Il = {
  name: "labelStartLink",
  resolveAll: vn.resolveAll,
  tokenize: Tl
};
function Tl(e, n, t) {
  const r = this;
  return i;
  function i(o) {
    e.enter("labelLink");
    e.enter("labelMarker");
    e.consume(o);
    e.exit("labelMarker");
    e.exit("labelLink");
    return l;
  }
  function l(o) {
    if (o === 94 && "_hiddenFootnoteSupport" in r.parser.constructs) {
      return t(o);
    } else {
      return n(o);
    }
  }
}
const rn = {
  name: "lineEnding",
  tokenize: Al
};
function Al(e, n) {
  return t;
  function t(r) {
    e.enter("lineEnding");
    e.consume(r);
    e.exit("lineEnding");
    return $(e, n, "linePrefix");
  }
}
const We = {
  name: "thematicBreak",
  tokenize: Pl
};
function Pl(e, n, t) {
  let r = 0;
  let i;
  return l;
  function l(a) {
    e.enter("thematicBreak");
    return o(a);
  }
  function o(a) {
    i = a;
    return u(a);
  }
  function u(a) {
    if (a === i) {
      e.enter("thematicBreakSequence");
      return c(a);
    } else if (r >= 3 && (a === null || z(a))) {
      e.exit("thematicBreak");
      return n(a);
    } else {
      return t(a);
    }
  }
  function c(a) {
    if (a === i) {
      e.consume(a);
      r++;
      return c;
    } else {
      e.exit("thematicBreakSequence");
      if (N(a)) {
        return $(e, u, "whitespace")(a);
      } else {
        return u(a);
      }
    }
  }
}
const K = {
  continuation: {
    tokenize: Dl
  },
  exit: _l,
  name: "list",
  tokenize: vl
};
const zl = {
  partial: true,
  tokenize: Nl
};
const Ll = {
  partial: true,
  tokenize: Ol
};
function vl(e, n, t) {
  const r = this;
  const i = r.events[r.events.length - 1];
  let l = i && i[1].type === "linePrefix" ? i[2].sliceSerialize(i[1], true).length : 0;
  let o = 0;
  return u;
  function u(p) {
    const w = r.containerState.type || (p === 42 || p === 43 || p === 45 ? "listUnordered" : "listOrdered");
    if (w === "listUnordered" ? !r.containerState.marker || p === r.containerState.marker : xn(p)) {
      if (!r.containerState.type) {
        r.containerState.type = w;
        e.enter(w, {
          _container: true
        });
      }
      if (w === "listUnordered") {
        e.enter("listItemPrefix");
        if (p === 42 || p === 45) {
          return e.check(We, t, a)(p);
        } else {
          return a(p);
        }
      }
      if (!r.interrupt || p === 49) {
        e.enter("listItemPrefix");
        e.enter("listItemValue");
        return c(p);
      }
    }
    return t(p);
  }
  function c(p) {
    if (xn(p) && ++o < 10) {
      e.consume(p);
      return c;
    } else if ((!r.interrupt || o < 2) && (r.containerState.marker ? p === r.containerState.marker : p === 41 || p === 46)) {
      e.exit("listItemValue");
      return a(p);
    } else {
      return t(p);
    }
  }
  function a(p) {
    e.enter("listItemMarker");
    e.consume(p);
    e.exit("listItemMarker");
    r.containerState.marker = r.containerState.marker || p;
    return e.check(Qe, r.interrupt ? t : s, e.attempt(zl, d, f));
  }
  function s(p) {
    r.containerState.initialBlankLine = true;
    l++;
    return d(p);
  }
  function f(p) {
    if (N(p)) {
      e.enter("listItemPrefixWhitespace");
      e.consume(p);
      e.exit("listItemPrefixWhitespace");
      return d;
    } else {
      return t(p);
    }
  }
  function d(p) {
    r.containerState.size = l + r.sliceSerialize(e.exit("listItemPrefix"), true).length;
    return n(p);
  }
}
function Dl(e, n, t) {
  const r = this;
  r.containerState._closeFlow = undefined;
  return e.check(Qe, i, l);
  function i(u) {
    r.containerState.furtherBlankLines = r.containerState.furtherBlankLines || r.containerState.initialBlankLine;
    return $(e, n, "listItemIndent", r.containerState.size + 1)(u);
  }
  function l(u) {
    if (r.containerState.furtherBlankLines || !N(u)) {
      r.containerState.furtherBlankLines = undefined;
      r.containerState.initialBlankLine = undefined;
      return o(u);
    } else {
      r.containerState.furtherBlankLines = undefined;
      r.containerState.initialBlankLine = undefined;
      return e.attempt(Ll, n, o)(u);
    }
  }
  function o(u) {
    r.containerState._closeFlow = true;
    r.interrupt = undefined;
    return $(e, e.attempt(K, n, t), "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? undefined : 4)(u);
  }
}
function Ol(e, n, t) {
  const r = this;
  return $(e, i, "listItemIndent", r.containerState.size + 1);
  function i(l) {
    const o = r.events[r.events.length - 1];
    if (o && o[1].type === "listItemIndent" && o[2].sliceSerialize(o[1], true).length === r.containerState.size) {
      return n(l);
    } else {
      return t(l);
    }
  }
}
function _l(e) {
  e.exit(this.containerState.type);
}
function Nl(e, n, t) {
  const r = this;
  return $(e, i, "listItemPrefixWhitespace", r.parser.constructs.disable.null.includes("codeIndented") ? undefined : 5);
  function i(l) {
    const o = r.events[r.events.length - 1];
    if (!N(l) && o && o[1].type === "listItemPrefixWhitespace") {
      return n(l);
    } else {
      return t(l);
    }
  }
}
const ut = {
  name: "setextUnderline",
  resolveTo: Fl,
  tokenize: Rl
};
function Fl(e, n) {
  let t = e.length;
  let r;
  let i;
  let l;
  while (t--) {
    if (e[t][0] === "enter") {
      if (e[t][1].type === "content") {
        r = t;
        break;
      }
      if (e[t][1].type === "paragraph") {
        i = t;
      }
    } else {
      if (e[t][1].type === "content") {
        e.splice(t, 1);
      }
      if (!l && e[t][1].type === "definition") {
        l = t;
      }
    }
  }
  const o = {
    type: "setextHeading",
    start: {
      ...e[r][1].start
    },
    end: {
      ...e[e.length - 1][1].end
    }
  };
  e[i][1].type = "setextHeadingText";
  if (l) {
    e.splice(i, 0, ["enter", o, n]);
    e.splice(l + 1, 0, ["exit", e[r][1], n]);
    e[r][1].end = {
      ...e[l][1].end
    };
  } else {
    e[r][1] = o;
  }
  e.push(["exit", o, n]);
  return e;
}
function Rl(e, n, t) {
  const r = this;
  let i;
  return l;
  function l(a) {
    let s = r.events.length;
    let f;
    while (s--) {
      if (r.events[s][1].type !== "lineEnding" && r.events[s][1].type !== "linePrefix" && r.events[s][1].type !== "content") {
        f = r.events[s][1].type === "paragraph";
        break;
      }
    }
    if (!r.parser.lazy[r.now().line] && (r.interrupt || f)) {
      e.enter("setextHeadingLine");
      i = a;
      return o(a);
    } else {
      return t(a);
    }
  }
  function o(a) {
    e.enter("setextHeadingLineSequence");
    return u(a);
  }
  function u(a) {
    if (a === i) {
      e.consume(a);
      return u;
    } else {
      e.exit("setextHeadingLineSequence");
      if (N(a)) {
        return $(e, c, "lineSuffix")(a);
      } else {
        return c(a);
      }
    }
  }
  function c(a) {
    if (a === null || z(a)) {
      e.exit("setextHeadingLine");
      return n(a);
    } else {
      return t(a);
    }
  }
}
const Ml = {
  tokenize: Bl
};
function Bl(e) {
  const n = this;
  const t = e.attempt(Qe, r, e.attempt(this.parser.constructs.flowInitial, i, $(e, e.attempt(this.parser.constructs.flow, i, e.attempt(qi, i)), "linePrefix")));
  return t;
  function r(l) {
    if (l === null) {
      e.consume(l);
      return;
    }
    e.enter("lineEndingBlank");
    e.consume(l);
    e.exit("lineEndingBlank");
    n.currentConstruct = undefined;
    return t;
  }
  function i(l) {
    if (l === null) {
      e.consume(l);
      return;
    }
    e.enter("lineEnding");
    e.consume(l);
    e.exit("lineEnding");
    n.currentConstruct = undefined;
    return t;
  }
}
const jl = {
  resolveAll: Kt()
};
const Hl = Qt("string");
const Ul = Qt("text");
function Qt(e) {
  return {
    resolveAll: Kt(e === "text" ? Vl : undefined),
    tokenize: n
  };
  function n(t) {
    const r = this;
    const i = this.parser.constructs[e];
    const l = t.attempt(i, o, u);
    return o;
    function o(s) {
      if (a(s)) {
        return l(s);
      } else {
        return u(s);
      }
    }
    function u(s) {
      if (s === null) {
        t.consume(s);
        return;
      }
      t.enter("data");
      t.consume(s);
      return c;
    }
    function c(s) {
      if (a(s)) {
        t.exit("data");
        return l(s);
      } else {
        t.consume(s);
        return c;
      }
    }
    function a(s) {
      if (s === null) {
        return true;
      }
      const f = i[s];
      let d = -1;
      if (f) {
        while (++d < f.length) {
          const p = f[d];
          if (!p.previous || p.previous.call(r, r.previous)) {
            return true;
          }
        }
      }
      return false;
    }
  }
}
function Kt(e) {
  return n;
  function n(t, r) {
    let i = -1;
    let l;
    while (++i <= t.length) {
      if (l === undefined) {
        if (t[i] && t[i][1].type === "data") {
          l = i;
          i++;
        }
      } else if (!t[i] || t[i][1].type !== "data") {
        if (i !== l + 2) {
          t[l][1].end = t[i - 1][1].end;
          t.splice(l + 2, i - l - 2);
          i = l + 2;
        }
        l = undefined;
      }
    }
    if (e) {
      return e(t, r);
    } else {
      return t;
    }
  }
}
function Vl(e, n) {
  let t = 0;
  while (++t <= e.length) {
    if ((t === e.length || e[t][1].type === "lineEnding") && e[t - 1][1].type === "data") {
      const r = e[t - 1][1];
      const i = n.sliceStream(r);
      let l = i.length;
      let o = -1;
      let u = 0;
      let c;
      while (l--) {
        const a = i[l];
        if (typeof a == "string") {
          for (o = a.length; a.charCodeAt(o - 1) === 32;) {
            u++;
            o--;
          }
          if (o) {
            break;
          }
          o = -1;
        } else if (a === -2) {
          c = true;
          u++;
        } else if (a !== -1) {
          l++;
          break;
        }
      }
      if (n._contentTypeTextTrailing && t === e.length) {
        u = 0;
      }
      if (u) {
        const a = {
          type: t === e.length || c || u < 2 ? "lineSuffix" : "hardBreakTrailing",
          start: {
            _bufferIndex: l ? o : r.start._bufferIndex + o,
            _index: r.start._index + l,
            line: r.end.line,
            column: r.end.column - u,
            offset: r.end.offset - u
          },
          end: {
            ...r.end
          }
        };
        r.end = {
          ...a.start
        };
        if (r.start.offset === r.end.offset) {
          Object.assign(r, a);
        } else {
          e.splice(t, 0, ["enter", a, n], ["exit", a, n]);
          t += 2;
        }
      }
      t++;
    }
  }
  return e;
}
const ql = {
  42: K,
  43: K,
  45: K,
  48: K,
  49: K,
  50: K,
  51: K,
  52: K,
  53: K,
  54: K,
  55: K,
  56: K,
  57: K,
  62: Ut
};
const $l = {
  91: Qi
};
const Wl = {
  [-2]: tn,
  [-1]: tn,
  32: tn
};
const Yl = {
  35: nl,
  42: We,
  45: [ut, We],
  60: ll,
  61: ut,
  95: We,
  96: lt,
  126: lt
};
const Xl = {
  38: qt,
  92: Vt
};
const Ql = {
  [-5]: rn,
  [-4]: rn,
  [-3]: rn,
  33: Cl,
  38: qt,
  42: kn,
  60: [Ii, fl],
  91: Il,
  92: [Zi, Vt],
  93: vn,
  95: kn,
  96: Mi
};
const Kl = {
  null: [kn, jl]
};
const Gl = {
  null: [42, 95]
};
const Jl = {
  null: []
};
const Zl = Object.freeze(Object.defineProperty({
  __proto__: null,
  attentionMarkers: Gl,
  contentInitial: $l,
  disable: Jl,
  document: ql,
  flow: Yl,
  flowInitial: Wl,
  insideSpan: Kl,
  string: Xl,
  text: Ql
}, Symbol.toStringTag, {
  value: "Module"
}));
function eo(e, n, t) {
  let r = {
    _bufferIndex: -1,
    _index: 0,
    line: t && t.line || 1,
    column: t && t.column || 1,
    offset: t && t.offset || 0
  };
  const i = {};
  const l = [];
  let o = [];
  let u = [];
  const c = {
    attempt: _(H),
    check: _(y),
    consume: L,
    enter: E,
    exit: B,
    interrupt: _(y, {
      interrupt: true
    })
  };
  const a = {
    code: null,
    containerState: {},
    defineSkip: C,
    events: [],
    now: w,
    parser: e,
    previous: null,
    sliceSerialize: d,
    sliceStream: p,
    write: f
  };
  let s = n.tokenize.call(a, c);
  if (n.resolveAll) {
    l.push(n);
  }
  return a;
  function f(A) {
    o = te(o, A);
    I();
    if (o[o.length - 1] !== null) {
      return [];
    } else {
      U(n, 0);
      a.events = Ln(l, a.events, a);
      return a.events;
    }
  }
  function d(A, T) {
    return to(p(A), T);
  }
  function p(A) {
    return no(o, A);
  }
  function w() {
    const {
      _bufferIndex: A,
      _index: T,
      line: V,
      column: P,
      offset: S
    } = r;
    return {
      _bufferIndex: A,
      _index: T,
      line: V,
      column: P,
      offset: S
    };
  }
  function C(A) {
    i[A.line] = A.column;
    R();
  }
  function I() {
    let A;
    while (r._index < o.length) {
      const T = o[r._index];
      if (typeof T == "string") {
        A = r._index;
        if (r._bufferIndex < 0) {
          r._bufferIndex = 0;
        }
        while (r._index === A && r._bufferIndex < T.length) {
          x(T.charCodeAt(r._bufferIndex));
        }
      } else {
        x(T);
      }
    }
  }
  function x(A) {
    s = s(A);
  }
  function L(A) {
    if (z(A)) {
      r.line++;
      r.column = 1;
      r.offset += A === -3 ? 2 : 1;
      R();
    } else if (A !== -1) {
      r.column++;
      r.offset++;
    }
    if (r._bufferIndex < 0) {
      r._index++;
    } else {
      r._bufferIndex++;
      if (r._bufferIndex === o[r._index].length) {
        r._bufferIndex = -1;
        r._index++;
      }
    }
    a.previous = A;
  }
  function E(A, T) {
    const V = T || {};
    V.type = A;
    V.start = w();
    a.events.push(["enter", V, a]);
    u.push(V);
    return V;
  }
  function B(A) {
    const T = u.pop();
    T.end = w();
    a.events.push(["exit", T, a]);
    return T;
  }
  function H(A, T) {
    U(A, T.from);
  }
  function y(A, T) {
    T.restore();
  }
  function _(A, T) {
    return V;
    function V(P, S, M) {
      let Y;
      let re;
      let ce;
      let h;
      if (Array.isArray(P)) {
        return pe(P);
      } else if ("tokenize" in P) {
        return pe([P]);
      } else {
        return ie(P);
      }
      function ie(X) {
        return ze;
        function ze(me) {
          const be = me !== null && X[me];
          const we = me !== null && X.null;
          const Ue = [...(Array.isArray(be) ? be : be ? [be] : []), ...(Array.isArray(we) ? we : we ? [we] : [])];
          return pe(Ue)(me);
        }
      }
      function pe(X) {
        Y = X;
        re = 0;
        if (X.length === 0) {
          return M;
        } else {
          return m(X[re]);
        }
      }
      function m(X) {
        return ze;
        function ze(me) {
          h = F();
          ce = X;
          if (!X.partial) {
            a.currentConstruct = X;
          }
          if (X.name && a.parser.constructs.disable.null.includes(X.name)) {
            return ye();
          } else {
            return X.tokenize.call(T ? Object.assign(Object.create(a), T) : a, c, le, ye)(me);
          }
        }
      }
      function le(X) {
        A(ce, h);
        return S;
      }
      function ye(X) {
        h.restore();
        if (++re < Y.length) {
          return m(Y[re]);
        } else {
          return M;
        }
      }
    }
  }
  function U(A, T) {
    if (A.resolveAll && !l.includes(A)) {
      l.push(A);
    }
    if (A.resolve) {
      se(a.events, T, a.events.length - T, A.resolve(a.events.slice(T), a));
    }
    if (A.resolveTo) {
      a.events = A.resolveTo(a.events, a);
    }
  }
  function F() {
    const A = w();
    const T = a.previous;
    const V = a.currentConstruct;
    const P = a.events.length;
    const S = Array.from(u);
    return {
      from: P,
      restore: M
    };
    function M() {
      r = A;
      a.previous = T;
      a.currentConstruct = V;
      a.events.length = P;
      u = S;
      R();
    }
  }
  function R() {
    if (r.line in i && r.column < 2) {
      r.column = i[r.line];
      r.offset += i[r.line] - 1;
    }
  }
}
function no(e, n) {
  const t = n.start._index;
  const r = n.start._bufferIndex;
  const i = n.end._index;
  const l = n.end._bufferIndex;
  let o;
  if (t === i) {
    o = [e[t].slice(r, l)];
  } else {
    o = e.slice(t, i);
    if (r > -1) {
      const u = o[0];
      if (typeof u == "string") {
        o[0] = u.slice(r);
      } else {
        o.shift();
      }
    }
    if (l > 0) {
      o.push(e[i].slice(0, l));
    }
  }
  return o;
}
function to(e, n) {
  let t = -1;
  const r = [];
  let i;
  while (++t < e.length) {
    const l = e[t];
    let o;
    if (typeof l == "string") {
      o = l;
    } else {
      switch (l) {
        case -5:
          {
            o = "\r";
            break;
          }
        case -4:
          {
            o = `
`;
            break;
          }
        case -3:
          {
            o = `\r
`;
            break;
          }
        case -2:
          {
            o = n ? " " : "\t";
            break;
          }
        case -1:
          {
            if (!n && i) {
              continue;
            }
            o = " ";
            break;
          }
        default:
          o = String.fromCharCode(l);
      }
    }
    i = l === -2;
    r.push(o);
  }
  return r.join("");
}
function ro(e) {
  const r = {
    constructs: ci([Zl, ...((e || {}).extensions || [])]),
    content: i(xi),
    defined: [],
    document: i(bi),
    flow: i(Ml),
    lazy: {},
    string: i(Hl),
    text: i(Ul)
  };
  return r;
  function i(l) {
    return o;
    function o(u) {
      return eo(r, l, u);
    }
  }
}
function io(e) {
  while (!$t(e));
  return e;
}
const at = /[\0\t\n\r]/g;
function lo() {
  let e = 1;
  let n = "";
  let t = true;
  let r;
  return i;
  function i(l, o, u) {
    const c = [];
    let a;
    let s;
    let f;
    let d;
    let p;
    l = n + (typeof l == "string" ? l.toString() : new TextDecoder(o || undefined).decode(l));
    f = 0;
    n = "";
    if (t) {
      if (l.charCodeAt(0) === 65279) {
        f++;
      }
      t = undefined;
    }
    while (f < l.length) {
      at.lastIndex = f;
      a = at.exec(l);
      d = a && a.index !== undefined ? a.index : l.length;
      p = l.charCodeAt(d);
      if (!a) {
        n = l.slice(f);
        break;
      }
      if (p === 10 && f === d && r) {
        c.push(-3);
        r = undefined;
      } else {
        if (r) {
          c.push(-5);
          r = undefined;
        }
        if (f < d) {
          c.push(l.slice(f, d));
          e += d - f;
        }
        switch (p) {
          case 0:
            {
              c.push(65533);
              e++;
              break;
            }
          case 9:
            {
              s = Math.ceil(e / 4) * 4;
              c.push(-2);
              while (e++ < s) {
                c.push(-1);
              }
              break;
            }
          case 10:
            {
              c.push(-4);
              e = 1;
              break;
            }
          default:
            r = true;
            e = 1;
        }
      }
      f = d + 1;
    }
    if (u) {
      if (r) {
        c.push(-5);
      }
      if (n) {
        c.push(n);
      }
      c.push(null);
    }
    return c;
  }
}
const oo = /\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;
function uo(e) {
  return e.replace(oo, ao);
}
function ao(e, n, t) {
  if (n) {
    return n;
  }
  if (t.charCodeAt(0) === 35) {
    const i = t.charCodeAt(1);
    const l = i === 120 || i === 88;
    return Ht(t.slice(l ? 2 : 1), l ? 16 : 10);
  }
  return zn(t) || e;
}
const Gt = {}.hasOwnProperty;
function so(e, n, t) {
  if (n && typeof n == "object") {
    t = n;
    n = undefined;
  }
  return co(t)(io(ro(t).document().write(lo()(e, n, true))));
}
function co(e) {
  const n = {
    transforms: [],
    canContainEols: ["emphasis", "fragment", "heading", "paragraph", "strong"],
    enter: {
      autolink: l(jn),
      autolinkProtocol: F,
      autolinkEmail: F,
      atxHeading: l(Rn),
      blockQuote: l(we),
      characterEscape: F,
      characterReference: F,
      codeFenced: l(Ue),
      codeFencedFenceInfo: o,
      codeFencedFenceMeta: o,
      codeIndented: l(Ue, o),
      codeText: l(ar, o),
      codeTextData: F,
      data: F,
      codeFlowValue: F,
      definition: l(sr),
      definitionDestinationString: o,
      definitionLabelString: o,
      definitionTitleString: o,
      emphasis: l(cr),
      hardBreakEscape: l(Mn),
      hardBreakTrailing: l(Mn),
      htmlFlow: l(Bn, o),
      htmlFlowData: F,
      htmlText: l(Bn, o),
      htmlTextData: F,
      image: l(pr),
      label: o,
      link: l(jn),
      listItem: l(fr),
      listItemValue: d,
      listOrdered: l(Hn, f),
      listUnordered: l(Hn),
      paragraph: l(hr),
      reference: m,
      referenceString: o,
      resourceDestinationString: o,
      resourceTitleString: o,
      setextHeading: l(Rn),
      strong: l(mr),
      thematicBreak: l(gr)
    },
    exit: {
      atxHeading: c(),
      atxHeadingSequence: H,
      autolink: c(),
      autolinkEmail: be,
      autolinkProtocol: me,
      blockQuote: c(),
      characterEscapeValue: R,
      characterReferenceMarkerHexadecimal: ye,
      characterReferenceMarkerNumeric: ye,
      characterReferenceValue: X,
      characterReference: ze,
      codeFenced: c(I),
      codeFencedFence: C,
      codeFencedFenceInfo: p,
      codeFencedFenceMeta: w,
      codeFlowValue: R,
      codeIndented: c(x),
      codeText: c(S),
      codeTextData: R,
      data: R,
      definition: c(),
      definitionDestinationString: B,
      definitionLabelString: L,
      definitionTitleString: E,
      emphasis: c(),
      hardBreakEscape: c(T),
      hardBreakTrailing: c(T),
      htmlFlow: c(V),
      htmlFlowData: R,
      htmlText: c(P),
      htmlTextData: R,
      image: c(Y),
      label: ce,
      labelText: re,
      lineEnding: A,
      link: c(M),
      listItem: c(),
      listOrdered: c(),
      listUnordered: c(),
      paragraph: c(),
      referenceString: le,
      resourceDestinationString: h,
      resourceTitleString: ie,
      resource: pe,
      setextHeading: c(U),
      setextHeadingLineSequence: _,
      setextHeadingText: y,
      strong: c(),
      thematicBreak: c()
    }
  };
  Jt(n, (e || {}).mdastExtensions || []);
  const t = {};
  return r;
  function r(g) {
    let b = {
      type: "root",
      children: []
    };
    const v = {
      stack: [b],
      tokenStack: [],
      config: n,
      enter: u,
      exit: a,
      buffer: o,
      resume: s,
      data: t
    };
    const O = [];
    let j = -1;
    while (++j < g.length) {
      if (g[j][1].type === "listOrdered" || g[j][1].type === "listUnordered") {
        if (g[j][0] === "enter") {
          O.push(j);
        } else {
          const oe = O.pop();
          j = i(g, oe, j);
        }
      }
    }
    for (j = -1; ++j < g.length;) {
      const oe = n[g[j][0]];
      if (Gt.call(oe, g[j][1].type)) {
        oe[g[j][1].type].call(Object.assign({
          sliceSerialize: g[j][2].sliceSerialize
        }, v), g[j][1]);
      }
    }
    if (v.tokenStack.length > 0) {
      const oe = v.tokenStack[v.tokenStack.length - 1];
      (oe[1] || st).call(v, undefined, oe[0]);
    }
    b.position = {
      start: de(g.length > 0 ? g[0][1].start : {
        line: 1,
        column: 1,
        offset: 0
      }),
      end: de(g.length > 0 ? g[g.length - 2][1].end : {
        line: 1,
        column: 1,
        offset: 0
      })
    };
    j = -1;
    while (++j < n.transforms.length) {
      b = n.transforms[j](b) || b;
    }
    return b;
  }
  function i(g, b, v) {
    let O = b - 1;
    let j = -1;
    let oe = false;
    let xe;
    let fe;
    let Le;
    let ve;
    while (++O <= v) {
      const Z = g[O];
      switch (Z[1].type) {
        case "listUnordered":
        case "listOrdered":
        case "blockQuote":
          {
            if (Z[0] === "enter") {
              j++;
            } else {
              j--;
            }
            ve = undefined;
            break;
          }
        case "lineEndingBlank":
          {
            if (Z[0] === "enter") {
              if (xe && !ve && !j && !Le) {
                Le = O;
              }
              ve = undefined;
            }
            break;
          }
        case "linePrefix":
        case "listItemValue":
        case "listItemMarker":
        case "listItemPrefix":
        case "listItemPrefixWhitespace":
          break;
        default:
          ve = undefined;
      }
      if (!j && Z[0] === "enter" && Z[1].type === "listItemPrefix" || j === -1 && Z[0] === "exit" && (Z[1].type === "listUnordered" || Z[1].type === "listOrdered")) {
        if (xe) {
          let Se = O;
          for (fe = undefined; Se--;) {
            const he = g[Se];
            if (he[1].type === "lineEnding" || he[1].type === "lineEndingBlank") {
              if (he[0] === "exit") {
                continue;
              }
              if (fe) {
                g[fe][1].type = "lineEndingBlank";
                oe = true;
              }
              he[1].type = "lineEnding";
              fe = Se;
            } else if (he[1].type !== "linePrefix" && he[1].type !== "blockQuotePrefix" && he[1].type !== "blockQuotePrefixWhitespace" && he[1].type !== "blockQuoteMarker" && he[1].type !== "listItemIndent") {
              break;
            }
          }
          if (Le && (!fe || Le < fe)) {
            xe._spread = true;
          }
          xe.end = Object.assign({}, fe ? g[fe][1].start : Z[1].end);
          g.splice(fe || O, 0, ["exit", xe, Z[2]]);
          O++;
          v++;
        }
        if (Z[1].type === "listItemPrefix") {
          const Se = {
            type: "listItem",
            _spread: false,
            start: Object.assign({}, Z[1].start),
            end: undefined
          };
          xe = Se;
          g.splice(O, 0, ["enter", Se, Z[2]]);
          O++;
          v++;
          Le = undefined;
          ve = true;
        }
      }
    }
    g[b][1]._spread = oe;
    return v;
  }
  function l(g, b) {
    return v;
    function v(O) {
      u.call(this, g(O), O);
      if (b) {
        b.call(this, O);
      }
    }
  }
  function o() {
    this.stack.push({
      type: "fragment",
      children: []
    });
  }
  function u(g, b, v) {
    this.stack[this.stack.length - 1].children.push(g);
    this.stack.push(g);
    this.tokenStack.push([b, v || undefined]);
    g.position = {
      start: de(b.start),
      end: undefined
    };
  }
  function c(g) {
    return b;
    function b(v) {
      if (g) {
        g.call(this, v);
      }
      a.call(this, v);
    }
  }
  function a(g, b) {
    const v = this.stack.pop();
    const O = this.tokenStack.pop();
    if (O) {
      if (O[0].type !== g.type) {
        if (b) {
          b.call(this, g, O[0]);
        } else {
          (O[1] || st).call(this, g, O[0]);
        }
      }
    } else {
      throw new Error("Cannot close `" + g.type + "` (" + Fe({
        start: g.start,
        end: g.end
      }) + "): it’s not open");
    }
    v.position.end = de(g.end);
  }
  function s() {
    return ai(this.stack.pop());
  }
  function f() {
    this.data.expectingFirstListItemValue = true;
  }
  function d(g) {
    if (this.data.expectingFirstListItemValue) {
      const b = this.stack[this.stack.length - 2];
      b.start = Number.parseInt(this.sliceSerialize(g), 10);
      this.data.expectingFirstListItemValue = undefined;
    }
  }
  function p() {
    const g = this.resume();
    const b = this.stack[this.stack.length - 1];
    b.lang = g;
  }
  function w() {
    const g = this.resume();
    const b = this.stack[this.stack.length - 1];
    b.meta = g;
  }
  function C() {
    if (!this.data.flowCodeInside) {
      this.buffer();
      this.data.flowCodeInside = true;
    }
  }
  function I() {
    const g = this.resume();
    const b = this.stack[this.stack.length - 1];
    b.value = g.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g, "");
    this.data.flowCodeInside = undefined;
  }
  function x() {
    const g = this.resume();
    const b = this.stack[this.stack.length - 1];
    b.value = g.replace(/(\r?\n|\r)$/g, "");
  }
  function L(g) {
    const b = this.resume();
    const v = this.stack[this.stack.length - 1];
    v.label = b;
    v.identifier = Te(this.sliceSerialize(g)).toLowerCase();
  }
  function E() {
    const g = this.resume();
    const b = this.stack[this.stack.length - 1];
    b.title = g;
  }
  function B() {
    const g = this.resume();
    const b = this.stack[this.stack.length - 1];
    b.url = g;
  }
  function H(g) {
    const b = this.stack[this.stack.length - 1];
    if (!b.depth) {
      const v = this.sliceSerialize(g).length;
      b.depth = v;
    }
  }
  function y() {
    this.data.setextHeadingSlurpLineEnding = true;
  }
  function _(g) {
    const b = this.stack[this.stack.length - 1];
    b.depth = this.sliceSerialize(g).codePointAt(0) === 61 ? 1 : 2;
  }
  function U() {
    this.data.setextHeadingSlurpLineEnding = undefined;
  }
  function F(g) {
    const v = this.stack[this.stack.length - 1].children;
    let O = v[v.length - 1];
    if (!O || O.type !== "text") {
      O = dr();
      O.position = {
        start: de(g.start),
        end: undefined
      };
      v.push(O);
    }
    this.stack.push(O);
  }
  function R(g) {
    const b = this.stack.pop();
    b.value += this.sliceSerialize(g);
    b.position.end = de(g.end);
  }
  function A(g) {
    const b = this.stack[this.stack.length - 1];
    if (this.data.atHardBreak) {
      const v = b.children[b.children.length - 1];
      v.position.end = de(g.end);
      this.data.atHardBreak = undefined;
      return;
    }
    if (!this.data.setextHeadingSlurpLineEnding && n.canContainEols.includes(b.type)) {
      F.call(this, g);
      R.call(this, g);
    }
  }
  function T() {
    this.data.atHardBreak = true;
  }
  function V() {
    const g = this.resume();
    const b = this.stack[this.stack.length - 1];
    b.value = g;
  }
  function P() {
    const g = this.resume();
    const b = this.stack[this.stack.length - 1];
    b.value = g;
  }
  function S() {
    const g = this.resume();
    const b = this.stack[this.stack.length - 1];
    b.value = g;
  }
  function M() {
    const g = this.stack[this.stack.length - 1];
    if (this.data.inReference) {
      const b = this.data.referenceType || "shortcut";
      g.type += "Reference";
      g.referenceType = b;
      delete g.url;
      delete g.title;
    } else {
      delete g.identifier;
      delete g.label;
    }
    this.data.referenceType = undefined;
  }
  function Y() {
    const g = this.stack[this.stack.length - 1];
    if (this.data.inReference) {
      const b = this.data.referenceType || "shortcut";
      g.type += "Reference";
      g.referenceType = b;
      delete g.url;
      delete g.title;
    } else {
      delete g.identifier;
      delete g.label;
    }
    this.data.referenceType = undefined;
  }
  function re(g) {
    const b = this.sliceSerialize(g);
    const v = this.stack[this.stack.length - 2];
    v.label = uo(b);
    v.identifier = Te(b).toLowerCase();
  }
  function ce() {
    const g = this.stack[this.stack.length - 1];
    const b = this.resume();
    const v = this.stack[this.stack.length - 1];
    this.data.inReference = true;
    if (v.type === "link") {
      const O = g.children;
      v.children = O;
    } else {
      v.alt = b;
    }
  }
  function h() {
    const g = this.resume();
    const b = this.stack[this.stack.length - 1];
    b.url = g;
  }
  function ie() {
    const g = this.resume();
    const b = this.stack[this.stack.length - 1];
    b.title = g;
  }
  function pe() {
    this.data.inReference = undefined;
  }
  function m() {
    this.data.referenceType = "collapsed";
  }
  function le(g) {
    const b = this.resume();
    const v = this.stack[this.stack.length - 1];
    v.label = b;
    v.identifier = Te(this.sliceSerialize(g)).toLowerCase();
    this.data.referenceType = "full";
  }
  function ye(g) {
    this.data.characterReferenceType = g.type;
  }
  function X(g) {
    const b = this.sliceSerialize(g);
    const v = this.data.characterReferenceType;
    let O;
    if (v) {
      O = Ht(b, v === "characterReferenceMarkerNumeric" ? 10 : 16);
      this.data.characterReferenceType = undefined;
    } else {
      O = zn(b);
    }
    const j = this.stack[this.stack.length - 1];
    j.value += O;
  }
  function ze(g) {
    const b = this.stack.pop();
    b.position.end = de(g.end);
  }
  function me(g) {
    R.call(this, g);
    const b = this.stack[this.stack.length - 1];
    b.url = this.sliceSerialize(g);
  }
  function be(g) {
    R.call(this, g);
    const b = this.stack[this.stack.length - 1];
    b.url = "mailto:" + this.sliceSerialize(g);
  }
  function we() {
    return {
      type: "blockquote",
      children: []
    };
  }
  function Ue() {
    return {
      type: "code",
      lang: null,
      meta: null,
      value: ""
    };
  }
  function ar() {
    return {
      type: "inlineCode",
      value: ""
    };
  }
  function sr() {
    return {
      type: "definition",
      identifier: "",
      label: null,
      title: null,
      url: ""
    };
  }
  function cr() {
    return {
      type: "emphasis",
      children: []
    };
  }
  function Rn() {
    return {
      type: "heading",
      depth: 0,
      children: []
    };
  }
  function Mn() {
    return {
      type: "break"
    };
  }
  function Bn() {
    return {
      type: "html",
      value: ""
    };
  }
  function pr() {
    return {
      type: "image",
      title: null,
      url: "",
      alt: null
    };
  }
  function jn() {
    return {
      type: "link",
      title: null,
      url: "",
      children: []
    };
  }
  function Hn(g) {
    return {
      type: "list",
      ordered: g.type === "listOrdered",
      start: null,
      spread: g._spread,
      children: []
    };
  }
  function fr(g) {
    return {
      type: "listItem",
      spread: g._spread,
      checked: null,
      children: []
    };
  }
  function hr() {
    return {
      type: "paragraph",
      children: []
    };
  }
  function mr() {
    return {
      type: "strong",
      children: []
    };
  }
  function dr() {
    return {
      type: "text",
      value: ""
    };
  }
  function gr() {
    return {
      type: "thematicBreak"
    };
  }
}
function de(e) {
  return {
    line: e.line,
    column: e.column,
    offset: e.offset
  };
}
function Jt(e, n) {
  let t = -1;
  while (++t < n.length) {
    const r = n[t];
    if (Array.isArray(r)) {
      Jt(e, r);
    } else {
      po(e, r);
    }
  }
}
function po(e, n) {
  let t;
  for (t in n) {
    if (Gt.call(n, t)) {
      switch (t) {
        case "canContainEols":
          {
            const r = n[t];
            if (r) {
              e[t].push(...r);
            }
            break;
          }
        case "transforms":
          {
            const r = n[t];
            if (r) {
              e[t].push(...r);
            }
            break;
          }
        case "enter":
        case "exit":
          {
            const r = n[t];
            if (r) {
              Object.assign(e[t], r);
            }
            break;
          }
      }
    }
  }
}
function st(e, n) {
  throw e ? new Error("Cannot close `" + e.type + "` (" + Fe({
    start: e.start,
    end: e.end
  }) + "): a different token (`" + n.type + "`, " + Fe({
    start: n.start,
    end: n.end
  }) + ") is open") : new Error("Cannot close document, a token (`" + n.type + "`, " + Fe({
    start: n.start,
    end: n.end
  }) + ") is still open");
}
function fo(e) {
  const n = this;
  n.parser = t;
  function t(r) {
    return so(r, {
      ...n.data("settings"),
      ...e,
      extensions: n.data("micromarkExtensions") || [],
      mdastExtensions: n.data("fromMarkdownExtensions") || []
    });
  }
}
function ho(e, n) {
  const t = {
    type: "element",
    tagName: "blockquote",
    properties: {},
    children: e.wrap(e.all(n), true)
  };
  e.patch(n, t);
  return e.applyData(n, t);
}
function mo(e, n) {
  const t = {
    type: "element",
    tagName: "br",
    properties: {},
    children: []
  };
  e.patch(n, t);
  return [e.applyData(n, t), {
    type: "text",
    value: `
`
  }];
}
function go(e, n) {
  const t = n.value ? `${n.value}
` : "";
  const r = {};
  const i = n.lang ? n.lang.split(/\s+/) : [];
  if (i.length > 0) {
    r.className = ["language-" + i[0]];
  }
  let l = {
    type: "element",
    tagName: "code",
    properties: r,
    children: [{
      type: "text",
      value: t
    }]
  };
  if (n.meta) {
    l.data = {
      meta: n.meta
    };
  }
  e.patch(n, l);
  l = e.applyData(n, l);
  l = {
    type: "element",
    tagName: "pre",
    properties: {},
    children: [l]
  };
  e.patch(n, l);
  return l;
}
function yo(e, n) {
  const t = {
    type: "element",
    tagName: "del",
    properties: {},
    children: e.all(n)
  };
  e.patch(n, t);
  return e.applyData(n, t);
}
function xo(e, n) {
  const t = {
    type: "element",
    tagName: "em",
    properties: {},
    children: e.all(n)
  };
  e.patch(n, t);
  return e.applyData(n, t);
}
function ko(e, n) {
  const t = typeof e.options.clobberPrefix == "string" ? e.options.clobberPrefix : "user-content-";
  const r = String(n.identifier).toUpperCase();
  const i = Pe(r.toLowerCase());
  const l = e.footnoteOrder.indexOf(r);
  let o;
  let u = e.footnoteCounts.get(r);
  if (u === undefined) {
    u = 0;
    e.footnoteOrder.push(r);
    o = e.footnoteOrder.length;
  } else {
    o = l + 1;
  }
  u += 1;
  e.footnoteCounts.set(r, u);
  const c = {
    type: "element",
    tagName: "a",
    properties: {
      href: "#" + t + "fn-" + i,
      id: t + "fnref-" + i + (u > 1 ? "-" + u : ""),
      dataFootnoteRef: true,
      ariaDescribedBy: ["footnote-label"]
    },
    children: [{
      type: "text",
      value: String(o)
    }]
  };
  e.patch(n, c);
  const a = {
    type: "element",
    tagName: "sup",
    properties: {},
    children: [c]
  };
  e.patch(n, a);
  return e.applyData(n, a);
}
function bo(e, n) {
  const t = {
    type: "element",
    tagName: "h" + n.depth,
    properties: {},
    children: e.all(n)
  };
  e.patch(n, t);
  return e.applyData(n, t);
}
function wo(e, n) {
  if (e.options.allowDangerousHtml) {
    const t = {
      type: "raw",
      value: n.value
    };
    e.patch(n, t);
    return e.applyData(n, t);
  }
}
function Zt(e, n) {
  const t = n.referenceType;
  let r = "]";
  if (t === "collapsed") {
    r += "[]";
  } else if (t === "full") {
    r += "[" + (n.label || n.identifier) + "]";
  }
  if (n.type === "imageReference") {
    return [{
      type: "text",
      value: "![" + n.alt + r
    }];
  }
  const i = e.all(n);
  const l = i[0];
  if (l && l.type === "text") {
    l.value = "[" + l.value;
  } else {
    i.unshift({
      type: "text",
      value: "["
    });
  }
  const o = i[i.length - 1];
  if (o && o.type === "text") {
    o.value += r;
  } else {
    i.push({
      type: "text",
      value: r
    });
  }
  return i;
}
function So(e, n) {
  const t = String(n.identifier).toUpperCase();
  const r = e.definitionById.get(t);
  if (!r) {
    return Zt(e, n);
  }
  const i = {
    src: Pe(r.url || ""),
    alt: n.alt
  };
  if (r.title !== null && r.title !== undefined) {
    i.title = r.title;
  }
  const l = {
    type: "element",
    tagName: "img",
    properties: i,
    children: []
  };
  e.patch(n, l);
  return e.applyData(n, l);
}
function Co(e, n) {
  const t = {
    src: Pe(n.url)
  };
  if (n.alt !== null && n.alt !== undefined) {
    t.alt = n.alt;
  }
  if (n.title !== null && n.title !== undefined) {
    t.title = n.title;
  }
  const r = {
    type: "element",
    tagName: "img",
    properties: t,
    children: []
  };
  e.patch(n, r);
  return e.applyData(n, r);
}
function Eo(e, n) {
  const t = {
    type: "text",
    value: n.value.replace(/\r?\n|\r/g, " ")
  };
  e.patch(n, t);
  const r = {
    type: "element",
    tagName: "code",
    properties: {},
    children: [t]
  };
  e.patch(n, r);
  return e.applyData(n, r);
}
function Io(e, n) {
  const t = String(n.identifier).toUpperCase();
  const r = e.definitionById.get(t);
  if (!r) {
    return Zt(e, n);
  }
  const i = {
    href: Pe(r.url || "")
  };
  if (r.title !== null && r.title !== undefined) {
    i.title = r.title;
  }
  const l = {
    type: "element",
    tagName: "a",
    properties: i,
    children: e.all(n)
  };
  e.patch(n, l);
  return e.applyData(n, l);
}
function To(e, n) {
  const t = {
    href: Pe(n.url)
  };
  if (n.title !== null && n.title !== undefined) {
    t.title = n.title;
  }
  const r = {
    type: "element",
    tagName: "a",
    properties: t,
    children: e.all(n)
  };
  e.patch(n, r);
  return e.applyData(n, r);
}
function Ao(e, n, t) {
  const r = e.all(n);
  const i = t ? Po(t) : er(n);
  const l = {};
  const o = [];
  if (typeof n.checked == "boolean") {
    const s = r[0];
    let f;
    if (s && s.type === "element" && s.tagName === "p") {
      f = s;
    } else {
      f = {
        type: "element",
        tagName: "p",
        properties: {},
        children: []
      };
      r.unshift(f);
    }
    if (f.children.length > 0) {
      f.children.unshift({
        type: "text",
        value: " "
      });
    }
    f.children.unshift({
      type: "element",
      tagName: "input",
      properties: {
        type: "checkbox",
        checked: n.checked,
        disabled: true
      },
      children: []
    });
    l.className = ["task-list-item"];
  }
  let u = -1;
  while (++u < r.length) {
    const s = r[u];
    if (i || u !== 0 || s.type !== "element" || s.tagName !== "p") {
      o.push({
        type: "text",
        value: `
`
      });
    }
    if (s.type === "element" && s.tagName === "p" && !i) {
      o.push(...s.children);
    } else {
      o.push(s);
    }
  }
  const c = r[r.length - 1];
  if (c && (i || c.type !== "element" || c.tagName !== "p")) {
    o.push({
      type: "text",
      value: `
`
    });
  }
  const a = {
    type: "element",
    tagName: "li",
    properties: l,
    children: o
  };
  e.patch(n, a);
  return e.applyData(n, a);
}
function Po(e) {
  let n = false;
  if (e.type === "list") {
    n = e.spread || false;
    const t = e.children;
    let r = -1;
    while (!n && ++r < t.length) {
      n = er(t[r]);
    }
  }
  return n;
}
function er(e) {
  const n = e.spread;
  return n ?? e.children.length > 1;
}
function zo(e, n) {
  const t = {};
  const r = e.all(n);
  let i = -1;
  for (typeof n.start == "number" && n.start !== 1 && (t.start = n.start); ++i < r.length;) {
    const o = r[i];
    if (o.type === "element" && o.tagName === "li" && o.properties && Array.isArray(o.properties.className) && o.properties.className.includes("task-list-item")) {
      t.className = ["contains-task-list"];
      break;
    }
  }
  const l = {
    type: "element",
    tagName: n.ordered ? "ol" : "ul",
    properties: t,
    children: e.wrap(r, true)
  };
  e.patch(n, l);
  return e.applyData(n, l);
}
function Lo(e, n) {
  const t = {
    type: "element",
    tagName: "p",
    properties: {},
    children: e.all(n)
  };
  e.patch(n, t);
  return e.applyData(n, t);
}
function vo(e, n) {
  const t = {
    type: "root",
    children: e.wrap(e.all(n))
  };
  e.patch(n, t);
  return e.applyData(n, t);
}
function Do(e, n) {
  const t = {
    type: "element",
    tagName: "strong",
    properties: {},
    children: e.all(n)
  };
  e.patch(n, t);
  return e.applyData(n, t);
}
function Oo(e, n) {
  const t = e.all(n);
  const r = t.shift();
  const i = [];
  if (r) {
    const o = {
      type: "element",
      tagName: "thead",
      properties: {},
      children: e.wrap([r], true)
    };
    e.patch(n.children[0], o);
    i.push(o);
  }
  if (t.length > 0) {
    const o = {
      type: "element",
      tagName: "tbody",
      properties: {},
      children: e.wrap(t, true)
    };
    const u = In(n.children[1]);
    const c = _t(n.children[n.children.length - 1]);
    if (u && c) {
      o.position = {
        start: u,
        end: c
      };
    }
    i.push(o);
  }
  const l = {
    type: "element",
    tagName: "table",
    properties: {},
    children: e.wrap(i, true)
  };
  e.patch(n, l);
  return e.applyData(n, l);
}
function _o(e, n, t) {
  const r = t ? t.children : undefined;
  const l = (r ? r.indexOf(n) : 1) === 0 ? "th" : "td";
  const o = t && t.type === "table" ? t.align : undefined;
  const u = o ? o.length : n.children.length;
  let c = -1;
  const a = [];
  while (++c < u) {
    const f = n.children[c];
    const d = {};
    const p = o ? o[c] : undefined;
    if (p) {
      d.align = p;
    }
    let w = {
      type: "element",
      tagName: l,
      properties: d,
      children: []
    };
    if (f) {
      w.children = e.all(f);
      e.patch(f, w);
      w = e.applyData(f, w);
    }
    a.push(w);
  }
  const s = {
    type: "element",
    tagName: "tr",
    properties: {},
    children: e.wrap(a, true)
  };
  e.patch(n, s);
  return e.applyData(n, s);
}
function No(e, n) {
  const t = {
    type: "element",
    tagName: "td",
    properties: {},
    children: e.all(n)
  };
  e.patch(n, t);
  return e.applyData(n, t);
}
const ct = 9;
const pt = 32;
function Fo(e) {
  const n = String(e);
  const t = /\r?\n|\r/g;
  let r = t.exec(n);
  let i = 0;
  const l = [];
  while (r) {
    l.push(ft(n.slice(i, r.index), i > 0, true), r[0]);
    i = r.index + r[0].length;
    r = t.exec(n);
  }
  l.push(ft(n.slice(i), i > 0, false));
  return l.join("");
}
function ft(e, n, t) {
  let r = 0;
  let i = e.length;
  if (n) {
    let l = e.codePointAt(r);
    while (l === ct || l === pt) {
      r++;
      l = e.codePointAt(r);
    }
  }
  if (t) {
    let l = e.codePointAt(i - 1);
    while (l === ct || l === pt) {
      i--;
      l = e.codePointAt(i - 1);
    }
  }
  if (i > r) {
    return e.slice(r, i);
  } else {
    return "";
  }
}
function Ro(e, n) {
  const t = {
    type: "text",
    value: Fo(String(n.value))
  };
  e.patch(n, t);
  return e.applyData(n, t);
}
function Mo(e, n) {
  const t = {
    type: "element",
    tagName: "hr",
    properties: {},
    children: []
  };
  e.patch(n, t);
  return e.applyData(n, t);
}
const Bo = {
  blockquote: ho,
  break: mo,
  code: go,
  delete: yo,
  emphasis: xo,
  footnoteReference: ko,
  heading: bo,
  html: wo,
  imageReference: So,
  image: Co,
  inlineCode: Eo,
  linkReference: Io,
  link: To,
  listItem: Ao,
  list: zo,
  paragraph: Lo,
  root: vo,
  strong: Do,
  table: Oo,
  tableCell: No,
  tableRow: _o,
  text: Ro,
  thematicBreak: Mo,
  toml: Ve,
  yaml: Ve,
  definition: Ve,
  footnoteDefinition: Ve
};
function Ve() {}
const nr = -1;
const Ke = 0;
const Me = 1;
const Ye = 2;
const Dn = 3;
const On = 4;
const _n = 5;
const Nn = 6;
const tr = 7;
const rr = 8;
const ht = typeof self == "object" ? self : globalThis;
const jo = (e, n) => {
  const t = (i, l) => {
    e.set(l, i);
    return i;
  };
  const r = i => {
    if (e.has(i)) {
      return e.get(i);
    }
    const [l, o] = n[i];
    switch (l) {
      case Ke:
      case nr:
        return t(o, i);
      case Me:
        {
          const u = t([], i);
          for (const c of o) {
            u.push(r(c));
          }
          return u;
        }
      case Ye:
        {
          const u = t({}, i);
          for (const [c, a] of o) {
            u[r(c)] = r(a);
          }
          return u;
        }
      case Dn:
        return t(new Date(o), i);
      case On:
        {
          const {
            source: u,
            flags: c
          } = o;
          return t(new RegExp(u, c), i);
        }
      case _n:
        {
          const u = t(new Map(), i);
          for (const [c, a] of o) {
            u.set(r(c), r(a));
          }
          return u;
        }
      case Nn:
        {
          const u = t(new Set(), i);
          for (const c of o) {
            u.add(r(c));
          }
          return u;
        }
      case tr:
        {
          const {
            name: u,
            message: c
          } = o;
          return t(new ht[u](c), i);
        }
      case rr:
        return t(BigInt(o), i);
      case "BigInt":
        return t(Object(BigInt(o)), i);
      case "ArrayBuffer":
        return t(new Uint8Array(o).buffer, o);
      case "DataView":
        {
          const {
            buffer: u
          } = new Uint8Array(o);
          return t(new DataView(u), o);
        }
    }
    return t(new ht[l](o), i);
  };
  return r;
};
const mt = e => jo(new Map(), e)(0);
const Ee = "";
const {
  toString: Ho
} = {};
const {
  keys: Uo
} = Object;
const Ne = e => {
  const n = typeof e;
  if (n !== "object" || !e) {
    return [Ke, n];
  }
  const t = Ho.call(e).slice(8, -1);
  switch (t) {
    case "Array":
      return [Me, Ee];
    case "Object":
      return [Ye, Ee];
    case "Date":
      return [Dn, Ee];
    case "RegExp":
      return [On, Ee];
    case "Map":
      return [_n, Ee];
    case "Set":
      return [Nn, Ee];
    case "DataView":
      return [Me, t];
  }
  if (t.includes("Array")) {
    return [Me, t];
  } else if (t.includes("Error")) {
    return [tr, t];
  } else {
    return [Ye, t];
  }
};
const qe = ([e, n]) => e === Ke && (n === "function" || n === "symbol");
const Vo = (e, n, t, r) => {
  const i = (o, u) => {
    const c = r.push(o) - 1;
    t.set(u, c);
    return c;
  };
  const l = o => {
    if (t.has(o)) {
      return t.get(o);
    }
    let [u, c] = Ne(o);
    switch (u) {
      case Ke:
        {
          let s = o;
          switch (c) {
            case "bigint":
              u = rr;
              s = o.toString();
              break;
            case "function":
            case "symbol":
              if (e) {
                throw new TypeError("unable to serialize " + c);
              }
              s = null;
              break;
            case "undefined":
              return i([nr], o);
          }
          return i([u, s], o);
        }
      case Me:
        {
          if (c) {
            let d = o;
            if (c === "DataView") {
              d = new Uint8Array(o.buffer);
            } else if (c === "ArrayBuffer") {
              d = new Uint8Array(o);
            }
            return i([c, [...d]], o);
          }
          const s = [];
          const f = i([u, s], o);
          for (const d of o) {
            s.push(l(d));
          }
          return f;
        }
      case Ye:
        {
          if (c) {
            switch (c) {
              case "BigInt":
                return i([c, o.toString()], o);
              case "Boolean":
              case "Number":
              case "String":
                return i([c, o.valueOf()], o);
            }
          }
          if (n && "toJSON" in o) {
            return l(o.toJSON());
          }
          const s = [];
          const f = i([u, s], o);
          for (const d of Uo(o)) {
            if (e || !qe(Ne(o[d]))) {
              s.push([l(d), l(o[d])]);
            }
          }
          return f;
        }
      case Dn:
        return i([u, o.toISOString()], o);
      case On:
        {
          const {
            source: s,
            flags: f
          } = o;
          return i([u, {
            source: s,
            flags: f
          }], o);
        }
      case _n:
        {
          const s = [];
          const f = i([u, s], o);
          for (const [d, p] of o) {
            if (e || !qe(Ne(d)) && !qe(Ne(p))) {
              s.push([l(d), l(p)]);
            }
          }
          return f;
        }
      case Nn:
        {
          const s = [];
          const f = i([u, s], o);
          for (const d of o) {
            if (e || !qe(Ne(d))) {
              s.push(l(d));
            }
          }
          return f;
        }
    }
    const {
      message: a
    } = o;
    return i([u, {
      name: c,
      message: a
    }], o);
  };
  return l;
};
const dt = (e, {
  json: n,
  lossy: t
} = {}) => {
  const r = [];
  Vo(!n && !t, !!n, new Map(), r)(e);
  return r;
};
const Xe = typeof structuredClone == "function" ? (e, n) => n && ("json" in n || "lossy" in n) ? mt(dt(e, n)) : structuredClone(e) : (e, n) => mt(dt(e, n));
function qo(e, n) {
  const t = [{
    type: "text",
    value: "↩"
  }];
  if (n > 1) {
    t.push({
      type: "element",
      tagName: "sup",
      properties: {},
      children: [{
        type: "text",
        value: String(n)
      }]
    });
  }
  return t;
}
function $o(e, n) {
  return "Back to reference " + (e + 1) + (n > 1 ? "-" + n : "");
}
function Wo(e) {
  const n = typeof e.options.clobberPrefix == "string" ? e.options.clobberPrefix : "user-content-";
  const t = e.options.footnoteBackContent || qo;
  const r = e.options.footnoteBackLabel || $o;
  const i = e.options.footnoteLabel || "Footnotes";
  const l = e.options.footnoteLabelTagName || "h2";
  const o = e.options.footnoteLabelProperties || {
    className: ["sr-only"]
  };
  const u = [];
  let c = -1;
  while (++c < e.footnoteOrder.length) {
    const a = e.footnoteById.get(e.footnoteOrder[c]);
    if (!a) {
      continue;
    }
    const s = e.all(a);
    const f = String(a.identifier).toUpperCase();
    const d = Pe(f.toLowerCase());
    let p = 0;
    const w = [];
    const C = e.footnoteCounts.get(f);
    while (C !== undefined && ++p <= C) {
      if (w.length > 0) {
        w.push({
          type: "text",
          value: " "
        });
      }
      let L = typeof t == "string" ? t : t(c, p);
      if (typeof L == "string") {
        L = {
          type: "text",
          value: L
        };
      }
      w.push({
        type: "element",
        tagName: "a",
        properties: {
          href: "#" + n + "fnref-" + d + (p > 1 ? "-" + p : ""),
          dataFootnoteBackref: "",
          ariaLabel: typeof r == "string" ? r : r(c, p),
          className: ["data-footnote-backref"]
        },
        children: Array.isArray(L) ? L : [L]
      });
    }
    const I = s[s.length - 1];
    if (I && I.type === "element" && I.tagName === "p") {
      const L = I.children[I.children.length - 1];
      if (L && L.type === "text") {
        L.value += " ";
      } else {
        I.children.push({
          type: "text",
          value: " "
        });
      }
      I.children.push(...w);
    } else {
      s.push(...w);
    }
    const x = {
      type: "element",
      tagName: "li",
      properties: {
        id: n + "fn-" + d
      },
      children: e.wrap(s, true)
    };
    e.patch(a, x);
    u.push(x);
  }
  if (u.length !== 0) {
    return {
      type: "element",
      tagName: "section",
      properties: {
        dataFootnotes: true,
        className: ["footnotes"]
      },
      children: [{
        type: "element",
        tagName: l,
        properties: {
          ...Xe(o),
          id: "footnote-label"
        },
        children: [{
          type: "text",
          value: i
        }]
      }, {
        type: "text",
        value: `
`
      }, {
        type: "element",
        tagName: "ol",
        properties: {},
        children: e.wrap(u, true)
      }, {
        type: "text",
        value: `
`
      }]
    };
  }
}
const ir = function (e) {
  if (e == null) {
    return Ko;
  }
  if (typeof e == "function") {
    return Ge(e);
  }
  if (typeof e == "object") {
    if (Array.isArray(e)) {
      return Yo(e);
    } else {
      return Xo(e);
    }
  }
  if (typeof e == "string") {
    return Qo(e);
  }
  throw new Error("Expected function, string, or object as test");
};
function Yo(e) {
  const n = [];
  let t = -1;
  while (++t < e.length) {
    n[t] = ir(e[t]);
  }
  return Ge(r);
  function r(...i) {
    let l = -1;
    while (++l < n.length) {
      if (n[l].apply(this, i)) {
        return true;
      }
    }
    return false;
  }
}
function Xo(e) {
  const n = e;
  return Ge(t);
  function t(r) {
    const i = r;
    let l;
    for (l in e) {
      if (i[l] !== n[l]) {
        return false;
      }
    }
    return true;
  }
}
function Qo(e) {
  return Ge(n);
  function n(t) {
    return t && t.type === e;
  }
}
function Ge(e) {
  return n;
  function n(t, r, i) {
    return !!Go(t) && !!e.call(this, t, typeof r == "number" ? r : undefined, i || undefined);
  }
}
function Ko() {
  return true;
}
function Go(e) {
  return e !== null && typeof e == "object" && "type" in e;
}
const lr = [];
const Jo = true;
const gt = false;
const Zo = "skip";
function eu(e, n, t, r) {
  let i;
  if (typeof n == "function" && typeof t != "function") {
    r = t;
    t = n;
  } else {
    i = n;
  }
  const l = ir(i);
  const o = r ? -1 : 1;
  u(e, undefined, [])();
  function u(c, a, s) {
    const f = c && typeof c == "object" ? c : {};
    if (typeof f.type == "string") {
      const p = typeof f.tagName == "string" ? f.tagName : typeof f.name == "string" ? f.name : undefined;
      Object.defineProperty(d, "name", {
        value: "node (" + (c.type + (p ? "<" + p + ">" : "")) + ")"
      });
    }
    return d;
    function d() {
      let p = lr;
      let w;
      let C;
      let I;
      if ((!n || l(c, a, s[s.length - 1] || undefined)) && (p = nu(t(c, s)), p[0] === gt)) {
        return p;
      }
      if ("children" in c && c.children) {
        const x = c;
        if (x.children && p[0] !== Zo) {
          C = (r ? x.children.length : -1) + o;
          I = s.concat(x);
          while (C > -1 && C < x.children.length) {
            const L = x.children[C];
            w = u(L, C, I)();
            if (w[0] === gt) {
              return w;
            }
            C = typeof w[1] == "number" ? w[1] : C + o;
          }
        }
      }
      return p;
    }
  }
}
function nu(e) {
  if (Array.isArray(e)) {
    return e;
  } else if (typeof e == "number") {
    return [Jo, e];
  } else if (e == null) {
    return lr;
  } else {
    return [e];
  }
}
function or(e, n, t, r) {
  let i;
  let l;
  let o;
  if (typeof n == "function" && typeof t != "function") {
    l = undefined;
    o = n;
    i = t;
  } else {
    l = n;
    o = t;
    i = r;
  }
  eu(e, l, u, i);
  function u(c, a) {
    const s = a[a.length - 1];
    const f = s ? s.children.indexOf(c) : undefined;
    return o(c, f, s);
  }
}
const bn = {}.hasOwnProperty;
const tu = {};
function ru(e, n) {
  const t = n || tu;
  const r = new Map();
  const i = new Map();
  const l = new Map();
  const o = {
    ...Bo,
    ...t.handlers
  };
  const u = {
    all: a,
    applyData: lu,
    definitionById: r,
    footnoteById: i,
    footnoteCounts: l,
    footnoteOrder: [],
    handlers: o,
    one: c,
    options: t,
    patch: iu,
    wrap: uu
  };
  or(e, function (s) {
    if (s.type === "definition" || s.type === "footnoteDefinition") {
      const f = s.type === "definition" ? r : i;
      const d = String(s.identifier).toUpperCase();
      if (!f.has(d)) {
        f.set(d, s);
      }
    }
  });
  return u;
  function c(s, f) {
    const d = s.type;
    const p = u.handlers[d];
    if (bn.call(u.handlers, d) && p) {
      return p(u, s, f);
    }
    if (u.options.passThrough && u.options.passThrough.includes(d)) {
      if ("children" in s) {
        const {
          children: C,
          ...I
        } = s;
        const x = Xe(I);
        x.children = u.all(s);
        return x;
      }
      return Xe(s);
    }
    return (u.options.unknownHandler || ou)(u, s, f);
  }
  function a(s) {
    const f = [];
    if ("children" in s) {
      const d = s.children;
      let p = -1;
      while (++p < d.length) {
        const w = u.one(d[p], s);
        if (w) {
          if (p && d[p - 1].type === "break" && (!Array.isArray(w) && w.type === "text" && (w.value = yt(w.value)), !Array.isArray(w) && w.type === "element")) {
            const C = w.children[0];
            if (C && C.type === "text") {
              C.value = yt(C.value);
            }
          }
          if (Array.isArray(w)) {
            f.push(...w);
          } else {
            f.push(w);
          }
        }
      }
    }
    return f;
  }
}
function iu(e, n) {
  if (e.position) {
    n.position = jr(e);
  }
}
function lu(e, n) {
  let t = n;
  if (e && e.data) {
    const r = e.data.hName;
    const i = e.data.hChildren;
    const l = e.data.hProperties;
    if (typeof r == "string") {
      if (t.type === "element") {
        t.tagName = r;
      } else {
        const o = "children" in t ? t.children : [t];
        t = {
          type: "element",
          tagName: r,
          properties: {},
          children: o
        };
      }
    }
    if (t.type === "element" && l) {
      Object.assign(t.properties, Xe(l));
    }
    if ("children" in t && t.children && i !== null && i !== undefined) {
      t.children = i;
    }
  }
  return t;
}
function ou(e, n) {
  const t = n.data || {};
  const r = "value" in n && !bn.call(t, "hProperties") && !bn.call(t, "hChildren") ? {
    type: "text",
    value: n.value
  } : {
    type: "element",
    tagName: "div",
    properties: {},
    children: e.all(n)
  };
  e.patch(n, r);
  return e.applyData(n, r);
}
function uu(e, n) {
  const t = [];
  let r = -1;
  for (n && t.push({
    type: "text",
    value: `
`
  }); ++r < e.length;) {
    if (r) {
      t.push({
        type: "text",
        value: `
`
      });
    }
    t.push(e[r]);
  }
  if (n && e.length > 0) {
    t.push({
      type: "text",
      value: `
`
    });
  }
  return t;
}
function yt(e) {
  let n = 0;
  let t = e.charCodeAt(n);
  while (t === 9 || t === 32) {
    n++;
    t = e.charCodeAt(n);
  }
  return e.slice(n);
}
function xt(e, n) {
  const t = ru(e, n);
  const r = t.one(e, undefined);
  const i = Wo(t);
  const l = Array.isArray(r) ? {
    type: "root",
    children: r
  } : r || {
    type: "root",
    children: []
  };
  if (i) {
    l.children.push({
      type: "text",
      value: `
`
    }, i);
  }
  return l;
}
function au(e, n) {
  if (e && "run" in e) {
    return async function (t, r) {
      const i = xt(t, {
        file: r,
        ...n
      });
      await e.run(i, r);
    };
  } else {
    return function (t, r) {
      return xt(t, {
        file: r,
        ...(e || n)
      });
    };
  }
}
function kt(e) {
  if (e) {
    throw e;
  }
}
var ln;
var bt;
function su() {
  if (bt) {
    return ln;
  }
  bt = 1;
  var e = Object.prototype.hasOwnProperty;
  var n = Object.prototype.toString;
  var t = Object.defineProperty;
  var r = Object.getOwnPropertyDescriptor;
  function i(a) {
    if (typeof Array.isArray == "function") {
      return Array.isArray(a);
    } else {
      return n.call(a) === "[object Array]";
    }
  }
  function l(a) {
    if (!a || n.call(a) !== "[object Object]") {
      return false;
    }
    var s = e.call(a, "constructor");
    var f = a.constructor && a.constructor.prototype && e.call(a.constructor.prototype, "isPrototypeOf");
    if (a.constructor && !s && !f) {
      return false;
    }
    var d;
    for (d in a);
    return typeof d === "undefined" || e.call(a, d);
  }
  function o(a, s) {
    if (t && s.name === "__proto__") {
      t(a, s.name, {
        enumerable: true,
        configurable: true,
        value: s.newValue,
        writable: true
      });
    } else {
      a[s.name] = s.newValue;
    }
  }
  function u(a, s) {
    if (s === "__proto__") {
      if (e.call(a, s)) {
        if (r) {
          return r(a, s).value;
        }
      } else {
        return;
      }
    }
    return a[s];
  }
  ln = function c() {
    var a;
    var s;
    var f;
    var d;
    var p;
    var w;
    var C = arguments[0];
    var I = 1;
    var x = arguments.length;
    var L = false;
    if (typeof C == "boolean") {
      L = C;
      C = arguments[1] || {};
      I = 2;
    }
    if (C == null || typeof C != "object" && typeof C != "function") {
      C = {};
    }
    for (; I < x; ++I) {
      a = arguments[I];
      if (a != null) {
        for (s in a) {
          f = u(C, s);
          d = u(a, s);
          if (C !== d) {
            if (L && d && (l(d) || (p = i(d)))) {
              if (p) {
                p = false;
                w = f && i(f) ? f : [];
              } else {
                w = f && l(f) ? f : {};
              }
              o(C, {
                name: s,
                newValue: c(L, w, d)
              });
            } else if (typeof d !== "undefined") {
              o(C, {
                name: s,
                newValue: d
              });
            }
          }
        }
      }
    }
    return C;
  };
  return ln;
}
var cu = su();
const on = Tt(cu);
function wn(e) {
  if (typeof e != "object" || e === null) {
    return false;
  }
  const n = Object.getPrototypeOf(e);
  return (n === null || n === Object.prototype || Object.getPrototypeOf(n) === null) && !(Symbol.toStringTag in e) && !(Symbol.iterator in e);
}
function pu() {
  const e = [];
  const n = {
    run: t,
    use: r
  };
  return n;
  function t(...i) {
    let l = -1;
    const o = i.pop();
    if (typeof o != "function") {
      throw new TypeError("Expected function as last argument, not " + o);
    }
    u(null, ...i);
    function u(c, ...a) {
      const s = e[++l];
      let f = -1;
      if (c) {
        o(c);
        return;
      }
      while (++f < i.length) {
        if (a[f] === null || a[f] === undefined) {
          a[f] = i[f];
        }
      }
      i = a;
      if (s) {
        fu(s, u)(...a);
      } else {
        o(null, ...a);
      }
    }
  }
  function r(i) {
    if (typeof i != "function") {
      throw new TypeError("Expected `middelware` to be a function, not " + i);
    }
    e.push(i);
    return n;
  }
}
function fu(e, n) {
  let t;
  return r;
  function r(...o) {
    const u = e.length > o.length;
    let c;
    if (u) {
      o.push(i);
    }
    try {
      c = e.apply(this, o);
    } catch (a) {
      const s = a;
      if (u && t) {
        throw s;
      }
      return i(s);
    }
    if (!u) {
      if (c && c.then && typeof c.then == "function") {
        c.then(l, i);
      } else if (c instanceof Error) {
        i(c);
      } else {
        l(c);
      }
    }
  }
  function i(o, ...u) {
    if (!t) {
      t = true;
      n(o, ...u);
    }
  }
  function l(o) {
    i(null, o);
  }
}
const ue = {
  basename: hu,
  dirname: mu,
  extname: du,
  join: gu,
  sep: "/"
};
function hu(e, n) {
  if (n !== undefined && typeof n != "string") {
    throw new TypeError("\"ext\" argument must be a string");
  }
  He(e);
  let t = 0;
  let r = -1;
  let i = e.length;
  let l;
  if (n === undefined || n.length === 0 || n.length > e.length) {
    while (i--) {
      if (e.codePointAt(i) === 47) {
        if (l) {
          t = i + 1;
          break;
        }
      } else if (r < 0) {
        l = true;
        r = i + 1;
      }
    }
    if (r < 0) {
      return "";
    } else {
      return e.slice(t, r);
    }
  }
  if (n === e) {
    return "";
  }
  let o = -1;
  let u = n.length - 1;
  while (i--) {
    if (e.codePointAt(i) === 47) {
      if (l) {
        t = i + 1;
        break;
      }
    } else {
      if (o < 0) {
        l = true;
        o = i + 1;
      }
      if (u > -1) {
        if (e.codePointAt(i) === n.codePointAt(u--)) {
          if (u < 0) {
            r = i;
          }
        } else {
          u = -1;
          r = o;
        }
      }
    }
  }
  if (t === r) {
    r = o;
  } else if (r < 0) {
    r = e.length;
  }
  return e.slice(t, r);
}
function mu(e) {
  He(e);
  if (e.length === 0) {
    return ".";
  }
  let n = -1;
  let t = e.length;
  let r;
  while (--t) {
    if (e.codePointAt(t) === 47) {
      if (r) {
        n = t;
        break;
      }
    } else {
      r ||= true;
    }
  }
  if (n < 0) {
    if (e.codePointAt(0) === 47) {
      return "/";
    } else {
      return ".";
    }
  } else if (n === 1 && e.codePointAt(0) === 47) {
    return "//";
  } else {
    return e.slice(0, n);
  }
}
function du(e) {
  He(e);
  let n = e.length;
  let t = -1;
  let r = 0;
  let i = -1;
  let l = 0;
  let o;
  while (n--) {
    const u = e.codePointAt(n);
    if (u === 47) {
      if (o) {
        r = n + 1;
        break;
      }
      continue;
    }
    if (t < 0) {
      o = true;
      t = n + 1;
    }
    if (u === 46) {
      if (i < 0) {
        i = n;
      } else if (l !== 1) {
        l = 1;
      }
    } else if (i > -1) {
      l = -1;
    }
  }
  if (i < 0 || t < 0 || l === 0 || l === 1 && i === t - 1 && i === r + 1) {
    return "";
  } else {
    return e.slice(i, t);
  }
}
function gu(...e) {
  let n = -1;
  let t;
  while (++n < e.length) {
    He(e[n]);
    if (e[n]) {
      t = t === undefined ? e[n] : t + "/" + e[n];
    }
  }
  if (t === undefined) {
    return ".";
  } else {
    return yu(t);
  }
}
function yu(e) {
  He(e);
  const n = e.codePointAt(0) === 47;
  let t = xu(e, !n);
  if (t.length === 0 && !n) {
    t = ".";
  }
  if (t.length > 0 && e.codePointAt(e.length - 1) === 47) {
    t += "/";
  }
  if (n) {
    return "/" + t;
  } else {
    return t;
  }
}
function xu(e, n) {
  let t = "";
  let r = 0;
  let i = -1;
  let l = 0;
  let o = -1;
  let u;
  let c;
  while (++o <= e.length) {
    if (o < e.length) {
      u = e.codePointAt(o);
    } else {
      if (u === 47) {
        break;
      }
      u = 47;
    }
    if (u === 47) {
      if (i !== o - 1 && l !== 1) {
        if (i !== o - 1 && l === 2) {
          if (t.length < 2 || r !== 2 || t.codePointAt(t.length - 1) !== 46 || t.codePointAt(t.length - 2) !== 46) {
            if (t.length > 2) {
              c = t.lastIndexOf("/");
              if (c !== t.length - 1) {
                if (c < 0) {
                  t = "";
                  r = 0;
                } else {
                  t = t.slice(0, c);
                  r = t.length - 1 - t.lastIndexOf("/");
                }
                i = o;
                l = 0;
                continue;
              }
            } else if (t.length > 0) {
              t = "";
              r = 0;
              i = o;
              l = 0;
              continue;
            }
          }
          if (n) {
            t = t.length > 0 ? t + "/.." : "..";
            r = 2;
          }
        } else {
          if (t.length > 0) {
            t += "/" + e.slice(i + 1, o);
          } else {
            t = e.slice(i + 1, o);
          }
          r = o - i - 1;
        }
      }
      i = o;
      l = 0;
    } else if (u === 46 && l > -1) {
      l++;
    } else {
      l = -1;
    }
  }
  return t;
}
function He(e) {
  if (typeof e != "string") {
    throw new TypeError("Path must be a string. Received " + JSON.stringify(e));
  }
}
const ku = {
  cwd: bu
};
function bu() {
  return "/";
}
function Sn(e) {
  return e !== null && typeof e == "object" && !!("href" in e) && !!e.href && !!("protocol" in e) && !!e.protocol && e.auth === undefined;
}
function wu(e) {
  if (typeof e == "string") {
    e = new URL(e);
  } else if (!Sn(e)) {
    const n = new TypeError("The \"path\" argument must be of type string or an instance of URL. Received `" + e + "`");
    n.code = "ERR_INVALID_ARG_TYPE";
    throw n;
  }
  if (e.protocol !== "file:") {
    const n = new TypeError("The URL must be of scheme file");
    n.code = "ERR_INVALID_URL_SCHEME";
    throw n;
  }
  return Su(e);
}
function Su(e) {
  if (e.hostname !== "") {
    const r = new TypeError("File URL host must be \"localhost\" or empty on darwin");
    r.code = "ERR_INVALID_FILE_URL_HOST";
    throw r;
  }
  const n = e.pathname;
  let t = -1;
  while (++t < n.length) {
    if (n.codePointAt(t) === 37 && n.codePointAt(t + 1) === 50) {
      const r = n.codePointAt(t + 2);
      if (r === 70 || r === 102) {
        const i = new TypeError("File URL path must not include encoded / characters");
        i.code = "ERR_INVALID_FILE_URL_PATH";
        throw i;
      }
    }
  }
  return decodeURIComponent(n);
}
const un = ["history", "path", "basename", "stem", "extname", "dirname"];
class ur {
  constructor(n) {
    let t;
    if (n) {
      if (Sn(n)) {
        t = {
          path: n
        };
      } else if (typeof n == "string" || Cu(n)) {
        t = {
          value: n
        };
      } else {
        t = n;
      }
    } else {
      t = {};
    }
    this.cwd = "cwd" in t ? "" : ku.cwd();
    this.data = {};
    this.history = [];
    this.messages = [];
    this.value;
    this.map;
    this.result;
    this.stored;
    let r = -1;
    while (++r < un.length) {
      const l = un[r];
      if (l in t && t[l] !== undefined && t[l] !== null) {
        this[l] = l === "history" ? [...t[l]] : t[l];
      }
    }
    let i;
    for (i in t) {
      if (!un.includes(i)) {
        this[i] = t[i];
      }
    }
  }
  get basename() {
    if (typeof this.path == "string") {
      return ue.basename(this.path);
    } else {
      return undefined;
    }
  }
  set basename(n) {
    sn(n, "basename");
    an(n, "basename");
    this.path = ue.join(this.dirname || "", n);
  }
  get dirname() {
    if (typeof this.path == "string") {
      return ue.dirname(this.path);
    } else {
      return undefined;
    }
  }
  set dirname(n) {
    wt(this.basename, "dirname");
    this.path = ue.join(n || "", this.basename);
  }
  get extname() {
    if (typeof this.path == "string") {
      return ue.extname(this.path);
    } else {
      return undefined;
    }
  }
  set extname(n) {
    an(n, "extname");
    wt(this.dirname, "extname");
    if (n) {
      if (n.codePointAt(0) !== 46) {
        throw new Error("`extname` must start with `.`");
      }
      if (n.includes(".", 1)) {
        throw new Error("`extname` cannot contain multiple dots");
      }
    }
    this.path = ue.join(this.dirname, this.stem + (n || ""));
  }
  get path() {
    return this.history[this.history.length - 1];
  }
  set path(n) {
    if (Sn(n)) {
      n = wu(n);
    }
    sn(n, "path");
    if (this.path !== n) {
      this.history.push(n);
    }
  }
  get stem() {
    if (typeof this.path == "string") {
      return ue.basename(this.path, this.extname);
    } else {
      return undefined;
    }
  }
  set stem(n) {
    sn(n, "stem");
    an(n, "stem");
    this.path = ue.join(this.dirname || "", n + (this.extname || ""));
  }
  fail(n, t, r) {
    const i = this.message(n, t, r);
    i.fatal = true;
    throw i;
  }
  info(n, t, r) {
    const i = this.message(n, t, r);
    i.fatal = undefined;
    return i;
  }
  message(n, t, r) {
    const i = new Q(n, t, r);
    if (this.path) {
      i.name = this.path + ":" + i.name;
      i.file = this.path;
    }
    i.fatal = false;
    this.messages.push(i);
    return i;
  }
  toString(n) {
    if (this.value === undefined) {
      return "";
    } else if (typeof this.value == "string") {
      return this.value;
    } else {
      return new TextDecoder(n || undefined).decode(this.value);
    }
  }
}
function an(e, n) {
  if (e && e.includes(ue.sep)) {
    throw new Error("`" + n + "` cannot be a path: did not expect `" + ue.sep + "`");
  }
}
function sn(e, n) {
  if (!e) {
    throw new Error("`" + n + "` cannot be empty");
  }
}
function wt(e, n) {
  if (!e) {
    throw new Error("Setting `" + n + "` requires `path` to be set too");
  }
}
function Cu(e) {
  return !!e && typeof e == "object" && !!("byteLength" in e) && !!("byteOffset" in e);
}
const Eu = function (e) {
  const r = this.constructor.prototype;
  const i = r[e];
  const l = function () {
    return i.apply(l, arguments);
  };
  Object.setPrototypeOf(l, r);
  return l;
};
const Iu = {}.hasOwnProperty;
class Fn extends Eu {
  constructor() {
    super("copy");
    this.Compiler = undefined;
    this.Parser = undefined;
    this.attachers = [];
    this.compiler = undefined;
    this.freezeIndex = -1;
    this.frozen = undefined;
    this.namespace = {};
    this.parser = undefined;
    this.transformers = pu();
  }
  copy() {
    const n = new Fn();
    let t = -1;
    while (++t < this.attachers.length) {
      const r = this.attachers[t];
      n.use(...r);
    }
    n.data(on(true, {}, this.namespace));
    return n;
  }
  data(n, t) {
    if (typeof n == "string") {
      if (arguments.length === 2) {
        fn("data", this.frozen);
        this.namespace[n] = t;
        return this;
      } else {
        return Iu.call(this.namespace, n) && this.namespace[n] || undefined;
      }
    } else if (n) {
      fn("data", this.frozen);
      this.namespace = n;
      return this;
    } else {
      return this.namespace;
    }
  }
  freeze() {
    if (this.frozen) {
      return this;
    }
    const n = this;
    while (++this.freezeIndex < this.attachers.length) {
      const [t, ...r] = this.attachers[this.freezeIndex];
      if (r[0] === false) {
        continue;
      }
      if (r[0] === true) {
        r[0] = undefined;
      }
      const i = t.call(n, ...r);
      if (typeof i == "function") {
        this.transformers.use(i);
      }
    }
    this.frozen = true;
    this.freezeIndex = Number.POSITIVE_INFINITY;
    return this;
  }
  parse(n) {
    this.freeze();
    const t = $e(n);
    const r = this.parser || this.Parser;
    cn("parse", r);
    return r(String(t), t);
  }
  process(n, t) {
    const r = this;
    this.freeze();
    cn("process", this.parser || this.Parser);
    pn("process", this.compiler || this.Compiler);
    if (t) {
      return i(undefined, t);
    } else {
      return new Promise(i);
    }
    function i(l, o) {
      const u = $e(n);
      const c = r.parse(u);
      r.run(c, u, function (s, f, d) {
        if (s || !f || !d) {
          return a(s);
        }
        const p = f;
        const w = r.stringify(p, d);
        if (Pu(w)) {
          d.value = w;
        } else {
          d.result = w;
        }
        a(s, d);
      });
      function a(s, f) {
        if (s || !f) {
          o(s);
        } else if (l) {
          l(f);
        } else {
          t(undefined, f);
        }
      }
    }
  }
  processSync(n) {
    let t = false;
    let r;
    this.freeze();
    cn("processSync", this.parser || this.Parser);
    pn("processSync", this.compiler || this.Compiler);
    this.process(n, i);
    Ct("processSync", "process", t);
    return r;
    function i(l, o) {
      t = true;
      kt(l);
      r = o;
    }
  }
  run(n, t, r) {
    St(n);
    this.freeze();
    const i = this.transformers;
    if (!r && typeof t == "function") {
      r = t;
      t = undefined;
    }
    if (r) {
      return l(undefined, r);
    } else {
      return new Promise(l);
    }
    function l(o, u) {
      const c = $e(t);
      i.run(n, c, a);
      function a(s, f, d) {
        const p = f || n;
        if (s) {
          u(s);
        } else if (o) {
          o(p);
        } else {
          r(undefined, p, d);
        }
      }
    }
  }
  runSync(n, t) {
    let r = false;
    let i;
    this.run(n, t, l);
    Ct("runSync", "run", r);
    return i;
    function l(o, u) {
      kt(o);
      i = u;
      r = true;
    }
  }
  stringify(n, t) {
    this.freeze();
    const r = $e(t);
    const i = this.compiler || this.Compiler;
    pn("stringify", i);
    St(n);
    return i(n, r);
  }
  use(n, ...t) {
    const r = this.attachers;
    const i = this.namespace;
    fn("use", this.frozen);
    if (n != null) {
      if (typeof n == "function") {
        c(n, t);
      } else if (typeof n == "object") {
        if (Array.isArray(n)) {
          u(n);
        } else {
          o(n);
        }
      } else {
        throw new TypeError("Expected usable value, not `" + n + "`");
      }
    }
    return this;
    function l(a) {
      if (typeof a == "function") {
        c(a, []);
      } else if (typeof a == "object") {
        if (Array.isArray(a)) {
          const [s, ...f] = a;
          c(s, f);
        } else {
          o(a);
        }
      } else {
        throw new TypeError("Expected usable value, not `" + a + "`");
      }
    }
    function o(a) {
      if (!("plugins" in a) && !("settings" in a)) {
        throw new Error("Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither");
      }
      u(a.plugins);
      if (a.settings) {
        i.settings = on(true, i.settings, a.settings);
      }
    }
    function u(a) {
      let s = -1;
      if (a != null) {
        if (Array.isArray(a)) {
          while (++s < a.length) {
            const f = a[s];
            l(f);
          }
        } else {
          throw new TypeError("Expected a list of plugins, not `" + a + "`");
        }
      }
    }
    function c(a, s) {
      let f = -1;
      let d = -1;
      while (++f < r.length) {
        if (r[f][0] === a) {
          d = f;
          break;
        }
      }
      if (d === -1) {
        r.push([a, ...s]);
      } else if (s.length > 0) {
        let [p, ...w] = s;
        const C = r[d][1];
        if (wn(C) && wn(p)) {
          p = on(true, C, p);
        }
        r[d] = [a, p, ...w];
      }
    }
  }
}
const Tu = new Fn().freeze();
function cn(e, n) {
  if (typeof n != "function") {
    throw new TypeError("Cannot `" + e + "` without `parser`");
  }
}
function pn(e, n) {
  if (typeof n != "function") {
    throw new TypeError("Cannot `" + e + "` without `compiler`");
  }
}
function fn(e, n) {
  if (n) {
    throw new Error("Cannot call `" + e + "` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`.");
  }
}
function St(e) {
  if (!wn(e) || typeof e.type != "string") {
    throw new TypeError("Expected node, got `" + e + "`");
  }
}
function Ct(e, n, t) {
  if (!t) {
    throw new Error("`" + e + "` finished async. Use `" + n + "` instead");
  }
}
function $e(e) {
  if (Au(e)) {
    return e;
  } else {
    return new ur(e);
  }
}
function Au(e) {
  return !!e && typeof e == "object" && !!("message" in e) && !!("messages" in e);
}
function Pu(e) {
  return typeof e == "string" || zu(e);
}
function zu(e) {
  return !!e && typeof e == "object" && !!("byteLength" in e) && !!("byteOffset" in e);
}
const Lu = "https://github.com/remarkjs/react-markdown/blob/main/changelog.md";
const Et = [];
const It = {
  allowDangerousHtml: true
};
const vu = /^(https?|ircs?|mailto|xmpp)$/i;
const Du = [{
  from: "astPlugins",
  id: "remove-buggy-html-in-markdown-parser"
}, {
  from: "allowDangerousHtml",
  id: "remove-buggy-html-in-markdown-parser"
}, {
  from: "allowNode",
  id: "replace-allownode-allowedtypes-and-disallowedtypes",
  to: "allowElement"
}, {
  from: "allowedTypes",
  id: "replace-allownode-allowedtypes-and-disallowedtypes",
  to: "allowedElements"
}, {
  from: "className",
  id: "remove-classname"
}, {
  from: "disallowedTypes",
  id: "replace-allownode-allowedtypes-and-disallowedtypes",
  to: "disallowedElements"
}, {
  from: "escapeHtml",
  id: "remove-buggy-html-in-markdown-parser"
}, {
  from: "includeElementIndex",
  id: "#remove-includeelementindex"
}, {
  from: "includeNodeIndex",
  id: "change-includenodeindex-to-includeelementindex"
}, {
  from: "linkTarget",
  id: "remove-linktarget"
}, {
  from: "plugins",
  id: "change-plugins-to-remarkplugins",
  to: "remarkPlugins"
}, {
  from: "rawSourcePos",
  id: "#remove-rawsourcepos"
}, {
  from: "renderers",
  id: "change-renderers-to-components",
  to: "components"
}, {
  from: "source",
  id: "change-source-to-children",
  to: "children"
}, {
  from: "sourcePos",
  id: "#remove-sourcepos"
}, {
  from: "transformImageUri",
  id: "#add-urltransform",
  to: "urlTransform"
}, {
  from: "transformLinkUri",
  id: "#add-urltransform",
  to: "urlTransform"
}];
function Mu(e) {
  const n = Ou(e);
  const t = _u(e);
  return Nu(n.runSync(n.parse(t), t), e);
}
function Ou(e) {
  const n = e.rehypePlugins || Et;
  const t = e.remarkPlugins || Et;
  const r = e.remarkRehypeOptions ? {
    ...e.remarkRehypeOptions,
    ...It
  } : It;
  return Tu().use(fo).use(t).use(au, r).use(n);
}
function _u(e) {
  const n = e.children || "";
  const t = new ur();
  if (typeof n == "string") {
    t.value = n;
  }
  return t;
}
function Nu(e, n) {
  const t = n.allowedElements;
  const r = n.allowElement;
  const i = n.components;
  const l = n.disallowedElements;
  const o = n.skipHtml;
  const u = n.unwrapDisallowed;
  const c = n.urlTransform || Fu;
  for (const s of Du) {
    if (Object.hasOwn(n, s.from)) {
      "" + s.from + (s.to ? "use `" + s.to + "` instead" : "remove it") + Lu + s.id;
      undefined;
    }
  }
  or(e, a);
  return $r(e, {
    Fragment: Je.Fragment,
    components: i,
    ignoreInvalidStyle: true,
    jsx: Je.jsx,
    jsxs: Je.jsxs,
    passKeys: true,
    passNode: true
  });
  function a(s, f, d) {
    if (s.type === "raw" && d && typeof f == "number") {
      if (o) {
        d.children.splice(f, 1);
      } else {
        d.children[f] = {
          type: "text",
          value: s.value
        };
      }
      return f;
    }
    if (s.type === "element") {
      let p;
      for (p in nn) {
        if (Object.hasOwn(nn, p) && Object.hasOwn(s.properties, p)) {
          const w = s.properties[p];
          const C = nn[p];
          if (C === null || C.includes(s.tagName)) {
            s.properties[p] = c(String(w || ""), p, s);
          }
        }
      }
    }
    if (s.type === "element") {
      let p = t ? !t.includes(s.tagName) : l ? l.includes(s.tagName) : false;
      if (!p && r && typeof f == "number") {
        p = !r(s, f, d);
      }
      if (p && d && typeof f == "number") {
        if (u && s.children) {
          d.children.splice(f, 1, ...s.children);
        } else {
          d.children.splice(f, 1);
        }
        return f;
      }
    }
  }
}
function Fu(e) {
  const n = e.indexOf(":");
  const t = e.indexOf("?");
  const r = e.indexOf("#");
  const i = e.indexOf("/");
  if (n === -1 || i !== -1 && n > i || t !== -1 && n > t || r !== -1 && n > r || vu.test(e.slice(0, n))) {
    return e;
  } else {
    return "";
  }
}
export { Mu as M };