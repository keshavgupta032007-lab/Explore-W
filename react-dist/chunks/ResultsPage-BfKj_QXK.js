import { j as s, r as d } from "./main-D2PsSDyW.js";
import { u as L, r as N, s as G, b as w, c as _ } from "./storage-D8ckiYDG.js";
import { f as R } from "./format-BBL_xwaG.js";
import { u as H, T as M } from "./useToast-B2vMBLwL.js";
const m = { name: "date", label: "Travel date", type: "date" }, B = {
  priceAsc: "Cheapest first",
  priceDesc: "Highest price",
  rating: "Best rated"
}, I = {
  flights: {
    fields: [
      { name: "from", label: "From city", placeholder: "From city (e.g. Delhi)" },
      { name: "to", label: "To city", placeholder: "To city (e.g. Dubai)" },
      m
    ],
    priceStep: 1e3,
    sorts: ["priceAsc", "priceDesc"],
    topRated: null
  },
  hotels: {
    fields: [
      { name: "destination", label: "Destination", placeholder: "Dubai / Paris / Tokyo" },
      {
        name: "guests",
        label: "Guests and rooms",
        type: "select",
        options: [
          { value: "", label: "2 Guests, 1 Room" },
          { value: "1 Guest, 1 Room", label: "1 Guest, 1 Room" },
          { value: "3 Guests, 1 Room", label: "3 Guests, 1 Room" },
          { value: "4 Guests, 2 Rooms", label: "4 Guests, 2 Rooms" }
        ]
      },
      { ...m, label: "Check-in date" }
    ],
    priceStep: 500,
    sorts: ["priceAsc", "priceDesc", "rating"],
    topRated: { min: 4.7, label: "Highly rated (4.7+)" }
  },
  trains: {
    fields: [
      { name: "from", label: "From", placeholder: "London / Paris / Tokyo" },
      { name: "to", label: "To", placeholder: "Paris / Zurich / Kyoto" },
      m
    ],
    priceStep: 500,
    sorts: ["priceAsc", "priceDesc"],
    topRated: null
  },
  buses: {
    fields: [
      { name: "from", label: "From", placeholder: "Paris / Dubai / Singapore" },
      { name: "to", label: "To", placeholder: "Amsterdam / Abu Dhabi / Kuala Lumpur" },
      m
    ],
    priceStep: 500,
    sorts: ["priceAsc", "priceDesc", "rating"],
    topRated: { min: 4.5, label: "Highly rated (4.5+)" }
  },
  cabs: {
    fields: [
      { name: "from", label: "Pickup", placeholder: "Airport / pickup city" },
      { name: "to", label: "Drop", placeholder: "Hotel / destination" },
      m
    ],
    priceStep: 500,
    sorts: ["priceAsc", "priceDesc"],
    topRated: null
  }
};
function h(a, e) {
  return !e || String(a || "").toLowerCase().includes(String(e).trim().toLowerCase());
}
function O(a, e, l) {
  const c = l.from || l.pickup || "", i = l.to || l.drop || "", o = l.destination || "";
  if (a === "hotels" || a === "packages")
    return h(e.location, o) || h(e.name, o) || h(e.country, o);
  if (a === "trains") {
    const n = l.class, r = !n || n === "Any class" || e.class === n;
    return h(e.from, c) && h(e.to, i) && r;
  }
  return h(e.from, c) && h(e.to, i);
}
function W(a) {
  const e = a.length ? Math.max(...a.map((l) => l.price)) : 5e4;
  return Math.ceil(e / 1e4) * 1e4;
}
function K(a, { service: e, criteria: l, maxPrice: c, minRating: i, sort: o }) {
  const n = a.filter(
    (r) => r.price <= c && O(e, r, l) && (!i || (r.rating || 0) >= i)
  );
  return o === "priceAsc" && n.sort((r, p) => r.price - p.price), o === "priceDesc" && n.sort((r, p) => p.price - r.price), o === "rating" && n.sort((r, p) => (p.rating || 0) - (r.rating || 0)), n;
}
function V(a) {
  const e = a && typeof a == "object" ? a : {};
  return {
    from: e.from || e.pickup || "",
    to: e.to || e.drop || "",
    destination: e.destination || "",
    date: e.date || e.checkin || "",
    class: e.class || ""
  };
}
function g({ item: a }) {
  return /* @__PURE__ */ s.jsxs("div", { className: "route", children: [
    /* @__PURE__ */ s.jsxs("div", { children: [
      /* @__PURE__ */ s.jsx("b", { children: a.depart }),
      /* @__PURE__ */ s.jsx("small", { children: a.from })
    ] }),
    /* @__PURE__ */ s.jsx("div", { className: "route-line" }),
    /* @__PURE__ */ s.jsxs("div", { children: [
      /* @__PURE__ */ s.jsx("b", { children: a.arrive }),
      /* @__PURE__ */ s.jsx("small", { children: a.to })
    ] })
  ] });
}
function J({ service: a, item: e, onBook: l }) {
  const c = e.country ? ` • ${e.country}` : "";
  let i, o, n, r;
  return a === "flights" ? (i = /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    e.name,
    " ",
    /* @__PURE__ */ s.jsx("span", { className: "tag", children: e.stops })
  ] }), o = `${e.code}${c}`, n = /* @__PURE__ */ s.jsx(g, { item: e }), r = `${e.duration} • ${e.stops}`) : a === "hotels" ? (i = e.name, o = `${e.location} • ★ ${e.rating}${c}`, n = /* @__PURE__ */ s.jsxs("div", { className: "amenities", children: [
    "📍 ",
    e.location
  ] }), r = e.amenities) : a === "trains" ? (i = /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    e.name,
    " ",
    /* @__PURE__ */ s.jsx("span", { className: "tag", children: e.code })
  ] }), o = `${e.class} • ${e.from} → ${e.to}${c}`, n = /* @__PURE__ */ s.jsx(g, { item: e }), r = e.duration) : a === "buses" ? (i = e.name, o = `${e.type} • ★ ${e.rating}${c}`, n = /* @__PURE__ */ s.jsx(g, { item: e }), r = e.duration) : (i = e.name, o = `${e.capacity}${c}`, n = /* @__PURE__ */ s.jsxs("div", { className: "route cab-route", children: [
    /* @__PURE__ */ s.jsxs("div", { children: [
      /* @__PURE__ */ s.jsx("b", { children: "Pickup" }),
      /* @__PURE__ */ s.jsx("small", { children: e.from })
    ] }),
    /* @__PURE__ */ s.jsx("div", { className: "route-line" }),
    /* @__PURE__ */ s.jsxs("div", { children: [
      /* @__PURE__ */ s.jsx("b", { children: "Drop" }),
      /* @__PURE__ */ s.jsx("small", { children: e.to })
    ] })
  ] }), r = `🚕 Estimated transfer time: ${e.time}`), /* @__PURE__ */ s.jsxs("article", { className: "result-card", children: [
    /* @__PURE__ */ s.jsxs("div", { className: "result-main", children: [
      /* @__PURE__ */ s.jsx("h3", { children: i }),
      /* @__PURE__ */ s.jsx("div", { className: "meta", children: o }),
      n,
      /* @__PURE__ */ s.jsx("div", { className: "amenities", children: r })
    ] }),
    /* @__PURE__ */ s.jsxs("div", { className: "price", children: [
      /* @__PURE__ */ s.jsx("span", { className: "meta", children: "Starting from" }),
      /* @__PURE__ */ s.jsx("strong", { children: R(e.price) }),
      /* @__PURE__ */ s.jsx("button", { type: "button", className: "btn book", onClick: () => l(e), children: "Book Now" })
    ] })
  ] });
}
function Z(a) {
  return w("exploreW_service") !== a ? null : V(_("exploreW_searchData", {}));
}
function z(a, e) {
  const l = {};
  return a.fields.forEach((c) => {
    l[c.name] = e && e[c.name] ? e[c.name] : "";
  }), l;
}
function Q({ service: a, config: e }) {
  const { items: l, loading: c, error: i } = L(a), o = d.useMemo(() => W(l), [l]), [n] = d.useState(() => Z(a)), [r, p] = d.useState(() => z(e, n)), [v, D] = d.useState(() => n || {}), [x, y] = d.useState(o);
  d.useEffect(() => y(o), [o]);
  const [b, T] = d.useState(!1), [f, $] = d.useState("priceAsc"), { message: k, visible: C, showToast: A } = H(1800);
  d.useEffect(() => {
    n && (N("exploreW_searchData"), N("exploreW_service"));
  }, [n]);
  function S(t) {
    const { name: u, value: P } = t.target;
    p((E) => ({ ...E, [u]: P }));
  }
  function F(t) {
    t.preventDefault(), D({ ...r }), A("International search updated");
  }
  const j = d.useMemo(() => K(l, {
    service: a,
    criteria: v,
    maxPrice: x,
    minRating: b && e.topRated ? e.topRated.min : 0,
    sort: f
  }), [l, a, v, x, b, e, f]);
  return c ? /* @__PURE__ */ s.jsx("p", { role: "status", children: "Loading demo services…" }) : i ? /* @__PURE__ */ s.jsx("p", { role: "alert", children: i }) : /* @__PURE__ */ s.jsxs(s.Fragment, { children: [
    /* @__PURE__ */ s.jsx("p", { children: "Demo prices and availability — not live travel-provider data." }),
    /* @__PURE__ */ s.jsx("form", { className: "search-bar", onSubmit: F, children: /* @__PURE__ */ s.jsxs("div", { className: "search-row", children: [
      e.fields.map(
        (t) => t.type === "select" ? /* @__PURE__ */ s.jsx(
          "select",
          {
            name: t.name,
            "aria-label": t.label,
            value: r[t.name],
            onChange: S,
            children: t.options.map((u) => /* @__PURE__ */ s.jsx("option", { value: u.value, children: u.label }, u.label))
          },
          t.name
        ) : /* @__PURE__ */ s.jsx(
          "input",
          {
            name: t.name,
            type: t.type || "text",
            "aria-label": t.label,
            placeholder: t.placeholder,
            value: r[t.name],
            onChange: S
          },
          t.name
        )
      ),
      /* @__PURE__ */ s.jsx("button", { className: "btn", type: "submit", children: "Search" })
    ] }) }),
    /* @__PURE__ */ s.jsxs("div", { className: "layout", children: [
      /* @__PURE__ */ s.jsxs("aside", { className: "filters", children: [
        /* @__PURE__ */ s.jsx("h3", { children: "Filters" }),
        /* @__PURE__ */ s.jsxs("label", { htmlFor: "maxPrice", children: [
          "Maximum price: ",
          /* @__PURE__ */ s.jsx("b", { children: R(x) })
        ] }),
        /* @__PURE__ */ s.jsx(
          "input",
          {
            id: "maxPrice",
            type: "range",
            min: "0",
            max: o,
            step: e.priceStep,
            value: x,
            onChange: (t) => y(Number(t.target.value))
          }
        ),
        e.topRated && /* @__PURE__ */ s.jsxs("label", { children: [
          /* @__PURE__ */ s.jsx(
            "input",
            {
              type: "checkbox",
              checked: b,
              onChange: (t) => T(t.target.checked)
            }
          ),
          e.topRated.label
        ] })
      ] }),
      /* @__PURE__ */ s.jsxs("section", { children: [
        /* @__PURE__ */ s.jsxs("div", { className: "results-head", children: [
          /* @__PURE__ */ s.jsxs("strong", { "aria-live": "polite", children: [
            j.length,
            " ",
            j.length === 1 ? "option" : "options"
          ] }),
          /* @__PURE__ */ s.jsx("select", { "aria-label": "Sort results", value: f, onChange: (t) => $(t.target.value), children: e.sorts.map((t) => /* @__PURE__ */ s.jsx("option", { value: t, children: B[t] }, t)) })
        ] }),
        /* @__PURE__ */ s.jsx("div", { children: j.length ? j.map((t) => /* @__PURE__ */ s.jsx(
          J,
          {
            service: a,
            item: t,
            onBook: (u) => G(u)
          },
          t.id
        )) : /* @__PURE__ */ s.jsx("div", { className: "empty", children: "No exact match found. Try another international city or clear the search fields." }) })
      ] })
    ] }),
    /* @__PURE__ */ s.jsx(M, { message: k, visible: C })
  ] });
}
function ee({ service: a }) {
  const e = I[a];
  return e ? /* @__PURE__ */ s.jsx(Q, { service: a, config: e }) : /* @__PURE__ */ s.jsx("div", { className: "empty", children: "This page needs data-service set to flights, hotels, trains, buses or cabs." });
}
export {
  ee as default
};
