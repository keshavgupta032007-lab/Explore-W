import { r as a, a as x, j as t } from "./main-D2PsSDyW.js";
function E(r) {
  const l = {}, o = r.name.trim(), c = r.email.trim(), d = r.phone.trim();
  return (o.length < 2 || o.length > 100 || !new RegExp("^\\p{L}[\\p{L}\\p{M} .'-]+$", "u").test(o)) && (l.name = "Enter a valid full name (2–100 characters)."), (c.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c)) && (l.email = "Enter a valid email address."), (d.length > 30 || !/^\+?[\d\s()-]+$/.test(d) || !/^\d{7,15}$/.test(d.replace(/\D/g, ""))) && (l.phone = "Enter a valid phone number (7–15 digits)."), l;
}
const F = { name: "", email: "", phone: "" }, O = [["name", "Full name", "text", "name", 100], ["email", "Email address", "email", "email", 254], ["phone", "Phone number", "tel", "tel", 30]];
function $() {
  const [r, l] = a.useState(F), [o, c] = a.useState(!0), [d, j] = a.useState(!1), [P, L] = a.useState(0), [i, m] = a.useState(!1), [w, v] = a.useState(!1), [y, p] = a.useState(""), [N, n] = a.useState(""), S = a.useRef(null);
  a.useEffect(() => {
    let e = !0;
    return c(!0), j(!1), n(""), x("/profile").then((s) => {
      e && l({ name: s.name ?? "", email: s.email ?? "", phone: s.phone ?? "" });
    }).catch((s) => {
      e && (n(s.message), j(!0));
    }).finally(() => {
      e && c(!1);
    }), () => {
      e = !1;
    };
  }, [P]);
  const h = w ? E(r) : {};
  async function M(e) {
    if (e.preventDefault(), i) return;
    v(!0), p(""), n("");
    const s = Object.keys(E(r))[0];
    if (s) {
      S.current?.elements.namedItem(s)?.focus();
      return;
    }
    m(!0);
    try {
      const u = Object.fromEntries(Object.entries(r).map(([g, b]) => [g, b.trim()])), f = await x("/profile", "PUT", u);
      l({ name: f.name, email: f.email, phone: f.phone }), v(!1), p("Profile updated.");
    } catch (u) {
      n(u.message);
    } finally {
      m(!1);
    }
  }
  async function k() {
    if (!i) {
      m(!0), n(""), p("");
      try {
        await x("/auth/logout", "POST"), sessionStorage.clear(), window.location.replace("login.html");
      } catch (e) {
        n(e.message), m(!1);
      }
    }
  }
  return o ? /* @__PURE__ */ t.jsx("p", { role: "status", children: "Loading profile…" }) : /* @__PURE__ */ t.jsxs("section", { className: "profile-content", "aria-label": "Account settings", children: [
    /* @__PURE__ */ t.jsx("p", { className: "profile-intro", children: "Manage your account and traveller contact details." }),
    d ? /* @__PURE__ */ t.jsx("button", { className: "btn", onClick: () => L((e) => e + 1), children: "Retry profile" }) : /* @__PURE__ */ t.jsxs("form", { ref: S, noValidate: !0, onSubmit: M, className: "profile-form", children: [
      O.map(([e, s, u, f, g]) => /* @__PURE__ */ t.jsxs("div", { className: "profile-field", children: [
        /* @__PURE__ */ t.jsx("label", { htmlFor: "profile-" + e, children: s }),
        /* @__PURE__ */ t.jsxs("div", { children: [
          /* @__PURE__ */ t.jsx("input", { id: "profile-" + e, name: e, type: u, autoComplete: f, maxLength: g, required: !0, disabled: i, value: r[e], "aria-invalid": !!h[e], "aria-describedby": h[e] ? "profile-error-" + e : void 0, onChange: (b) => {
            l((C) => ({ ...C, [e]: b.target.value })), p("");
          } }),
          h[e] && /* @__PURE__ */ t.jsx("p", { className: "ew-error", id: "profile-error-" + e, role: "alert", children: h[e] })
        ] })
      ] }, e)),
      /* @__PURE__ */ t.jsx("div", { className: "profile-actions", children: /* @__PURE__ */ t.jsx("button", { type: "submit", className: "btn", disabled: i, children: i ? "Saving…" : "Save profile" }) })
    ] }),
    y && /* @__PURE__ */ t.jsx("p", { className: "profile-success", role: "status", children: y }),
    N && /* @__PURE__ */ t.jsx("p", { className: "ew-error", role: "alert", children: N }),
    /* @__PURE__ */ t.jsxs("div", { className: "profile-session", children: [
      /* @__PURE__ */ t.jsx("a", { className: "back", href: "my-trips.html", children: "My trips →" }),
      /* @__PURE__ */ t.jsx("button", { className: "btn profile-logout", type: "button", disabled: i, onClick: k, children: "Log out" })
    ] })
  ] });
}
export {
  $ as default
};
