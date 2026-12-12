import { u, j as e } from "./main-D2PsSDyW.js";
import { u as f, w as g, a as h } from "./storage-D8ckiYDG.js";
import { D as m } from "./DestinationList-2ofVF8Xb.js";
function w() {
  const { items: s, loading: i, error: r } = f("packages"), { favoriteIds: a, handleToggleFavorite: n, error: o, ready: l, busy: c } = u();
  function d(t) {
    g("exploreW_searchData", { destination: t.name }), h("exploreW_service", "packages"), window.location.href = "packages.html";
  }
  const p = s.filter((t) => t.featured);
  return i ? /* @__PURE__ */ e.jsx("p", { role: "status", children: "Loading destinations…" }) : r ? /* @__PURE__ */ e.jsx("p", { role: "alert", children: r }) : /* @__PURE__ */ e.jsxs("div", { className: "ew-react", children: [
    o && /* @__PURE__ */ e.jsx("p", { role: "alert", children: o }),
    /* @__PURE__ */ e.jsx("p", { className: "ew-saved-count", "aria-live": "polite", children: a.length > 0 ? `♥ ${a.length} saved - view them on the packages page` : "Tap ♡ on a destination to save it for later" }),
    /* @__PURE__ */ e.jsx(
      m,
      {
        destinations: p,
        favoriteIds: a,
        onToggleFavorite: n,
        favoritesDisabled: !l || c,
        actionLabel: "Explore",
        onAction: d
      }
    )
  ] });
}
export {
  w as default
};
