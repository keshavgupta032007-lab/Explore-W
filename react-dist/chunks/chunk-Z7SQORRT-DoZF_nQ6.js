import { r as i } from "./main-D2PsSDyW.js";
var K = /^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i, Ce = /^[\\/]{2}/;
function Qe(e, t) {
  return t + e.replace(/\\/g, "/");
}
var pe = "popstate";
function ge(e) {
  return typeof e == "object" && e != null && "pathname" in e && "search" in e && "hash" in e && "state" in e && "key" in e;
}
function Ze(e = {}) {
  function t(a, o) {
    let {
      pathname: l = "/",
      search: u = "",
      hash: s = ""
    } = D(a.location.hash.substring(1));
    return !l.startsWith("/") && !l.startsWith(".") && (l = "/" + l), re(
      "",
      { pathname: l, search: u, hash: s },
      // state defaults to `null` because `window.history.state` does
      o.state && o.state.usr || null,
      o.state && o.state.key || "default"
    );
  }
  function r(a, o) {
    let l = a.document.querySelector("base"), u = "";
    if (l && l.getAttribute("href")) {
      let s = a.location.href, c = s.indexOf("#");
      u = c === -1 ? s : s.slice(0, c);
    }
    return u + "#" + (typeof o == "string" ? o : N(o));
  }
  function n(a, o) {
    P(
      a.pathname.charAt(0) === "/",
      `relative pathnames are not supported in hash history.push(${JSON.stringify(
        o
      )})`
    );
  }
  return tt(
    t,
    r,
    n,
    e
  );
}
function w(e, t) {
  if (e === !1 || e === null || typeof e > "u")
    throw new Error(t);
}
function P(e, t) {
  if (!e) {
    typeof console < "u" && console.warn(t);
    try {
      throw new Error(t);
    } catch {
    }
  }
}
function et() {
  return Math.random().toString(36).substring(2, 10);
}
function ye(e, t) {
  return {
    usr: e.state,
    key: e.key,
    idx: t,
    masked: e.mask ? {
      pathname: e.pathname,
      search: e.search,
      hash: e.hash
    } : void 0
  };
}
function re(e, t, r = null, n, a) {
  return {
    pathname: typeof e == "string" ? e : e.pathname,
    search: "",
    hash: "",
    ...typeof t == "string" ? D(t) : t,
    state: r,
    // TODO: This could be cleaned up.  push/replace should probably just take
    // full Locations now and avoid the need to run through this flow at all
    // But that's a pretty big refactor to the current test suite so going to
    // keep as is for the time being and just let any incoming keys take precedence
    key: t && t.key || n || et(),
    mask: a
  };
}
function N({
  pathname: e = "/",
  search: t = "",
  hash: r = ""
}) {
  return t && t !== "?" && (e += t.charAt(0) === "?" ? t : "?" + t), r && r !== "#" && (e += r.charAt(0) === "#" ? r : "#" + r), e;
}
function D(e) {
  let t = {};
  if (e) {
    let r = e.indexOf("#");
    r >= 0 && (t.hash = e.substring(r), e = e.substring(0, r));
    let n = e.indexOf("?");
    n >= 0 && (t.search = e.substring(n), e = e.substring(0, n)), e && (t.pathname = e);
  }
  return t;
}
function tt(e, t, r, n = {}) {
  let { window: a = document.defaultView, v5Compat: o = !1 } = n, l = a.history, u = "POP", s = null, c = h();
  c == null && (c = 0, l.replaceState({ ...l.state, idx: c }, ""));
  function h() {
    return (l.state || { idx: null }).idx;
  }
  function f() {
    u = "POP";
    let d = h(), v = d == null ? null : d - c;
    c = d, s && s({ action: u, location: p.location, delta: v });
  }
  function m(d, v) {
    u = "PUSH";
    let R = ge(d) ? d : re(p.location, d, v);
    r && r(R, d), c = h() + 1;
    let E = ye(R, c), C = p.createHref(R.mask || R);
    try {
      l.pushState(E, "", C);
    } catch (x) {
      if (x instanceof DOMException && x.name === "DataCloneError")
        throw x;
      a.location.assign(C);
    }
    o && s && s({ action: u, location: p.location, delta: 1 });
  }
  function g(d, v) {
    u = "REPLACE";
    let R = ge(d) ? d : re(p.location, d, v);
    r && r(R, d), c = h();
    let E = ye(R, c), C = p.createHref(R.mask || R);
    l.replaceState(E, "", C), o && s && s({ action: u, location: p.location, delta: 0 });
  }
  function y(d) {
    return rt(a, d);
  }
  let p = {
    get action() {
      return u;
    },
    get location() {
      return e(a, l);
    },
    listen(d) {
      if (s)
        throw new Error("A history only accepts one active listener");
      return a.addEventListener(pe, f), s = d, () => {
        a.removeEventListener(pe, f), s = null;
      };
    },
    createHref(d) {
      return t(a, d);
    },
    createURL: y,
    encodeLocation(d) {
      let v = y(d);
      return {
        pathname: v.pathname,
        search: v.search,
        hash: v.hash
      };
    },
    push: m,
    replace: g,
    go(d) {
      return l.go(d);
    }
  };
  return p;
}
function rt(e, t, r = !1) {
  let n = "http://localhost";
  e && (n = e.location.origin !== "null" ? e.location.origin : e.location.href), w(n, "No window.location.(origin|href) available to create URL");
  let a = typeof t == "string" ? t : N(t);
  return a = a.replace(/ $/, "%20"), !r && Ce.test(a) && (a = n + a), new URL(a, n);
}
var ne = new URL("http://localhost");
function Se(e) {
  if (e.createURL)
    return e.createURL("/");
  try {
    return new URL(e.createHref("/"), ne);
  } catch {
    return ne;
  }
}
function Q(e, t) {
  return e.origin === t.origin && (e.origin !== "null" || e.protocol === t.protocol && e.host === t.host);
}
function be(e, t) {
  if (e.startsWith("//"))
    return !0;
  let r = t.protocol.toLowerCase();
  return e.toLowerCase().startsWith(r) ? t.host === "" || e.slice(r.length).startsWith("//") : !1;
}
function Pe(e) {
  let t = e.replace(/[\t\n\r]/g, ""), r = 0;
  for (; t.charCodeAt(r) <= 32; ) r++;
  if (t = t.slice(r), !K.test(t)) return;
  let n;
  try {
    n = new URL(e, ne);
  } catch {
    return;
  }
  if (!be(e, n))
    throw new Error("External navigation is not allowed");
}
function Le(e, t, r, n) {
  let a = null;
  try {
    a = e == null ? null : new URL(e, r);
  } catch {
  }
  let o = new URL(t, r), l = a != null && !Q(a, r), u = !Q(o, r);
  if (n === "reject") {
    if (l || u)
      throw new Error("External navigation is not allowed");
  } else if (u && (a == null || !be(e, a) || !Q(a, o)))
    throw new Error("External navigation is not allowed");
}
function ke(e, t, r = "/") {
  return nt(e, t, r, !1);
}
function nt(e, t, r, n, a) {
  let o = typeof t == "string" ? D(t) : t, l = k(o.pathname || "/", r);
  if (l == null)
    return null;
  let u = at(e), s = null, c = pt(l);
  for (let h = 0; s == null && h < u.length; ++h)
    s = mt(
      u[h],
      c,
      n
    );
  return s;
}
function at(e) {
  let t = $e(e);
  return ot(t), t;
}
function $e(e, t = [], r = [], n = "", a = !1) {
  let o = (l, u, s = a, c) => {
    let h = {
      relativePath: c === void 0 ? l.path || "" : c,
      caseSensitive: l.caseSensitive === !0,
      childrenIndex: u,
      route: l
    };
    if (h.relativePath.startsWith("/")) {
      if (!h.relativePath.startsWith(n) && s)
        return;
      w(
        h.relativePath.startsWith(n),
        `Absolute route path "${h.relativePath}" nested under path "${n}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`
      ), h.relativePath = h.relativePath.slice(n.length);
    }
    let f = b([n, h.relativePath]), m = r.concat(h);
    l.children && l.children.length > 0 && (w(
      // Our types know better, but runtime JS may not!
      // @ts-expect-error
      l.index !== !0,
      `Index routes must not have child routes. Please remove all child routes from route path "${f}".`
    ), $e(
      l.children,
      t,
      m,
      f,
      s
    )), !(l.path == null && !l.index) && t.push({
      path: f,
      score: ht(f, l.index),
      routesMeta: m.map((g, y) => {
        let [p, d] = Ie(
          g.relativePath,
          g.caseSensitive,
          y === m.length - 1
        );
        return {
          ...g,
          matcher: p,
          compiledParams: d
        };
      })
    });
  };
  return e.forEach((l, u) => {
    if (l.path === "" || !l.path?.includes("?"))
      o(l, u);
    else
      for (let s of Te(l.path))
        o(l, u, !0, s);
  }), t;
}
function Te(e) {
  let t = e.split("/");
  if (t.length === 0) return [];
  let [r, ...n] = t, a = r.endsWith("?"), o = r.replace(/\?$/, "");
  if (n.length === 0)
    return a ? [o, ""] : [o];
  let l = Te(n.join("/")), u = [];
  return u.push(
    ...l.map(
      (s) => s === "" ? o : [o, s].join("/")
    )
  ), a && u.push(...l), u.map(
    (s) => e.startsWith("/") && s === "" ? "/" : s
  );
}
function ot(e) {
  e.sort(
    (t, r) => t.score !== r.score ? r.score - t.score : dt(
      t.routesMeta.map((n) => n.childrenIndex),
      r.routesMeta.map((n) => n.childrenIndex)
    )
  );
}
var lt = /^:[\w-]+$/, it = 3, st = 2, ut = 1, ct = 10, ft = -2, ve = (e) => e === "*";
function ht(e, t) {
  let r = e.split("/"), n = r.length;
  return r.some(ve) && (n += ft), t && (n += st), r.filter((a) => !ve(a)).reduce(
    (a, o) => a + (lt.test(o) ? it : o === "" ? ut : ct),
    n
  );
}
function dt(e, t) {
  return e.length === t.length && e.slice(0, -1).every((n, a) => n === t[a]) ? (
    // If two routes are siblings, we should try to match the earlier sibling
    // first. This allows people to have fine-grained control over the matching
    // behavior by simply putting routes with identical paths in the order they
    // want them tried.
    e[e.length - 1] - t[t.length - 1]
  ) : (
    // Otherwise, it doesn't really make sense to rank non-siblings by index,
    // so they sort equally.
    0
  );
}
function mt(e, t, r = !1) {
  let { routesMeta: n } = e, a = {}, o = "/", l = [];
  for (let u = 0; u < n.length; ++u) {
    let s = n[u], c = u === n.length - 1, h = o === "/" ? t : t.slice(o.length) || "/", f = {
      path: s.relativePath,
      caseSensitive: s.caseSensitive,
      end: c
    }, m = (
      // Use precomputed matcher if it exists
      s.matcher && s.compiledParams ? Oe(
        f,
        h,
        s.matcher,
        s.compiledParams
      ) : J(f, h)
    ), g = s.route;
    if (!m && c && r && !n[n.length - 1].route.index && (m = J(
      {
        path: s.relativePath,
        caseSensitive: s.caseSensitive,
        end: !1
      },
      h
    )), !m)
      return null;
    Object.assign(a, m.params), l.push({
      // TODO: Can this as be avoided?
      params: a,
      pathname: b([o, m.pathname]),
      pathnameBase: vt(
        b([o, m.pathnameBase])
      ),
      route: g
    }), m.pathnameBase !== "/" && (o = b([o, m.pathnameBase]));
  }
  return l;
}
var Re = 12;
function J(e, t) {
  typeof e == "string" && (e = { path: e, caseSensitive: !1, end: !0 });
  let { path: r } = e, n = 0;
  for (let l = r.indexOf("?"); l !== -1; l = r.indexOf("?", l + 1))
    if (++n > Re)
      throw new Error(
        `Path pattern ${JSON.stringify(r)} exceeds the limit of ${Re} optional segments.`
      );
  let [a, o] = Ie(
    r,
    e.caseSensitive,
    e.end
  );
  return Oe(e, t, a, o);
}
function Oe(e, t, r, n) {
  let a = t.match(r);
  if (!a) return null;
  let o = a[0], l = A(o, 1), u = a.slice(1);
  return {
    params: n.reduce(
      (c, { paramName: h, isOptional: f }, m) => {
        if (h === "*") {
          let y = u[m] || "";
          l = A(
            o.slice(0, o.length - y.length),
            1
          );
        }
        const g = u[m];
        return f && !g ? c[h] = void 0 : c[h] = (g || "").replace(/%2F/g, "/"), c;
      },
      {}
    ),
    pathname: o,
    pathnameBase: l,
    pattern: e
  };
}
function Ie(e, t = !1, r = !0) {
  P(
    e === "*" || !e.endsWith("*") || e.endsWith("/*"),
    `Route path "${e}" will be treated as if it were "${e.replace(/\*$/, "/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/, "/*")}".`
  );
  let n = [], a = "^" + e.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(
    /\/:([\w-]+)(\?)?/g,
    (l, u, s, c, h) => {
      if (n.push({ paramName: u, isOptional: s != null }), s) {
        let f = h.charAt(c + l.length);
        return f && f !== "/" ? "/([^\\/]*)" : "(?:/([^\\/]*))?";
      }
      return "/([^\\/]+)";
    }
  ).replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
  return e.endsWith("*") ? (n.push({ paramName: "*" }), a += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : r ? a += "\\/*$" : e !== "" && e !== "/" && (a += "(?:(?=\\/|$))"), [new RegExp(a, t ? void 0 : "i"), n];
}
function pt(e) {
  try {
    return e.split("/").map((t) => decodeURIComponent(t).replace(/\//g, "%2F")).join("/");
  } catch (t) {
    return P(
      !1,
      `The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`
    ), e;
  }
}
function k(e, t) {
  if (t === "/") return e;
  if (!e.toLowerCase().startsWith(t.toLowerCase()))
    return null;
  let r = t.endsWith("/") ? t.length - 1 : t.length, n = e.charAt(r);
  return n && n !== "/" ? null : e.slice(r) || "/";
}
function gt(e, t = "/") {
  let {
    pathname: r,
    search: n = "",
    hash: a = ""
  } = typeof e == "string" ? D(e) : e, o;
  return r ? (r = Fe(r), r.startsWith("/") || r.startsWith("\\") ? o = Ee(r.substring(1), "/") : o = Ee(r, t)) : o = t, {
    pathname: o,
    search: Rt(n),
    hash: Et(a)
  };
}
function Ee(e, t) {
  let r = A(t).split("/");
  return e.split("/").forEach((a) => {
    a === ".." ? r.length > 1 && r.pop() : a !== "." && r.push(a);
  }), r.length > 1 ? r.join("/") : "/";
}
function Z(e, t, r, n) {
  return `Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(
    n
  )}].  Please separate it out to the \`to.${r}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`;
}
function yt(e) {
  return e.filter(
    (t, r) => r === 0 || t.route.path && t.route.path.length > 0
  );
}
function De(e) {
  let t = yt(e);
  return t.map(
    (r, n) => n === t.length - 1 ? r.pathname : r.pathnameBase
  );
}
function oe(e, t, r, n = !1) {
  let a;
  typeof e == "string" ? a = D(e) : (a = { ...e }, w(
    !a.pathname || !a.pathname.includes("?"),
    Z("?", "pathname", "search", a)
  ), w(
    !a.pathname || !a.pathname.includes("#"),
    Z("#", "pathname", "hash", a)
  ), w(
    !a.search || !a.search.includes("#"),
    Z("#", "search", "hash", a)
  ));
  let o = e === "" || a.pathname === "", l = o ? "/" : a.pathname, u;
  if (l == null)
    u = r;
  else {
    let f = t.length - 1;
    if (!n && l.startsWith("..")) {
      let m = l.split("/");
      for (; m[0] === ".."; )
        m.shift(), f -= 1;
      a.pathname = m.join("/");
    }
    u = f >= 0 ? t[f] : "/";
  }
  let s = gt(a, u), c = l && l !== "/" && l.endsWith("/"), h = (o || l === ".") && r.endsWith("/");
  return !s.pathname.endsWith("/") && (c || h) && (s.pathname += "/"), s;
}
var Fe = (e) => e.replace(/[\\/]{2,}/g, "/"), b = (e) => Fe(e.join("/"));
function A(e, t = 0) {
  let r = e.length;
  for (; r > t && e.charCodeAt(r - 1) === 47; )
    r--;
  return r === e.length ? e : e.slice(0, r);
}
var vt = (e) => A(e).replace(/^\/*/, "/"), Rt = (e) => !e || e === "?" ? "" : e.startsWith("?") ? e : "?" + e, Et = (e) => !e || e === "#" ? "" : e.startsWith("#") ? e : "#" + e, wt = class {
  constructor(e, t, r, n = !1) {
    this.status = e, this.statusText = t || "", this.internal = n, r instanceof Error ? (this.data = r.toString(), this.error = r) : this.data = r;
  }
};
function xt(e) {
  return e != null && typeof e.status == "number" && typeof e.statusText == "string" && typeof e.internal == "boolean" && "data" in e;
}
function Ct(e) {
  let t = e.map((r) => r.route.path).filter(Boolean);
  return b(t) || "/";
}
var Ne = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
function Ae(e, t) {
  let r = e;
  if (typeof r != "string" || !K.test(r))
    return {
      absoluteURL: void 0,
      isExternal: !1,
      to: r
    };
  let n = r, a = !1;
  if (Ne)
    try {
      let o = new URL(window.location.href), l = Ce.test(r) ? new URL(Qe(r, o.protocol)) : new URL(r), u = k(l.pathname, t);
      l.origin === o.origin && u != null ? r = u + l.search + l.hash : a = !0;
    } catch {
      P(
        !1,
        `<Link to="${r}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`
      );
    }
  return {
    absoluteURL: n,
    isExternal: a,
    to: r
  };
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
var Ue = [
  "POST",
  "PUT",
  "PATCH",
  "DELETE"
];
new Set(
  Ue
);
var St = [
  "GET",
  ...Ue
];
new Set(St);
var bt = [
  "about:",
  "blob:",
  "chrome:",
  "chrome-untrusted:",
  "content:",
  "data:",
  "devtools:",
  "file:",
  "filesystem:",
  // eslint-disable-next-line no-script-url
  "javascript:"
];
function Pt(e) {
  try {
    return bt.includes(new URL(e).protocol);
  } catch {
    return !1;
  }
}
var U = i.createContext(null);
U.displayName = "DataRouter";
var q = i.createContext(null);
q.displayName = "DataRouterState";
var Me = i.createContext(!1);
function Lt() {
  return i.useContext(Me);
}
var _e = i.createContext({
  isTransitioning: !1
});
_e.displayName = "ViewTransition";
var kt = i.createContext(
  /* @__PURE__ */ new Map()
);
kt.displayName = "Fetchers";
var $t = i.createContext(null);
$t.displayName = "Await";
var S = i.createContext(
  null
);
S.displayName = "Navigation";
var H = i.createContext(
  null
);
H.displayName = "Location";
var L = i.createContext({
  outlet: null,
  matches: [],
  isDataRoute: !1
});
L.displayName = "Route";
var le = i.createContext(null);
le.displayName = "RouteError";
var He = "REACT_ROUTER_ERROR", Tt = "REDIRECT", Ot = "ROUTE_ERROR_RESPONSE";
function It(e) {
  if (e.startsWith(`${He}:${Tt}:{`))
    try {
      let t = JSON.parse(e.slice(28));
      if (typeof t == "object" && t && typeof t.status == "number" && typeof t.statusText == "string" && typeof t.location == "string" && typeof t.reloadDocument == "boolean" && typeof t.replace == "boolean")
        return t;
    } catch {
    }
}
function Dt(e) {
  if (e.startsWith(
    `${He}:${Ot}:{`
  ))
    try {
      let t = JSON.parse(e.slice(40));
      if (typeof t == "object" && t && typeof t.status == "number" && typeof t.statusText == "string")
        return new wt(
          t.status,
          t.statusText,
          t.data
        );
    } catch {
    }
}
function Ft(e, { relative: t } = {}) {
  w(
    W(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useHref() may be used only in the context of a <Router> component."
  );
  let { basename: r, navigator: n } = i.useContext(S), { hash: a, pathname: o, search: l } = B(e, { relative: t }), u = o;
  return r !== "/" && (u = o === "/" ? r : b([r, o])), n.createHref({ pathname: u, search: l, hash: a });
}
function W() {
  return i.useContext(H) != null;
}
function $() {
  return w(
    W(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useLocation() may be used only in the context of a <Router> component."
  ), i.useContext(H).location;
}
var We = "You should call navigate() in a React.useEffect(), not when your component is first rendered.";
function Be(e) {
  i.useContext(S).static || i.useLayoutEffect(e);
}
function Nt() {
  let { isDataRoute: e } = i.useContext(L);
  return e ? Gt() : At();
}
function At() {
  w(
    W(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useNavigate() may be used only in the context of a <Router> component."
  );
  let e = i.useContext(U), { basename: t, navigator: r } = i.useContext(S), { matches: n } = i.useContext(L), { pathname: a } = $(), o = JSON.stringify(De(n)), l = i.useRef(!1);
  return Be(() => {
    l.current = !0;
  }), i.useCallback(
    (s, c = {}) => {
      if (P(l.current, We), !l.current) return;
      if (typeof s == "number") {
        r.go(s);
        return;
      }
      let h = oe(
        s,
        JSON.parse(o),
        a,
        c.relative === "path"
      );
      e == null && t !== "/" && (h.pathname = h.pathname === "/" ? t : b([t, h.pathname])), Le(
        typeof s == "string" ? s : N(s),
        r.createHref(h),
        Se(r),
        "reject"
      ), (c.replace ? r.replace : r.push)(
        h,
        c.state,
        c
      );
    },
    [
      t,
      r,
      o,
      a,
      e
    ]
  );
}
var je = i.createContext(null);
function Ir() {
  return i.useContext(je);
}
function Ut(e) {
  let t = i.useContext(L).outlet;
  return i.useMemo(
    () => t && /* @__PURE__ */ i.createElement(je.Provider, { value: e }, t),
    [t, e]
  );
}
function Dr() {
  let { matches: e } = i.useContext(L);
  return e[e.length - 1]?.params ?? {};
}
function B(e, { relative: t } = {}) {
  let { matches: r } = i.useContext(L), { pathname: n } = $(), a = JSON.stringify(De(r));
  return i.useMemo(
    () => oe(
      e,
      JSON.parse(a),
      n,
      t === "path"
    ),
    [e, a, n, t]
  );
}
function Mt(e, t) {
  return Ve(e, t);
}
function Ve(e, t, r) {
  w(
    W(),
    // TODO: This error is probably because they somehow have 2 versions of the
    // router loaded. We can help them understand how to avoid that.
    "useRoutes() may be used only in the context of a <Router> component."
  );
  let { navigator: n } = i.useContext(S), { matches: a } = i.useContext(L), o = a[a.length - 1], l = o ? o.params : {}, u = o ? o.pathname : "/", s = o ? o.pathnameBase : "/", c = o && o.route;
  {
    let d = c && c.path || "";
    Je(
      u,
      !c || d.endsWith("*") || d.endsWith("*?"),
      `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${u}" (under <Route path="${d}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${d}"> to <Route path="${d === "/" ? "*" : `${d}/*`}">.`
    );
  }
  let h = $(), f;
  if (t) {
    let d = typeof t == "string" ? D(t) : t;
    w(
      s === "/" || d.pathname?.startsWith(s),
      `When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${s}" but pathname "${d.pathname}" was given in the \`location\` prop.`
    ), f = d;
  } else
    f = h;
  let m = f.pathname || "/", g = m;
  if (s !== "/") {
    let d = s.replace(/^\//, "").split("/");
    g = "/" + m.replace(/^\//, "").split("/").slice(d.length).join("/");
  }
  let y = r && r.state.matches.length ? (
    // If we're in a data router, use the matches we've already identified but ensure
    // we have the latest route instances from the manifest in case elements have changed
    r.state.matches.map(
      (d) => Object.assign(d, {
        route: r.manifest[d.route.id] || d.route
      })
    )
  ) : ke(e, { pathname: g });
  P(
    c || y != null,
    `No routes matched location "${f.pathname}${f.search}${f.hash}" `
  ), P(
    y == null || y[y.length - 1].route.element !== void 0 || y[y.length - 1].route.Component !== void 0 || y[y.length - 1].route.lazy !== void 0,
    `Matched leaf route at location "${f.pathname}${f.search}${f.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`
  );
  let p = jt(
    y && y.map(
      (d) => Object.assign({}, d, {
        params: Object.assign({}, l, d.params),
        pathname: b([
          s,
          // Re-encode pathnames that were decoded inside matchRoutes.
          // Pre-encode `%`, `?` and `#` ahead of `encodeLocation` because it uses
          // `new URL()` internally and we need to prevent it from treating
          // them as separators
          n.encodeLocation ? n.encodeLocation(
            d.pathname.replace(/%/g, "%25").replace(/\?/g, "%3F").replace(/#/g, "%23")
          ).pathname : d.pathname
        ]),
        pathnameBase: d.pathnameBase === "/" ? s : b([
          s,
          // Re-encode pathnames that were decoded inside matchRoutes
          // Pre-encode `%`, `?` and `#` ahead of `encodeLocation` because it uses
          // `new URL()` internally and we need to prevent it from treating
          // them as separators
          n.encodeLocation ? n.encodeLocation(
            d.pathnameBase.replace(/%/g, "%25").replace(/\?/g, "%3F").replace(/#/g, "%23")
          ).pathname : d.pathnameBase
        ])
      })
    ),
    a,
    r
  );
  return t && p ? /* @__PURE__ */ i.createElement(
    H.Provider,
    {
      value: {
        location: {
          pathname: "/",
          search: "",
          hash: "",
          state: null,
          key: "default",
          mask: void 0,
          ...f
        },
        navigationType: "POP"
        /* Pop */
      }
    },
    p
  ) : p;
}
function _t() {
  let e = qt(), t = xt(e) ? `${e.status} ${e.statusText}` : e instanceof Error ? e.message : JSON.stringify(e), r = e instanceof Error ? e.stack : null, n = "rgba(200,200,200, 0.5)", a = { padding: "0.5rem", backgroundColor: n }, o = { padding: "2px 4px", backgroundColor: n }, l = null;
  return console.error(
    "Error handled by React Router default ErrorBoundary:",
    e
  ), l = /* @__PURE__ */ i.createElement(i.Fragment, null, /* @__PURE__ */ i.createElement("p", null, "💿 Hey developer 👋"), /* @__PURE__ */ i.createElement("p", null, "You can provide a way better UX than this when your app throws errors by providing your own ", /* @__PURE__ */ i.createElement("code", { style: o }, "ErrorBoundary"), " or", " ", /* @__PURE__ */ i.createElement("code", { style: o }, "errorElement"), " prop on your route.")), /* @__PURE__ */ i.createElement(i.Fragment, null, /* @__PURE__ */ i.createElement("h2", null, "Unexpected Application Error!"), /* @__PURE__ */ i.createElement("h3", { style: { fontStyle: "italic" } }, t), r ? /* @__PURE__ */ i.createElement("pre", { style: a }, r) : null, l);
}
var Ht = /* @__PURE__ */ i.createElement(_t, null), ze = class extends i.Component {
  constructor(e) {
    super(e), this.state = {
      location: e.location,
      revalidation: e.revalidation,
      error: e.error
    };
  }
  static getDerivedStateFromError(e) {
    return { error: e };
  }
  static getDerivedStateFromProps(e, t) {
    return t.location !== e.location || t.revalidation !== "idle" && e.revalidation === "idle" ? {
      error: e.error,
      location: e.location,
      revalidation: e.revalidation
    } : {
      error: e.error !== void 0 ? e.error : t.error,
      location: t.location,
      revalidation: e.revalidation || t.revalidation
    };
  }
  componentDidCatch(e, t) {
    this.props.onError ? this.props.onError(e, t) : console.error(
      "React Router caught the following error during render",
      e
    );
  }
  render() {
    let e = this.state.error;
    if (this.context && typeof e == "object" && e && "digest" in e && typeof e.digest == "string") {
      const r = Dt(e.digest);
      r && (e = r);
    }
    let t = e !== void 0 ? /* @__PURE__ */ i.createElement(L.Provider, { value: this.props.routeContext }, /* @__PURE__ */ i.createElement(
      le.Provider,
      {
        value: e,
        children: this.props.component
      }
    )) : this.props.children;
    return this.context ? /* @__PURE__ */ i.createElement(Wt, { error: e }, t) : t;
  }
};
ze.contextType = Me;
var ee = /* @__PURE__ */ new WeakMap();
function Wt({
  children: e,
  error: t
}) {
  let { basename: r, navigator: n } = i.useContext(S);
  if (typeof t == "object" && t && "digest" in t && typeof t.digest == "string") {
    let a = It(t.digest);
    if (a) {
      let o = ee.get(t);
      if (o) throw o;
      let l = Ae(a.location, r), u = l.absoluteURL || l.to;
      if (Le(
        a.location,
        u,
        Se(n),
        "allow-explicit"
      ), Pt(u))
        throw new Error("Invalid redirect location");
      if (Ne && !ee.get(t))
        if (l.isExternal || a.reloadDocument)
          window.location.href = u;
        else {
          const s = Promise.resolve().then(
            () => window.__reactRouterDataRouter.navigate(l.to, {
              replace: a.replace
            })
          );
          throw ee.set(t, s), s;
        }
      return /* @__PURE__ */ i.createElement("meta", { httpEquiv: "refresh", content: `0;url=${u}` });
    }
  }
  return e;
}
function Bt({ routeContext: e, match: t, children: r }) {
  let n = i.useContext(U);
  return n && n.static && n.staticContext && (t.route.errorElement || t.route.ErrorBoundary) && (n.staticContext._deepestRenderedBoundaryId = t.route.id), /* @__PURE__ */ i.createElement(L.Provider, { value: e }, r);
}
function jt(e, t = [], r) {
  let n = r?.state;
  if (e == null) {
    if (!n)
      return null;
    if (n.errors)
      e = n.matches;
    else if (t.length === 0 && !n.initialized && n.matches.length > 0)
      e = n.matches;
    else
      return null;
  }
  let a = e, o = n?.errors;
  if (o != null) {
    let h = a.findIndex(
      (f) => f.route.id && o?.[f.route.id] !== void 0
    );
    w(
      h >= 0,
      `Could not find a matching route for errors on route IDs: ${Object.keys(
        o
      ).join(",")}`
    ), a = a.slice(
      0,
      Math.min(a.length, h + 1)
    );
  }
  let l = !1, u = -1;
  if (r && n) {
    l = n.renderFallback;
    for (let h = 0; h < a.length; h++) {
      let f = a[h];
      if ((f.route.HydrateFallback || f.route.hydrateFallbackElement) && (u = h), f.route.id) {
        let { loaderData: m, errors: g } = n, y = f.route.loader && !m.hasOwnProperty(f.route.id) && (!g || g[f.route.id] === void 0);
        if (f.route.lazy || y) {
          r.isStatic && (l = !0), u >= 0 ? a = a.slice(0, u + 1) : a = [a[0]];
          break;
        }
      }
    }
  }
  let s = r?.onError, c = n && s ? (h, f) => {
    s(h, {
      location: n.location,
      params: n.matches?.[0]?.params ?? {},
      pattern: Ct(n.matches),
      errorInfo: f
    });
  } : void 0;
  return a.reduceRight(
    (h, f, m) => {
      let g, y = !1, p = null, d = null;
      n && (g = o && f.route.id ? o[f.route.id] : void 0, p = f.route.errorElement || Ht, l && (u < 0 && m === 0 ? (Je(
        "route-fallback",
        !1,
        "No `HydrateFallback` element provided to render during initial hydration"
      ), y = !0, d = null) : u === m && (y = !0, d = f.route.hydrateFallbackElement || null)));
      let v = t.concat(a.slice(0, m + 1)), R = () => {
        let E;
        return g ? E = p : y ? E = d : f.route.Component ? E = /* @__PURE__ */ i.createElement(f.route.Component, null) : f.route.element ? E = f.route.element : E = h, /* @__PURE__ */ i.createElement(
          Bt,
          {
            match: f,
            routeContext: {
              outlet: h,
              matches: v,
              isDataRoute: n != null
            },
            children: E
          }
        );
      };
      return n && (f.route.ErrorBoundary || f.route.errorElement || m === 0) ? /* @__PURE__ */ i.createElement(
        ze,
        {
          location: n.location,
          revalidation: n.revalidation,
          component: p,
          error: g,
          children: R(),
          routeContext: { outlet: null, matches: v, isDataRoute: !0 },
          onError: c
        }
      ) : R();
    },
    null
  );
}
function ie(e) {
  return `${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function Vt(e) {
  let t = i.useContext(U);
  return w(t, ie(e)), t;
}
function zt(e) {
  let t = i.useContext(q);
  return w(t, ie(e)), t;
}
function Jt(e) {
  let t = i.useContext(L);
  return w(t, ie(e)), t;
}
function se(e) {
  let t = Jt(e), r = t.matches[t.matches.length - 1];
  return w(
    r.route.id,
    `${e} can only be used on routes that contain a unique "id"`
  ), r.route.id;
}
function Kt() {
  return se(
    "useRouteId"
    /* UseRouteId */
  );
}
function qt() {
  let e = i.useContext(le), t = zt(
    "useRouteError"
    /* UseRouteError */
  ), r = se(
    "useRouteError"
    /* UseRouteError */
  );
  return e !== void 0 ? e : t.errors?.[r];
}
function Gt() {
  let { router: e } = Vt(
    "useNavigate"
    /* UseNavigateStable */
  ), t = se(
    "useNavigate"
    /* UseNavigateStable */
  ), r = i.useRef(!1);
  return Be(() => {
    r.current = !0;
  }), i.useCallback(
    async (a, o = {}) => {
      P(r.current, We), r.current && (typeof a == "number" ? await e.navigate(a) : await e.navigate(a, { fromRouteId: t, ...o }));
    },
    [e, t]
  );
}
var we = {};
function Je(e, t, r) {
  !t && !we[e] && (we[e] = !0, P(!1, r));
}
i.memo(Yt);
function Yt({
  routes: e,
  manifest: t,
  future: r,
  state: n,
  isStatic: a,
  onError: o
}) {
  return Ve(e, void 0, {
    manifest: t,
    state: n,
    isStatic: a,
    onError: o
  });
}
function Fr(e) {
  return Ut(e.context);
}
function Xt(e) {
  w(
    !1,
    "A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>."
  );
}
function Qt({
  basename: e = "/",
  children: t = null,
  location: r,
  navigationType: n = "POP",
  navigator: a,
  static: o = !1,
  useTransitions: l
}) {
  w(
    !W(),
    "You cannot render a <Router> inside another <Router>. You should never have more than one in your app."
  );
  let u = e.replace(/^\/*/, "/"), s = i.useMemo(
    () => ({
      basename: u,
      navigator: a,
      static: o,
      useTransitions: l,
      future: {}
    }),
    [u, a, o, l]
  );
  typeof r == "string" && (r = D(r));
  let {
    pathname: c = "/",
    search: h = "",
    hash: f = "",
    state: m = null,
    key: g = "default",
    mask: y
  } = r, p = i.useMemo(() => {
    let d = k(c, u);
    return d == null ? null : {
      location: {
        pathname: d,
        search: h,
        hash: f,
        state: m,
        key: g,
        mask: y
      },
      navigationType: n
    };
  }, [u, c, h, f, m, g, n, y]);
  return P(
    p != null,
    `<Router basename="${u}"> is not able to match the URL "${c}${h}${f}" because it does not start with the basename, so the <Router> won't render anything.`
  ), p == null ? null : /* @__PURE__ */ i.createElement(S.Provider, { value: s }, /* @__PURE__ */ i.createElement(H.Provider, { children: t, value: p }));
}
function Nr({
  children: e,
  location: t
}) {
  return Mt(ae(e), t);
}
function ae(e, t = []) {
  let r = [];
  return i.Children.forEach(e, (n, a) => {
    if (!i.isValidElement(n))
      return;
    let o = [...t, a];
    if (n.type === i.Fragment) {
      r.push.apply(
        r,
        ae(n.props.children, o)
      );
      return;
    }
    w(
      n.type === Xt,
      `[${typeof n.type == "string" ? n.type : n.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`
    ), w(
      !n.props.index || !n.props.children,
      "An index route cannot have child routes."
    );
    let l = {
      id: n.props.id || o.join("-"),
      caseSensitive: n.props.caseSensitive,
      element: n.props.element,
      Component: n.props.Component,
      index: n.props.index,
      path: n.props.path,
      middleware: n.props.middleware,
      loader: n.props.loader,
      action: n.props.action,
      hydrateFallbackElement: n.props.hydrateFallbackElement,
      HydrateFallback: n.props.HydrateFallback,
      errorElement: n.props.errorElement,
      ErrorBoundary: n.props.ErrorBoundary,
      hasErrorBoundary: n.props.hasErrorBoundary === !0 || n.props.ErrorBoundary != null || n.props.errorElement != null,
      shouldRevalidate: n.props.shouldRevalidate,
      handle: n.props.handle,
      lazy: n.props.lazy
    };
    n.props.children && (l.children = ae(
      n.props.children,
      o
    )), r.push(l);
  }), r;
}
var V = "get", z = "application/x-www-form-urlencoded";
function G(e) {
  return typeof HTMLElement < "u" && e instanceof HTMLElement;
}
function Zt(e) {
  return G(e) && e.tagName.toLowerCase() === "button";
}
function er(e) {
  return G(e) && e.tagName.toLowerCase() === "form";
}
function tr(e) {
  return G(e) && e.tagName.toLowerCase() === "input";
}
function rr(e) {
  return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey);
}
function nr(e, t) {
  return e.button === 0 && // Ignore everything but left clicks
  (!t || t === "_self") && // Let browser handle "target=_blank" etc.
  !rr(e);
}
var j = null;
function ar() {
  if (j === null)
    try {
      new FormData(
        document.createElement("form"),
        // @ts-expect-error if FormData supports the submitter parameter, this will throw
        0
      ), j = !1;
    } catch {
      j = !0;
    }
  return j;
}
var or = /* @__PURE__ */ new Set([
  "application/x-www-form-urlencoded",
  "multipart/form-data",
  "text/plain"
]);
function te(e) {
  return e != null && !or.has(e) ? (P(
    !1,
    `"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${z}"`
  ), null) : e;
}
function lr(e, t) {
  let r, n, a, o, l;
  if (er(e)) {
    let u = e.getAttribute("action");
    n = u ? k(u, t) : null, r = e.getAttribute("method") || V, a = te(e.getAttribute("enctype")) || z, o = new FormData(e);
  } else if (Zt(e) || tr(e) && (e.type === "submit" || e.type === "image")) {
    let u = e.form;
    if (u == null)
      throw new Error(
        'Cannot submit a <button> or <input type="submit"> without a <form>'
      );
    let s = e.getAttribute("formaction") || u.getAttribute("action");
    if (n = s ? k(s, t) : null, r = e.getAttribute("formmethod") || u.getAttribute("method") || V, a = te(e.getAttribute("formenctype")) || te(u.getAttribute("enctype")) || z, o = new FormData(u, e), !ar()) {
      let { name: c, type: h, value: f } = e;
      if (h === "image") {
        let m = c ? `${c}.` : "";
        o.append(`${m}x`, "0"), o.append(`${m}y`, "0");
      } else c && o.append(c, f);
    }
  } else {
    if (G(e))
      throw new Error(
        'Cannot submit element that is not <form>, <button>, or <input type="submit|image">'
      );
    r = V, n = null, a = z, l = e;
  }
  return o && a === "text/plain" && (l = o, o = void 0), { action: n, method: r.toLowerCase(), encType: a, formData: o, body: l };
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");
function ue(e, t) {
  if (e === !1 || e === null || typeof e > "u")
    throw new Error(t);
}
function Ke(e, t, r, n) {
  let a = typeof e == "string" ? new URL(
    e,
    // This can be called during the SSR flow via PrefetchPageLinksImpl so
    // don't assume window is available
    typeof window > "u" ? "server://singlefetch/" : window.location.origin
  ) : e;
  return r ? a.pathname.endsWith("/") ? a.pathname = `${a.pathname}_.${n}` : a.pathname = `${a.pathname}.${n}` : a.pathname === "/" ? a.pathname = `_root.${n}` : t && k(a.pathname, t) === "/" ? a.pathname = `${A(t)}/_root.${n}` : a.pathname = `${A(a.pathname)}.${n}`, a;
}
async function ir(e, t) {
  if (e.id in t)
    return t[e.id];
  try {
    let r = await import(
      /* @vite-ignore */
      /* webpackIgnore: true */
      e.module
    );
    return t[e.id] = r, r;
  } catch (r) {
    return console.error(
      `Error loading route module \`${e.module}\`, reloading page...`
    ), console.error(r), window.__reactRouterContext && window.__reactRouterContext.isSpaMode, window.location.reload(), new Promise(() => {
    });
  }
}
function sr(e) {
  return e == null ? !1 : e.href == null ? e.rel === "preload" && typeof e.imageSrcSet == "string" && typeof e.imageSizes == "string" : typeof e.rel == "string" && typeof e.href == "string";
}
async function ur(e, t, r) {
  let n = await Promise.all(
    e.map(async (a) => {
      let o = t.routes[a.route.id];
      if (o) {
        let l = await ir(o, r);
        return l.links ? l.links() : [];
      }
      return [];
    })
  );
  return dr(
    n.flat(1).filter(sr).filter((a) => a.rel === "stylesheet" || a.rel === "preload").map(
      (a) => a.rel === "stylesheet" ? { ...a, rel: "prefetch", as: "style" } : { ...a, rel: "prefetch" }
    )
  );
}
function xe(e, t, r, n, a, o) {
  let l = (s, c) => r[c] ? s.route.id !== r[c].route.id : !0, u = (s, c) => (
    // param change, /users/123 -> /users/456
    r[c].pathname !== s.pathname || // splat param changed, which is not present in match.path
    // e.g. /files/images/avatar.jpg -> files/finances.xls
    r[c].route.path?.endsWith("*") && r[c].params["*"] !== s.params["*"]
  );
  return o === "assets" ? t.filter(
    (s, c) => l(s, c) || u(s, c)
  ) : o === "data" ? t.filter((s, c) => {
    let h = n.routes[s.route.id];
    if (!h || !h.hasLoader)
      return !1;
    if (l(s, c) || u(s, c))
      return !0;
    if (s.route.shouldRevalidate) {
      let f = s.route.shouldRevalidate({
        currentUrl: new URL(
          a.pathname + a.search + a.hash,
          window.origin
        ),
        currentParams: r[0]?.params || {},
        nextUrl: new URL(e, window.origin),
        nextParams: s.params,
        defaultShouldRevalidate: !0
      });
      if (typeof f == "boolean")
        return f;
    }
    return !0;
  }) : [];
}
function cr(e, t, { includeHydrateFallback: r } = {}) {
  return fr(
    e.map((n) => {
      let a = t.routes[n.route.id];
      if (!a) return [];
      let o = [a.module];
      return a.clientActionModule && (o = o.concat(a.clientActionModule)), a.clientLoaderModule && (o = o.concat(a.clientLoaderModule)), r && a.hydrateFallbackModule && (o = o.concat(a.hydrateFallbackModule)), a.imports && (o = o.concat(a.imports)), o;
    }).flat(1)
  );
}
function fr(e) {
  return [...new Set(e)];
}
function hr(e) {
  let t = {}, r = Object.keys(e).sort();
  for (let n of r)
    t[n] = e[n];
  return t;
}
function dr(e, t) {
  let r = /* @__PURE__ */ new Set();
  return new Set(t), e.reduce((n, a) => {
    let o = JSON.stringify(hr(a));
    return r.has(o) || (r.add(o), n.push({ key: o, link: a })), n;
  }, []);
}
function ce() {
  let e = i.useContext(U);
  return ue(
    e,
    "You must render this element inside a <DataRouterContext.Provider> element"
  ), e;
}
function mr() {
  let e = i.useContext(q);
  return ue(
    e,
    "You must render this element inside a <DataRouterStateContext.Provider> element"
  ), e;
}
var fe = i.createContext(void 0);
fe.displayName = "FrameworkContext";
function Y() {
  let e = i.useContext(fe);
  return ue(
    e,
    "You must render this element inside a <HydratedRouter> element"
  ), e;
}
function pr(e, t) {
  let r = i.useContext(fe), [n, a] = i.useState(!1), [o, l] = i.useState(!1), { onFocus: u, onBlur: s, onMouseEnter: c, onMouseLeave: h, onTouchStart: f } = t, m = i.useRef(null);
  i.useEffect(() => {
    if (e === "render" && l(!0), e === "viewport") {
      let p = (v) => {
        v.forEach((R) => {
          l(R.isIntersecting);
        });
      }, d = new IntersectionObserver(p, { threshold: 0.5 });
      return m.current && d.observe(m.current), () => {
        d.disconnect();
      };
    }
  }, [e]), i.useEffect(() => {
    if (n) {
      let p = setTimeout(() => {
        l(!0);
      }, 100);
      return () => {
        clearTimeout(p);
      };
    }
  }, [n]);
  let g = () => {
    a(!0);
  }, y = () => {
    a(!1), l(!1);
  };
  return r ? e !== "intent" ? [o, m, {}] : [
    o,
    m,
    {
      onFocus: _(u, g),
      onBlur: _(s, y),
      onMouseEnter: _(c, g),
      onMouseLeave: _(h, y),
      onTouchStart: _(f, g)
    }
  ] : [!1, m, {}];
}
function _(e, t) {
  return (r) => {
    e && e(r), r.defaultPrevented || t(r);
  };
}
function gr({ page: e, ...t }) {
  let r = Lt(), { nonce: n } = Y(), { router: a } = ce(), o = i.useMemo(
    () => ke(a.routes, e, a.basename),
    [a.routes, e, a.basename]
  );
  return o ? (t.nonce == null && n && (t = { ...t, nonce: n }), r ? /* @__PURE__ */ i.createElement(vr, { page: e, matches: o, ...t }) : /* @__PURE__ */ i.createElement(Rr, { page: e, matches: o, ...t })) : null;
}
function yr(e) {
  let { manifest: t, routeModules: r } = Y(), [n, a] = i.useState([]);
  return i.useEffect(() => {
    let o = !1;
    return ur(e, t, r).then(
      (l) => {
        o || a(l);
      }
    ), () => {
      o = !0;
    };
  }, [e, t, r]), n;
}
function vr({
  page: e,
  matches: t,
  ...r
}) {
  let n = $(), { future: a } = Y(), { basename: o } = ce(), l = i.useMemo(() => {
    if (e === n.pathname + n.search + n.hash)
      return [];
    let u = Ke(
      e,
      o,
      a.v8_trailingSlashAwareDataRequests,
      "rsc"
    ), s = !1, c = [];
    for (let h of t)
      typeof h.route.shouldRevalidate == "function" ? s = !0 : c.push(h.route.id);
    return s && c.length > 0 && u.searchParams.set("_routes", c.join(",")), [u.pathname + u.search];
  }, [
    o,
    a.v8_trailingSlashAwareDataRequests,
    e,
    n,
    t
  ]);
  return /* @__PURE__ */ i.createElement(i.Fragment, null, l.map((u) => /* @__PURE__ */ i.createElement("link", { key: u, rel: "prefetch", as: "fetch", href: u, ...r })));
}
function Rr({
  page: e,
  matches: t,
  ...r
}) {
  let n = $(), { future: a, manifest: o, routeModules: l } = Y(), { basename: u } = ce(), { loaderData: s, matches: c } = mr(), h = i.useMemo(
    () => xe(
      e,
      t,
      c,
      o,
      n,
      "data"
    ),
    [e, t, c, o, n]
  ), f = i.useMemo(
    () => xe(
      e,
      t,
      c,
      o,
      n,
      "assets"
    ),
    [e, t, c, o, n]
  ), m = i.useMemo(() => {
    if (e === n.pathname + n.search + n.hash)
      return [];
    let p = /* @__PURE__ */ new Set(), d = !1;
    if (t.forEach((R) => {
      let E = o.routes[R.route.id];
      !E || !E.hasLoader || (!h.some((C) => C.route.id === R.route.id) && R.route.id in s && l[R.route.id]?.shouldRevalidate || E.hasClientLoader ? d = !0 : p.add(R.route.id));
    }), p.size === 0)
      return [];
    let v = Ke(
      e,
      u,
      a.v8_trailingSlashAwareDataRequests,
      "data"
    );
    return d && p.size > 0 && v.searchParams.set(
      "_routes",
      t.filter((R) => p.has(R.route.id)).map((R) => R.route.id).join(",")
    ), [v.pathname + v.search];
  }, [
    u,
    a.v8_trailingSlashAwareDataRequests,
    s,
    n,
    o,
    h,
    t,
    e,
    l
  ]), g = i.useMemo(
    () => cr(f, o),
    [f, o]
  ), y = yr(f);
  return /* @__PURE__ */ i.createElement(i.Fragment, null, m.map((p) => /* @__PURE__ */ i.createElement("link", { key: p, rel: "prefetch", as: "fetch", href: p, ...r })), g.map((p) => /* @__PURE__ */ i.createElement("link", { key: p, rel: "modulepreload", href: p, ...r })), y.map(({ key: p, link: d }) => (
    // these don't spread `linkProps` because they are full link descriptors
    // already with their own props
    /* @__PURE__ */ i.createElement(
      "link",
      {
        key: p,
        nonce: r.nonce,
        ...d,
        crossOrigin: d.crossOrigin ?? r.crossOrigin
      }
    )
  )));
}
function Er(...e) {
  return (t) => {
    e.forEach((r) => {
      typeof r == "function" ? r(t) : r != null && (r.current = t);
    });
  };
}
var wr = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
try {
  wr && (window.__reactRouterVersion = // @ts-expect-error
  "7.18.7");
} catch {
}
function Ar({
  basename: e,
  children: t,
  useTransitions: r,
  window: n
}) {
  let a = i.useRef();
  a.current == null && (a.current = Ze({ window: n, v5Compat: !0 }));
  let o = a.current, [l, u] = i.useState({
    action: o.action,
    location: o.location
  }), s = i.useCallback(
    (c) => {
      r === !1 ? u(c) : i.startTransition(() => u(c));
    },
    [r]
  );
  return i.useLayoutEffect(() => o.listen(s), [o, s]), /* @__PURE__ */ i.createElement(
    Qt,
    {
      basename: e,
      children: t,
      location: l.location,
      navigationType: l.action,
      navigator: o,
      useTransitions: r
    }
  );
}
var qe = i.forwardRef(
  function({
    onClick: t,
    discover: r = "render",
    prefetch: n = "none",
    relative: a,
    reloadDocument: o,
    replace: l,
    mask: u,
    state: s,
    target: c,
    to: h,
    preventScrollReset: f,
    viewTransition: m,
    defaultShouldRevalidate: g,
    ...y
  }, p) {
    let { basename: d, navigator: v, useTransitions: R } = i.useContext(S), E = typeof h == "string" && K.test(h), C = Ae(h, d);
    h = C.to;
    let x = Ft(h, { relative: a }), T = $(), O = null;
    if (u) {
      let I = oe(
        u,
        [],
        T.mask ? T.mask.pathname : "/",
        !0
      );
      d !== "/" && (I.pathname = I.pathname === "/" ? d : b([d, I.pathname])), O = v.createHref(I);
    }
    let [F, M, X] = pr(
      n,
      y
    ), Ye = br(h, {
      replace: l,
      mask: u,
      state: s,
      target: c,
      preventScrollReset: f,
      relative: a,
      viewTransition: m,
      defaultShouldRevalidate: g,
      useTransitions: R
    });
    function Xe(I) {
      t && t(I), I.defaultPrevented || Ye(I);
    }
    let he = !(C.isExternal || o), de = (he ? O : void 0) || C.absoluteURL || x;
    Pe(de);
    let me = (
      // eslint-disable-next-line jsx-a11y/anchor-has-content
      /* @__PURE__ */ i.createElement(
        "a",
        {
          ...y,
          ...X,
          href: de,
          onClick: he ? Xe : t,
          ref: Er(p, M),
          target: c,
          "data-discover": !E && r === "render" ? "true" : void 0
        }
      )
    );
    return F && !E ? /* @__PURE__ */ i.createElement(i.Fragment, null, me, /* @__PURE__ */ i.createElement(gr, { page: x })) : me;
  }
);
qe.displayName = "Link";
var xr = i.forwardRef(
  function({
    "aria-current": t = "page",
    caseSensitive: r = !1,
    className: n = "",
    end: a = !1,
    style: o,
    to: l,
    viewTransition: u,
    children: s,
    ...c
  }, h) {
    let f = B(l, { relative: c.relative }), m = $(), g = i.useContext(q), { navigator: y, basename: p } = i.useContext(S), d = g != null && // Conditional usage is OK here because the usage of a data router is static
    // eslint-disable-next-line react-hooks/rules-of-hooks
    Tr(f) && u === !0, v = y.encodeLocation ? y.encodeLocation(f).pathname : f.pathname, R = m.pathname, E = g && g.navigation && g.navigation.location ? g.navigation.location.pathname : null;
    r || (R = R.toLowerCase(), E = E ? E.toLowerCase() : null, v = v.toLowerCase()), E && p && (E = k(E, p) || E);
    const C = v !== "/" && v.endsWith("/") ? v.length - 1 : v.length;
    let x = R === v || !a && R.startsWith(v) && R.charAt(C) === "/", T = E != null && (E === v || !a && E.startsWith(v) && E.charAt(v.length) === "/"), O = {
      isActive: x,
      isPending: T,
      isTransitioning: d
    }, F = x ? t : void 0, M;
    typeof n == "function" ? M = n(O) : M = [
      n,
      x ? "active" : null,
      T ? "pending" : null,
      d ? "transitioning" : null
    ].filter(Boolean).join(" ");
    let X = typeof o == "function" ? o(O) : o;
    return /* @__PURE__ */ i.createElement(
      qe,
      {
        ...c,
        "aria-current": F,
        className: M,
        ref: h,
        style: X,
        to: l,
        viewTransition: u
      },
      typeof s == "function" ? s(O) : s
    );
  }
);
xr.displayName = "NavLink";
var Cr = i.forwardRef(
  ({
    discover: e = "render",
    fetcherKey: t,
    navigate: r,
    reloadDocument: n,
    replace: a,
    state: o,
    method: l = V,
    action: u,
    onSubmit: s,
    relative: c,
    preventScrollReset: h,
    viewTransition: f,
    defaultShouldRevalidate: m,
    ...g
  }, y) => {
    let { useTransitions: p } = i.useContext(S), d = kr(), v = $r(u, { relative: c }), R = l.toLowerCase() === "get" ? "get" : "post", E = typeof u == "string" && K.test(u), C = (x) => {
      if (s && s(x), x.defaultPrevented) return;
      x.preventDefault();
      let T = x.nativeEvent.submitter, O = T?.getAttribute("formmethod") || l, F = () => d(T || x.currentTarget, {
        fetcherKey: t,
        method: O,
        navigate: r,
        replace: a,
        state: o,
        relative: c,
        preventScrollReset: h,
        viewTransition: f,
        defaultShouldRevalidate: m
      });
      p && r !== !1 ? i.startTransition(() => F()) : F();
    };
    return /* @__PURE__ */ i.createElement(
      "form",
      {
        ref: y,
        method: R,
        action: v,
        onSubmit: n ? s : C,
        ...g,
        "data-discover": !E && e === "render" ? "true" : void 0
      }
    );
  }
);
Cr.displayName = "Form";
function Sr(e) {
  return `${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`;
}
function Ge(e) {
  let t = i.useContext(U);
  return w(t, Sr(e)), t;
}
function br(e, {
  target: t,
  replace: r,
  mask: n,
  state: a,
  preventScrollReset: o,
  relative: l,
  viewTransition: u,
  defaultShouldRevalidate: s,
  useTransitions: c
} = {}) {
  let h = Nt(), f = $(), m = B(e, { relative: l });
  return i.useCallback(
    (g) => {
      if (nr(g, t)) {
        g.preventDefault();
        let y = r !== void 0 ? r : N(f) === N(m), p = () => h(e, {
          replace: y,
          mask: n,
          state: a,
          preventScrollReset: o,
          relative: l,
          viewTransition: u,
          defaultShouldRevalidate: s
        });
        c ? i.startTransition(() => p()) : p();
      }
    },
    [
      f,
      h,
      m,
      r,
      n,
      a,
      t,
      e,
      o,
      l,
      u,
      s,
      c
    ]
  );
}
var Pr = 0, Lr = () => `__${String(++Pr)}__`;
function kr() {
  let { router: e } = Ge(
    "useSubmit"
    /* UseSubmit */
  ), { basename: t } = i.useContext(S), r = Kt(), n = e.fetch, a = e.navigate;
  return i.useCallback(
    async (o, l = {}) => {
      let { action: u, method: s, encType: c, formData: h, body: f } = lr(
        o,
        t
      );
      if (l.navigate === !1) {
        let m = l.fetcherKey || Lr();
        await n(m, r, l.action || u, {
          defaultShouldRevalidate: l.defaultShouldRevalidate,
          preventScrollReset: l.preventScrollReset,
          formData: h,
          body: f,
          formMethod: l.method || s,
          formEncType: l.encType || c,
          flushSync: l.flushSync
        });
      } else
        await a(l.action || u, {
          defaultShouldRevalidate: l.defaultShouldRevalidate,
          preventScrollReset: l.preventScrollReset,
          formData: h,
          body: f,
          formMethod: l.method || s,
          formEncType: l.encType || c,
          replace: l.replace,
          state: l.state,
          fromRouteId: r,
          flushSync: l.flushSync,
          viewTransition: l.viewTransition
        });
    },
    [n, a, t, r]
  );
}
function $r(e, { relative: t } = {}) {
  let { basename: r } = i.useContext(S), n = i.useContext(L);
  w(n, "useFormAction must be used inside a RouteContext");
  let [a] = n.matches.slice(-1), o = { ...B(e || ".", { relative: t }) }, l = $();
  if (e == null) {
    o.search = l.search;
    let s = new URLSearchParams(o.search), c = s.getAll("index");
    if (c.some((f) => f === "")) {
      s.delete("index"), c.filter((m) => m).forEach((m) => s.append("index", m));
      let f = s.toString();
      o.search = f ? `?${f}` : "";
    }
  }
  (!e || e === ".") && a.route.index && (o.search = o.search ? o.search.replace(/^\?/, "?index&") : "?index"), r !== "/" && (o.pathname = o.pathname === "/" ? r : b([r, o.pathname]));
  let u = N(o);
  return Pe(u), u;
}
function Tr(e, { relative: t } = {}) {
  let r = i.useContext(_e);
  w(
    r != null,
    "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?"
  );
  let { basename: n } = Ge(
    "useViewTransitionState"
    /* useViewTransitionState */
  ), a = B(e, { relative: t });
  if (!r.isTransitioning)
    return !1;
  let o = k(r.currentLocation.pathname, n) || r.currentLocation.pathname, l = k(r.nextLocation.pathname, n) || r.nextLocation.pathname;
  return J(a.pathname, l) != null || J(a.pathname, o) != null;
}
export {
  Ar as H,
  qe as L,
  Fr as O,
  Nr as R,
  Xt as a,
  Ir as b,
  Dr as u
};
