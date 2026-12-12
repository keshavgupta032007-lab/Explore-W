import { r as o, a as f } from "./main-D2PsSDyW.js";
function m(e) {
  const [t, r] = o.useState([]), [c, i] = o.useState(!0), [u, a] = o.useState("");
  return o.useEffect(() => {
    let s = !0;
    return r([]), i(!0), a(""), f("/services/" + encodeURIComponent(e)).then((n) => {
      s && r(n);
    }).catch((n) => {
      s && a(n.message);
    }).finally(() => {
      s && i(!1);
    }), () => {
      s = !1;
    };
  }, [e]), { items: t, loading: c, error: u };
}
function S(e, t) {
  try {
    return JSON.parse(sessionStorage.getItem(e)) ?? t;
  } catch {
    return t;
  }
}
function d(e, t) {
  sessionStorage.setItem(e, JSON.stringify(t));
}
function l(e, t = "") {
  return sessionStorage.getItem(e) ?? t;
}
function I(e, t) {
  sessionStorage.setItem(e, t);
}
function p(e) {
  sessionStorage.removeItem(e);
}
function h(e) {
  window.location.href = "booking.html#/booking/" + encodeURIComponent(e.id);
}
export {
  I as a,
  l as b,
  S as c,
  p as r,
  h as s,
  m as u,
  d as w
};
