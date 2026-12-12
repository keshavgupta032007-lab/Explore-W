import { b as l, j as n, r as e } from "./main-D2PsSDyW.js";
var m = l();
function T({ message: t, visible: s }) {
  return m.createPortal(
    /* @__PURE__ */ n.jsx("div", { className: "toast" + (s ? " show" : ""), role: "status", "aria-live": "polite", children: t }),
    document.body
  );
}
function p(t = 2e3) {
  const [s, o] = e.useState(""), [u, a] = e.useState(!1), r = e.useRef(null), c = e.useCallback((i) => {
    o(i), a(!0), clearTimeout(r.current), r.current = setTimeout(() => a(!1), t);
  }, [t]);
  return e.useEffect(() => () => clearTimeout(r.current), []), { message: s, visible: u, showToast: c };
}
export {
  T,
  p as u
};
