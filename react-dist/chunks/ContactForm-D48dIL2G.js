import { r as m, j as e, a as w } from "./main-D2PsSDyW.js";
import { u as v, T as N } from "./useToast-B2vMBLwL.js";
const f = { name: "", email: "", message: "" };
function S(t) {
  const s = {};
  (!t.name.trim() || t.name.trim().length > 100) && (s.name = "Please enter your name.");
  const n = t.email.trim();
  return n ? (n.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(n)) && (s.email = "Enter a valid email, e.g. you@example.com.") : s.email = "Please enter your email address.", (!t.message.trim() || t.message.trim().length > 5e3) && (s.message = "Please write a message."), s;
}
function P() {
  const [t, s] = m.useState(f), [n, c] = m.useState(!1), [h, d] = m.useState(!1), { message: p, visible: x, showToast: u } = v(2500), g = S(t);
  function b(a) {
    const { name: l, value: o } = a.target;
    s((y) => ({ ...y, [l]: o }));
  }
  async function j(a) {
    a.preventDefault(), d(!0);
    const l = Object.keys(g)[0];
    if (l) {
      document.getElementById(`contact-${l}`)?.focus();
      return;
    }
    if (!n) {
      c(!0);
      try {
        await w("/contact", "POST", t), u("Message sent — we’ll reply soon."), s(f), d(!1);
      } catch (o) {
        u(o.message);
      } finally {
        c(!1);
      }
    }
  }
  const r = h ? g : {}, i = (a) => ({
    id: `contact-${a}`,
    name: a,
    value: t[a],
    onChange: b,
    "aria-invalid": r[a] ? "true" : "false",
    "aria-describedby": r[a] ? `contact-${a}-error` : void 0
  });
  return /* @__PURE__ */ e.jsxs(e.Fragment, { children: [
    /* @__PURE__ */ e.jsxs("form", { id: "contact", noValidate: !0, onSubmit: j, children: [
      /* @__PURE__ */ e.jsxs("div", { className: "ew-contact-field", children: [
        /* @__PURE__ */ e.jsx("input", { ...i("name"), placeholder: "Name", maxLength: 100, autoComplete: "name", "aria-label": "Name" }),
        r.name && /* @__PURE__ */ e.jsx("p", { className: "ew-error", id: "contact-name-error", role: "alert", children: r.name })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "ew-contact-field", children: [
        /* @__PURE__ */ e.jsx("input", { ...i("email"), type: "email", placeholder: "Email", maxLength: 254, autoComplete: "email", "aria-label": "Email" }),
        r.email && /* @__PURE__ */ e.jsx("p", { className: "ew-error", id: "contact-email-error", role: "alert", children: r.email })
      ] }),
      /* @__PURE__ */ e.jsxs("div", { className: "ew-contact-field", children: [
        /* @__PURE__ */ e.jsx("textarea", { ...i("message"), placeholder: "Message", maxLength: 5e3, "aria-label": "Message" }),
        r.message && /* @__PURE__ */ e.jsx("p", { className: "ew-error", id: "contact-message-error", role: "alert", children: r.message })
      ] }),
      /* @__PURE__ */ e.jsx("button", { className: "btn", type: "submit", disabled: n, children: "Send message" })
    ] }),
    /* @__PURE__ */ e.jsx(N, { message: p, visible: x })
  ] });
}
export {
  P as default
};
