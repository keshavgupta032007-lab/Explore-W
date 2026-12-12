import { r, a as m, j as e } from "./main-D2PsSDyW.js";
import { f as p } from "./format-BBL_xwaG.js";
import { O as v, b as f, L as u, H as N, u as b, R as T, a as o } from "./chunk-Z7SQORRT-DoZF_nQ6.js";
function C() {
  const [a, i] = r.useState([]), [l, n] = r.useState(!0), [t, s] = r.useState(""), [d, j] = r.useState(!1), x = r.useRef(!1), c = r.useCallback(async () => {
    n(!0), s("");
    try {
      i(await m("/bookings"));
    } catch (h) {
      s(h.message);
    } finally {
      n(!1);
    }
  }, []);
  r.useEffect(() => {
    c();
  }, [c]);
  const g = r.useCallback(async (h) => {
    if (!(x.current || !window.confirm("Cancel this booking? This cannot be undone."))) {
      x.current = !0, j(!0), s("");
      try {
        await m("/bookings/" + encodeURIComponent(h) + "/cancel", "PATCH"), await c();
      } catch (y) {
        s(y.message);
      } finally {
        x.current = !1, j(!1);
      }
    }
  }, [c]);
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    t && /* @__PURE__ */ e.jsxs("div", { role: "alert", children: [
      /* @__PURE__ */ e.jsx("p", { children: t }),
      /* @__PURE__ */ e.jsx("button", { className: "ghost-btn", onClick: c, children: "Retry" })
    ] }),
    /* @__PURE__ */ e.jsx(v, { context: { bookings: a, loading: l, error: t, busy: d, cancel: g } })
  ] });
}
function R() {
  const { bookings: a, loading: i, error: l, busy: n, cancel: t } = f();
  return i ? /* @__PURE__ */ e.jsx("p", { role: "status", children: "Loading your trips…" }) : a.length ? /* @__PURE__ */ e.jsx("div", { children: a.map((s) => {
    const d = s.status === "Cancelled";
    return /* @__PURE__ */ e.jsxs("article", { className: "result-card", children: [
      /* @__PURE__ */ e.jsxs("div", { children: [
        /* @__PURE__ */ e.jsx("h3", { children: s.item?.name }),
        /* @__PURE__ */ e.jsxs("p", { className: "meta", children: [
          s.service,
          " • Booking ID: ",
          s.id
        ] }),
        /* @__PURE__ */ e.jsxs("p", { children: [
          "Passenger: ",
          s.name,
          " (",
          s.guests,
          " traveller(s))",
          /* @__PURE__ */ e.jsx("br", {}),
          "Travel date: ",
          s.date,
          /* @__PURE__ */ e.jsx("br", {}),
          "Status: ",
          /* @__PURE__ */ e.jsx("b", { children: s.status }),
          /* @__PURE__ */ e.jsx("br", {}),
          "Demo payment: ",
          s.payment_status
        ] }),
        /* @__PURE__ */ e.jsx(u, { className: "ew-trip-link", to: "trip/" + encodeURIComponent(s.id), children: "View booking details →" })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "price", children: [
        /* @__PURE__ */ e.jsx("strong", { children: p(s.total) }),
        /* @__PURE__ */ e.jsx("button", { type: "button", className: "btn cancel-booking", disabled: d || n, onClick: () => t(s.id), children: d ? "Cancelled" : "Cancel Booking" })
      ] })
    ] }, s.id);
  }) }) : l ? null : /* @__PURE__ */ e.jsxs("div", { className: "empty", children: [
    "No bookings yet. ",
    /* @__PURE__ */ e.jsx("a", { href: "index.html", className: "empty-link", children: "Start exploring →" })
  ] });
}
function k() {
  const { id: a } = b(), { bookings: i, loading: l, error: n } = f();
  if (l) return /* @__PURE__ */ e.jsx("p", { role: "status", children: "Loading trip…" });
  if (n && !i.length) return /* @__PURE__ */ e.jsx("p", { role: "alert", children: n });
  const t = i.find((s) => String(s.id) === a);
  return t ? /* @__PURE__ */ e.jsx("article", { className: "result-card ew-trip-detail", children: /* @__PURE__ */ e.jsxs("div", { children: [
    /* @__PURE__ */ e.jsx("h2", { children: t.item?.name }),
    /* @__PURE__ */ e.jsxs("p", { className: "meta", children: [
      "Booking ID: ",
      t.id
    ] }),
    /* @__PURE__ */ e.jsxs("dl", { className: "ew-trip-fields", children: [
      /* @__PURE__ */ e.jsx("dt", { children: "Passenger" }),
      /* @__PURE__ */ e.jsx("dd", { children: t.name }),
      /* @__PURE__ */ e.jsx("dt", { children: "Service" }),
      /* @__PURE__ */ e.jsx("dd", { children: t.service }),
      /* @__PURE__ */ e.jsx("dt", { children: "Travel date" }),
      /* @__PURE__ */ e.jsx("dd", { children: t.date }),
      /* @__PURE__ */ e.jsx("dt", { children: "Travellers" }),
      /* @__PURE__ */ e.jsx("dd", { children: t.guests }),
      /* @__PURE__ */ e.jsx("dt", { children: "Status" }),
      /* @__PURE__ */ e.jsx("dd", { children: t.status }),
      /* @__PURE__ */ e.jsx("dt", { children: "Demo payment" }),
      /* @__PURE__ */ e.jsx("dd", { children: t.payment_status }),
      /* @__PURE__ */ e.jsx("dt", { children: "Total" }),
      /* @__PURE__ */ e.jsx("dd", { children: p(t.total) })
    ] }),
    /* @__PURE__ */ e.jsx(u, { to: "/", className: "ghost-btn", children: "← All trips" })
  ] }) }) : /* @__PURE__ */ e.jsxs("div", { className: "empty", children: [
    /* @__PURE__ */ e.jsx("p", { children: "Booking not found in your account." }),
    /* @__PURE__ */ e.jsx(u, { to: "/", children: "← All trips" })
  ] });
}
function w() {
  return /* @__PURE__ */ e.jsx(T, { children: /* @__PURE__ */ e.jsxs(o, { path: "/", element: /* @__PURE__ */ e.jsx(C, {}), children: [
    /* @__PURE__ */ e.jsx(o, { index: !0, element: /* @__PURE__ */ e.jsx(R, {}) }),
    /* @__PURE__ */ e.jsx(o, { path: "trip/:id", element: /* @__PURE__ */ e.jsx(k, {}) }),
    /* @__PURE__ */ e.jsx(o, { path: "*", element: /* @__PURE__ */ e.jsxs("div", { className: "empty", children: [
      /* @__PURE__ */ e.jsx("h2", { children: "Trip page not found" }),
      /* @__PURE__ */ e.jsx(u, { to: "/", children: "← All trips" })
    ] }) })
  ] }) });
}
function P() {
  return /* @__PURE__ */ e.jsx(N, { children: /* @__PURE__ */ e.jsx(w, {}) });
}
export {
  k as TripDetail,
  w as TripRouteTree,
  P as default
};
