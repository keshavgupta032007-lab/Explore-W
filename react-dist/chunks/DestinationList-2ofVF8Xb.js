import { r as h, j as e } from "./main-D2PsSDyW.js";
import { f as t } from "./format-BBL_xwaG.js";
function x({
  destination: a,
  isFavorite: s,
  onToggleFavorite: l,
  favoriteDisabled: c = !1,
  actionLabel: i = "Book now",
  onAction: m
}) {
  const [o, r] = h.useState(!1), n = a.image && !o;
  return /* @__PURE__ */ e.jsxs("article", { className: "ew-card", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "ew-card-media", children: [
      n ? /* @__PURE__ */ e.jsx(
        "img",
        {
          src: a.image,
          alt: `${a.name} - ${a.location}`,
          loading: "lazy",
          onError: () => r(!0)
        }
      ) : /* @__PURE__ */ e.jsx("div", { className: "ew-card-placeholder", role: "img", "aria-label": `${a.location} (photo coming soon)`, children: /* @__PURE__ */ e.jsx("span", { children: a.country }) }),
      /* @__PURE__ */ e.jsx("span", { className: "ew-card-theme", children: a.theme }),
      /* @__PURE__ */ e.jsx(
        "button",
        {
          type: "button",
          className: "ew-fav-btn" + (s ? " is-active" : ""),
          "aria-pressed": s,
          disabled: c,
          "aria-label": s ? `Remove ${a.name} from favorites` : `Add ${a.name} to favorites`,
          onClick: () => l(a.id),
          children: s ? "♥" : "♡"
        }
      )
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "ew-card-body", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "ew-card-title-row", children: [
        /* @__PURE__ */ e.jsx("h3", { children: a.name }),
        a.rating ? /* @__PURE__ */ e.jsxs("span", { className: "ew-rating", title: "Sample rating", children: [
          "★ ",
          a.rating.toFixed(1)
        ] }) : null
      ] }),
      /* @__PURE__ */ e.jsxs("p", { className: "ew-card-location", children: [
        "📍 ",
        a.location
      ] }),
      /* @__PURE__ */ e.jsx("p", { className: "ew-card-duration", children: a.duration }),
      /* @__PURE__ */ e.jsx("ul", { className: "ew-chips", "aria-label": "Package highlights", children: a.highlights.map((d) => /* @__PURE__ */ e.jsx("li", { children: d }, d)) }),
      /* @__PURE__ */ e.jsxs("div", { className: "ew-card-footer", children: [
        /* @__PURE__ */ e.jsxs("div", { children: [
          /* @__PURE__ */ e.jsx("span", { className: "ew-price-label", children: "Starting from" }),
          /* @__PURE__ */ e.jsx("strong", { className: "ew-price", children: t(a.price) })
        ] }),
        /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn", onClick: () => m(a), children: i })
      ] })
    ] })
  ] });
}
const j = h.memo(x);
function u({
  destinations: a,
  favoriteIds: s,
  onToggleFavorite: l,
  favoritesDisabled: c = !1,
  actionLabel: i,
  onAction: m,
  emptyMessage: o = "No packages match your search."
}) {
  return a.length === 0 ? /* @__PURE__ */ e.jsxs("div", { className: "ew-empty", role: "status", children: [
    /* @__PURE__ */ e.jsx("strong", { children: "No results" }),
    /* @__PURE__ */ e.jsx("p", { children: o })
  ] }) : /* @__PURE__ */ e.jsx("div", { className: "ew-grid", children: a.map((r) => /* @__PURE__ */ e.jsx(
    j,
    {
      destination: r,
      isFavorite: s.includes(r.id),
      onToggleFavorite: l,
      favoriteDisabled: c,
      actionLabel: i,
      onAction: m
    },
    r.id
  )) });
}
export {
  u as D
};
