import { j as e, r as d, a as w } from "./main-D2PsSDyW.js";
import { f as b } from "./format-BBL_xwaG.js";
import { H as W, R as X, a as S, L as G, O as J, u as K } from "./chunk-Z7SQORRT-DoZF_nQ6.js";
const p = {
  flights: { label: "Flight", icon: "✈", back: "flights.html", perTraveller: !0 },
  hotels: { label: "Hotel", icon: "🏨", back: "hotels.html", perTraveller: !1 },
  trains: { label: "Train", icon: "🚆", back: "trains.html", perTraveller: !0 },
  buses: { label: "Bus", icon: "🚌", back: "buses.html", perTraveller: !0 },
  cabs: { label: "Cab", icon: "🚕", back: "cabs.html", perTraveller: !1 },
  packages: { label: "Package", icon: "🌴", back: "packages.html", perTraveller: !0 }
}, B = 999, T = 6;
function D(s, t) {
  return s.from || s.to ? `${s.from || "Pickup"} → ${s.to || "Drop"}` : s.location ? s.location : t === "cabs" ? `Pickup → Drop${s.time ? ` • ETA ${s.time}` : ""}` : s.duration || "Selected option";
}
function Z(s, t) {
  const a = [D(s, t)];
  return (t === "flights" || t === "trains") && s.code && a.unshift(s.code), s.duration && !a.includes(s.duration) && a.push(s.duration), t === "hotels" && s.rating && a.push(`★ ${s.rating}`), t === "buses" && s.type && a.push(s.type), t === "cabs" && s.capacity && a.push(s.capacity), a.filter(Boolean).join(" • ");
}
function ee(s, t, a, i) {
  const l = p[s] || p.packages, c = Math.min(Math.max(Number(a) || 1, 1), T), u = Number(t.price) || 0, m = l.perTraveller ? c : 1, h = u * m, n = i ? B * c : 0;
  return {
    unitPrice: u,
    multiplier: m,
    perTraveller: l.perTraveller,
    baseTotal: h,
    insuranceTotal: n,
    travellers: c,
    total: h + n
  };
}
function R() {
  const s = /* @__PURE__ */ new Date();
  return new Date(s.getTime() - s.getTimezoneOffset() * 6e4).toISOString().split("T")[0];
}
function se(s, t) {
  const a = {}, i = s.name.trim();
  i ? (i.length > 100 || !new RegExp("^\\p{L}[\\p{L}\\p{M} .'-]+$", "u").test(i)) && (a.name = "Use letters only (at least 2 characters).") : a.name = "Please enter the traveller's full name.";
  const l = s.phone.trim(), c = l.replace(/\D/g, "");
  l ? (l.length > 30 || !/^\+?[\d\s()-]+$/.test(l) || c.length < 7 || c.length > 15) && (a.phone = "Enter a valid phone number (7 to 15 digits).") : a.phone = "Please enter a phone number.";
  const u = s.email.trim();
  u ? (u.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(u)) && (a.email = "Enter a valid email, e.g. you@example.com.") : a.email = "Please enter an email address.", s.date ? s.date < t && (a.date = "Travel date cannot be in the past.") : a.date = "Please choose a travel date.";
  const m = Number(s.guests);
  return (!Number.isInteger(m) || m < 1 || m > T) && (a.guests = `Choose between 1 and ${T} travellers.`), (s.requests ?? "").length > 1e3 && (a.requests = "Special requests must be at most 1000 characters."), a;
}
function ae({ service: s, item: t }) {
  const a = p[s] || p.packages;
  return /* @__PURE__ */ e.jsxs("div", { className: "selected-trip", children: [
    /* @__PURE__ */ e.jsx("div", { className: "selected-trip-icon", "aria-hidden": "true", children: a.icon }),
    /* @__PURE__ */ e.jsxs("div", { className: "selected-trip-copy", children: [
      /* @__PURE__ */ e.jsxs("span", { className: "selection-label", children: [
        "Selected ",
        a.label
      ] }),
      /* @__PURE__ */ e.jsx("h2", { children: t.name || `${a.label} booking` }),
      /* @__PURE__ */ e.jsx("p", { className: "meta", children: Z(t, s) })
    ] })
  ] });
}
function g({ id: s, label: t, error: a, wide: i, children: l }) {
  return /* @__PURE__ */ e.jsxs("div", { className: "field" + (i ? " field-wide" : ""), children: [
    /* @__PURE__ */ e.jsx("label", { htmlFor: s, children: /* @__PURE__ */ e.jsx("span", { children: t }) }),
    l,
    a && /* @__PURE__ */ e.jsx("p", { className: "ew-error", id: `${s}-error`, role: "alert", children: a })
  ] });
}
function te({ values: s, errors: t, visibleErrors: a, saving: i, backHref: l, onChange: c, onBlur: u, onSubmit: m }) {
  const h = (n) => ({
    id: `bk-${n}`,
    name: n,
    value: s[n],
    onChange: c,
    onBlur: u,
    "aria-invalid": a[n] ? "true" : "false",
    "aria-describedby": a[n] ? `bk-${n}-error` : void 0
  });
  return /* @__PURE__ */ e.jsxs("form", { className: "booking-form", noValidate: !0, onSubmit: m, children: [
    /* @__PURE__ */ e.jsx("div", { className: "form-section-heading", children: /* @__PURE__ */ e.jsxs("div", { children: [
      /* @__PURE__ */ e.jsx("span", { children: "01" }),
      /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx("h3", { children: "Traveller details" }),
        /* @__PURE__ */ e.jsx("p", { children: "Use the details of the primary traveller." })
      ] })
    ] }) }),
    /* @__PURE__ */ e.jsxs("div", { className: "booking-grid", children: [
      /* @__PURE__ */ e.jsx(g, { id: "bk-name", label: "Full name", error: a.name, wide: !0, children: /* @__PURE__ */ e.jsx("input", { ...h("name"), autoComplete: "name", placeholder: "Enter full name" }) }),
      /* @__PURE__ */ e.jsx(g, { id: "bk-phone", label: "Phone number", error: a.phone, children: /* @__PURE__ */ e.jsx("input", { ...h("phone"), type: "tel", inputMode: "tel", autoComplete: "tel", placeholder: "e.g. 98765 43210" }) }),
      /* @__PURE__ */ e.jsx(g, { id: "bk-email", label: "Email address", error: a.email, children: /* @__PURE__ */ e.jsx("input", { ...h("email"), type: "email", autoComplete: "email", placeholder: "you@example.com" }) }),
      /* @__PURE__ */ e.jsx(g, { id: "bk-date", label: "Travel date", error: a.date, children: /* @__PURE__ */ e.jsx("input", { ...h("date"), type: "date", min: R() }) }),
      /* @__PURE__ */ e.jsx(g, { id: "bk-guests", label: "Travellers", error: a.guests, children: /* @__PURE__ */ e.jsx("select", { ...h("guests"), children: Array.from({ length: T }, (n, y) => y + 1).map((n) => /* @__PURE__ */ e.jsxs("option", { value: n, children: [
        n,
        " ",
        n === 1 ? "traveller" : "travellers"
      ] }, n)) }) }),
      /* @__PURE__ */ e.jsxs("label", { className: "ew-addon field-wide", htmlFor: "bk-insurance", children: [
        /* @__PURE__ */ e.jsx(
          "input",
          {
            id: "bk-insurance",
            name: "insurance",
            type: "checkbox",
            checked: s.insurance,
            onChange: c
          }
        ),
        /* @__PURE__ */ e.jsxs("span", { children: [
          /* @__PURE__ */ e.jsx("strong", { children: "Add travel insurance" }),
          /* @__PURE__ */ e.jsxs("small", { children: [
            b(B),
            " per traveller (demo add-on)"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ e.jsx(g, { id: "bk-requests", label: "Special requests (optional)", error: a.requests, wide: !0, children: /* @__PURE__ */ e.jsx(
        "textarea",
        {
          ...h("requests"),
          rows: "4",
          maxLength: 1e3,
          placeholder: "Meals, accessibility, pickup notes or anything else we should know"
        }
      ) })
    ] }),
    Object.keys(a).length > 0 && /* @__PURE__ */ e.jsx("p", { className: "ew-form-alert", role: "alert", children: "Please fix the highlighted fields before saving." }),
    /* @__PURE__ */ e.jsxs("div", { className: "booking-actions", children: [
      /* @__PURE__ */ e.jsx("a", { className: "ghost-btn", href: l, children: "← Change selection" }),
      /* @__PURE__ */ e.jsxs("button", { className: "btn confirm-btn", type: "submit", disabled: i, onMouseDown: (n) => n.preventDefault(), children: [
        i ? "Saving…" : "Save booking",
        " ",
        /* @__PURE__ */ e.jsx("span", { children: "→" })
      ] })
    ] })
  ] });
}
function ne({ service: s, item: t, pricing: a, withInsurance: i }) {
  const l = p[s] || p.packages;
  return /* @__PURE__ */ e.jsxs("aside", { className: "booking-summary", "aria-label": "Booking summary", children: [
    /* @__PURE__ */ e.jsxs("div", { className: "summary-top", children: [
      /* @__PURE__ */ e.jsx("span", { className: "summary-chip", children: "Your booking" }),
      /* @__PURE__ */ e.jsx("h3", { children: "Price summary" })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "summary-selection", children: [
      /* @__PURE__ */ e.jsx("strong", { children: t.name || `${l.label} option` }),
      /* @__PURE__ */ e.jsx("span", { children: D(t, s) })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "summary-row", children: [
      /* @__PURE__ */ e.jsx("span", { children: a.perTraveller ? `Base fare (${b(a.unitPrice)} × ${a.multiplier})` : "Base fare (per booking)" }),
      /* @__PURE__ */ e.jsx("strong", { children: b(a.baseTotal) })
    ] }),
    i && /* @__PURE__ */ e.jsxs("div", { className: "summary-row", children: [
      /* @__PURE__ */ e.jsxs("span", { children: [
        "Travel insurance (",
        b(B),
        " × ",
        a.travellers,
        ")"
      ] }),
      /* @__PURE__ */ e.jsx("strong", { children: b(a.insuranceTotal) })
    ] }),
    /* @__PURE__ */ e.jsxs("div", { className: "summary-row", children: [
      /* @__PURE__ */ e.jsx("span", { children: "Taxes & fees" }),
      /* @__PURE__ */ e.jsx("strong", { children: "Included" })
    ] }),
    /* @__PURE__ */ e.jsx("div", { className: "summary-divider" }),
    /* @__PURE__ */ e.jsxs("div", { className: "summary-total", children: [
      /* @__PURE__ */ e.jsx("span", { children: "Total" }),
      /* @__PURE__ */ e.jsx("strong", { children: b(a.total) })
    ] }),
    /* @__PURE__ */ e.jsx("p", { className: "summary-note", children: "Demo site: no payment is taken and nothing is sent to an airline or hotel. Your booking is only saved in your Explore-W database with a simulated payment." })
  ] });
}
function re() {
  const s = {};
  return {
    name: s.name && s.name !== "Admin" ? s.name : "",
    phone: s.phone && s.phone !== "-" ? s.phone : "",
    email: s.email || "",
    date: R(),
    guests: "1",
    requests: "",
    insurance: !1
  };
}
function le({ serviceId: s }) {
  const [t, a] = d.useState(null), [i, l] = d.useState(!0), [c, u] = d.useState(""), [m, h] = d.useState(!1), [n, y] = d.useState(re), [O, M] = d.useState({}), [q, F] = d.useState(!1), [j, U] = d.useState(!1), [$, E] = d.useState(null), [V, A] = d.useState("");
  if (d.useEffect(() => {
    let r = !0;
    return E(null), A(""), t?.item.id && n.date && w(`/services/item/${encodeURIComponent(t.item.id)}/availability?date=${encodeURIComponent(n.date)}`).then((o) => {
      r && E(o);
    }).catch((o) => {
      r && A(o.message);
    }), () => {
      r = !1;
    };
  }, [t, n.date]), d.useEffect(() => {
    let r = !0;
    const o = s;
    if (!o) {
      l(!1);
      return;
    }
    return Promise.all([w("/services/item/" + encodeURIComponent(o)), w("/auth/me")]).then(([f, v]) => {
      r && (a(f), y((P) => ({ ...P, name: v.name, phone: v.phone, email: v.email })));
    }).catch((f) => {
      r && u(f.message);
    }).finally(() => {
      r && l(!1);
    }), () => {
      r = !1;
    };
  }, [s]), d.useEffect(() => {
    if (!j) return;
    const r = setTimeout(() => {
      window.location.href = "my-trips.html";
    }, 1400);
    return () => clearTimeout(r);
  }, [j]), i) return /* @__PURE__ */ e.jsx("p", { children: "Loading booking…" });
  if (!t || !t.item)
    return /* @__PURE__ */ e.jsxs("div", { className: "ew-react ew-booking-empty", children: [
      /* @__PURE__ */ e.jsx("h2", { children: c || "No booking selected" }),
      /* @__PURE__ */ e.jsx("p", { children: "Choose a flight, hotel, package or other option first, then come back here to book it." }),
      /* @__PURE__ */ e.jsx("a", { className: "btn", href: "packages.html", children: "Browse packages" })
    ] });
  const x = t.service || "packages", N = t.item, _ = p[x] || p.packages, k = se(n, R()), C = ee(x, N, n.guests, n.insurance), L = {};
  Object.keys(k).forEach((r) => {
    (q || O[r]) && (L[r] = k[r]);
  });
  function H(r) {
    const { name: o, type: f, value: v, checked: P } = r.target;
    y((Q) => ({ ...Q, [o]: f === "checkbox" ? P : v }));
  }
  function Y(r) {
    const { name: o } = r.target;
    M((f) => ({ ...f, [o]: !0 }));
  }
  async function z(r) {
    if (r.preventDefault(), !(j || m)) {
      if (F(!0), Object.keys(k).length > 0) {
        const o = Object.keys(k)[0];
        document.getElementById(`bk-${o}`)?.focus();
        return;
      }
      h(!0), u("");
      try {
        await w("/bookings", "POST", { ...n, serviceId: N.id, guests: C.travellers }), U(!0);
      } catch (o) {
        u(o.message);
      } finally {
        h(!1);
      }
    }
  }
  return /* @__PURE__ */ e.jsxs("div", { className: "ew-react booking-layout", children: [
    /* @__PURE__ */ e.jsxs("section", { className: "booking-card", children: [
      /* @__PURE__ */ e.jsx(ae, { service: x, item: N }),
      /* @__PURE__ */ e.jsx("div", { className: "perforation" }),
      c && /* @__PURE__ */ e.jsx("p", { role: "alert", className: "ew-error", children: c }),
      V && /* @__PURE__ */ e.jsx("p", { role: "status", children: "Availability preview unavailable. Final capacity is checked at checkout." }),
      $ && /* @__PURE__ */ e.jsxs("p", { role: "status", children: [
        "Demo availability: ",
        $.remaining,
        " ",
        x === "hotels" || x === "cabs" ? "booking units" : "traveller places",
        " remaining. Confirmed at checkout."
      ] }),
      /* @__PURE__ */ e.jsx(
        te,
        {
          values: n,
          errors: k,
          visibleErrors: L,
          saving: j || m,
          backHref: _.back,
          onChange: H,
          onBlur: Y,
          onSubmit: z
        }
      )
    ] }),
    /* @__PURE__ */ e.jsx(ne, { service: x, item: N, pricing: C, withInsurance: n.insurance }),
    j && /* @__PURE__ */ e.jsx("div", { className: "booking-success show", children: /* @__PURE__ */ e.jsxs("div", { className: "success-panel", role: "status", "aria-live": "polite", children: [
      /* @__PURE__ */ e.jsx("div", { className: "success-check", children: "✓" }),
      /* @__PURE__ */ e.jsx("h2", { children: "Booking saved" }),
      /* @__PURE__ */ e.jsx("p", { children: "Saved to your MySQL booking history. Opening your trips…" })
    ] }) })
  ] });
}
function I() {
  const { id: s } = K(), t = s || new URLSearchParams(window.location.search).get("id");
  return /* @__PURE__ */ e.jsx(le, { serviceId: t }, t || "empty");
}
function de() {
  return /* @__PURE__ */ e.jsx(W, { children: /* @__PURE__ */ e.jsx(X, { children: /* @__PURE__ */ e.jsxs(S, { path: "/", element: /* @__PURE__ */ e.jsx(J, {}), children: [
    /* @__PURE__ */ e.jsx(S, { index: !0, element: /* @__PURE__ */ e.jsx(I, {}) }),
    /* @__PURE__ */ e.jsx(S, { path: "booking/:id", element: /* @__PURE__ */ e.jsx(I, {}) }),
    /* @__PURE__ */ e.jsx(S, { path: "*", element: /* @__PURE__ */ e.jsxs("div", { className: "empty", children: [
      /* @__PURE__ */ e.jsx("h2", { children: "Booking route not found" }),
      /* @__PURE__ */ e.jsx(G, { to: "/", children: "Return to booking" }),
      /* @__PURE__ */ e.jsx("p", { children: /* @__PURE__ */ e.jsx("a", { href: "packages.html", children: "Browse packages" }) })
    ] }) })
  ] }) }) });
}
export {
  de as default
};
