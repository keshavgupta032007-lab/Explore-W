import { j as e, r as m, u as C } from "./main-D2PsSDyW.js";
import { u as S, r as j, s as f, b as D, c as R } from "./storage-D8ckiYDG.js";
import { f as w } from "./format-BBL_xwaG.js";
import { D as B } from "./DestinationList-2ofVF8Xb.js";
const p = {
  query: "",
  region: "All",
  theme: "All",
  maxPrice: null,
  sort: "priceAsc"
};
function E(r, a) {
  const i = a.trim().toLowerCase();
  return i ? [r.name, r.location, r.country, r.theme, ...r.highlights].join(" ").toLowerCase().includes(i) : !0;
}
function L(r, a, i) {
  const o = a.maxPrice ?? i, c = r.filter(
    (t) => E(t, a.query) && (a.region === "All" || t.region === a.region) && (a.theme === "All" || t.theme === a.theme) && t.price <= o
  );
  return a.sort === "priceAsc" && c.sort((t, l) => t.price - l.price), a.sort === "priceDesc" && c.sort((t, l) => l.price - t.price), a.sort === "rating" && c.sort((t, l) => l.rating - t.rating), c;
}
function T(r) {
  return r.query.trim() !== "" || r.region !== "All" || r.theme !== "All" || r.maxPrice !== null || r.sort !== p.sort;
}
function q({
  filters: r,
  regions: a,
  themes: i,
  priceLimit: o,
  canReset: c,
  onChange: t,
  onReset: l
}) {
  const d = r.maxPrice ?? o;
  return /* @__PURE__ */ e.jsxs("form", { className: "ew-filter", role: "search", "aria-label": "Filter packages", onSubmit: (s) => s.preventDefault(), children: [
    /* @__PURE__ */ e.jsxs("div", { className: "ew-filter-row", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "ew-field ew-field-search", children: [
        /* @__PURE__ */ e.jsx("label", { htmlFor: "ew-search", children: "Search destination" }),
        /* @__PURE__ */ e.jsx(
          "input",
          {
            id: "ew-search",
            type: "search",
            placeholder: "e.g. Paris, Bali, safari",
            value: r.query,
            onChange: (s) => t("query", s.target.value)
          }
        )
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "ew-field", children: [
        /* @__PURE__ */ e.jsx("label", { htmlFor: "ew-region", children: "Region" }),
        /* @__PURE__ */ e.jsxs("select", { id: "ew-region", value: r.region, onChange: (s) => t("region", s.target.value), children: [
          /* @__PURE__ */ e.jsx("option", { value: "All", children: "All regions" }),
          a.map((s) => /* @__PURE__ */ e.jsx("option", { value: s, children: s }, s))
        ] })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "ew-field", children: [
        /* @__PURE__ */ e.jsx("label", { htmlFor: "ew-theme", children: "Trip style" }),
        /* @__PURE__ */ e.jsxs("select", { id: "ew-theme", value: r.theme, onChange: (s) => t("theme", s.target.value), children: [
          /* @__PURE__ */ e.jsx("option", { value: "All", children: "All styles" }),
          i.map((s) => /* @__PURE__ */ e.jsx("option", { value: s, children: s }, s))
        ] })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "ew-field", children: [
        /* @__PURE__ */ e.jsx("label", { htmlFor: "ew-sort", children: "Sort by" }),
        /* @__PURE__ */ e.jsxs("select", { id: "ew-sort", value: r.sort, onChange: (s) => t("sort", s.target.value), children: [
          /* @__PURE__ */ e.jsx("option", { value: "priceAsc", children: "Price: low to high" }),
          /* @__PURE__ */ e.jsx("option", { value: "priceDesc", children: "Price: high to low" }),
          /* @__PURE__ */ e.jsx("option", { value: "rating", children: "Best rated" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "ew-filter-row ew-filter-row-bottom", children: [
      /* @__PURE__ */ e.jsxs("div", { className: "ew-field ew-field-range", children: [
        /* @__PURE__ */ e.jsxs("label", { htmlFor: "ew-price", children: [
          "Maximum price: ",
          /* @__PURE__ */ e.jsx("b", { children: w(d) })
        ] }),
        /* @__PURE__ */ e.jsx(
          "input",
          {
            id: "ew-price",
            type: "range",
            min: "10000",
            max: o,
            step: "5000",
            value: d,
            onChange: (s) => t("maxPrice", Number(s.target.value))
          }
        )
      ] }),
      c && /* @__PURE__ */ e.jsx("button", { type: "button", className: "ghost-btn", onClick: l, children: "Clear filters" })
    ] })
  ] });
}
function M({ favorites: r, onRemove: a, onBook: i }) {
  return /* @__PURE__ */ e.jsxs("section", { className: "ew-favorites", id: "ew-favorites", "aria-label": "Your favorite packages", children: [
    /* @__PURE__ */ e.jsx("h2", { children: "Your favorites" }),
    r.length === 0 ? /* @__PURE__ */ e.jsx("p", { className: "ew-favorites-empty", children: "Nothing saved yet. Tap the ♡ on any package to keep it here." }) : /* @__PURE__ */ e.jsx("ul", { children: r.map((o) => /* @__PURE__ */ e.jsxs("li", { children: [
      /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx("strong", { children: o.name }),
        /* @__PURE__ */ e.jsxs("span", { children: [
          o.duration,
          " • ",
          w(o.price)
        ] })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "ew-favorites-actions", children: [
        /* @__PURE__ */ e.jsx("button", { type: "button", className: "ew-link-btn", onClick: () => i(o), children: "Book" }),
        /* @__PURE__ */ e.jsx(
          "button",
          {
            type: "button",
            className: "ew-link-btn ew-link-danger",
            "aria-label": `Remove ${o.name} from favorites`,
            onClick: () => a(o.id),
            children: "Remove"
          }
        )
      ] })
    ] }, o.id)) })
  ] });
}
function _() {
  const r = D("exploreW_service"), a = R("exploreW_searchData", {});
  return r === "packages" && a.destination ? String(a.destination) : "";
}
function J() {
  const [r, a] = m.useState(() => ({ ...p, query: _() })), { items: i, loading: o, error: c } = S("packages"), { favoriteIds: t, handleToggleFavorite: l, error: d, ready: s, busy: b } = C(), y = [...new Set(i.map((n) => n.region))].sort(), F = [...new Set(i.map((n) => n.theme))].sort(), h = Math.ceil(Math.max(1e4, ...i.map((n) => n.price)) / 1e4) * 1e4, [x, N] = m.useState(!1);
  m.useEffect(() => {
    j("exploreW_searchData"), j("exploreW_service");
  }, []);
  const P = m.useCallback((n, u) => {
    const A = n === "maxPrice" && u >= h ? null : u;
    a((k) => ({ ...k, [n]: A }));
  }, [h]), v = m.useMemo(() => L(i, r, h), [i, r, h]), g = t.map((n) => i.find((u) => u.id === n)).filter(Boolean);
  return o ? /* @__PURE__ */ e.jsx("p", { role: "status", children: "Loading packages…" }) : c ? /* @__PURE__ */ e.jsx("p", { role: "alert", children: c }) : /* @__PURE__ */ e.jsxs("div", { className: "ew-react ew-explorer", children: [
    d && /* @__PURE__ */ e.jsx("p", { role: "alert", children: d }),
    /* @__PURE__ */ e.jsx("p", { children: "Demo prices and availability — not live travel-provider data." }),
    /* @__PURE__ */ e.jsx(
      q,
      {
        filters: r,
        regions: y,
        themes: F,
        priceLimit: h,
        canReset: T(r),
        onChange: P,
        onReset: () => a(p)
      }
    ),
    /* @__PURE__ */ e.jsxs("div", { className: "ew-results-bar", children: [
      /* @__PURE__ */ e.jsxs("strong", { "aria-live": "polite", children: [
        v.length,
        " of ",
        i.length,
        " packages"
      ] }),
      /* @__PURE__ */ e.jsxs(
        "button",
        {
          type: "button",
          className: "ew-fav-toggle" + (x ? " is-open" : ""),
          "aria-expanded": x,
          "aria-controls": "ew-favorites",
          onClick: () => N((n) => !n),
          children: [
            "♥ Favorites (",
            g.length,
            ")"
          ]
        }
      )
    ] }),
    x && /* @__PURE__ */ e.jsx(
      M,
      {
        favorites: g,
        onRemove: l,
        onBook: f
      }
    ),
    /* @__PURE__ */ e.jsx(
      B,
      {
        destinations: v,
        favoriteIds: t,
        onToggleFavorite: l,
        favoritesDisabled: !s || b,
        actionLabel: "Book now",
        onAction: f,
        emptyMessage: "Try a different destination, region or a higher maximum price, or clear the filters."
      }
    )
  ] });
}
export {
  J as default
};
