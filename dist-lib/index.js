import { jsx as e, jsxs as t } from "react/jsx-runtime";
import { useId as n } from "react";
// src/components/Button/Button.tsx
function r({ variant: t = "primary", size: n = "medium", loading: r = !1, disabled: i = !1, children: a, className: o = "", type: s = "button", ...c }) {
	let l = [
		"acl-button",
		`acl-button--${t}`,
		`acl-button--${n}`,
		o
	].filter(Boolean).join(" ");
	return /* @__PURE__ */ e("button", {
		...c,
		type: s,
		className: l,
		disabled: i || r,
		"aria-busy": r || void 0,
		children: r ? "Loading..." : a
	});
}
// src/components/Input/Input.tsx
function i({ label: r, error: i, id: a, required: o, ...s }) {
	let c = n(), l = a ?? c, u = `${l}-error`;
	return /* @__PURE__ */ t("div", {
		className: "acl-input-group",
		children: [
			/* @__PURE__ */ t("label", {
				className: "acl-input-label",
				htmlFor: l,
				children: [r, o && /* @__PURE__ */ e("span", {
					"aria-hidden": "true",
					children: " *"
				})]
			}),
			/* @__PURE__ */ e("input", {
				...s,
				id: l,
				required: o,
				"aria-invalid": i ? !0 : void 0,
				"aria-describedby": i ? u : void 0,
				className: "acl-input"
			}),
			i && /* @__PURE__ */ e("p", {
				id: u,
				className: "acl-input-error",
				children: i
			})
		]
	});
}
// src/components/Checkbox/Checkbox.tsx
function a({ label: r, id: i, ...a }) {
	let o = n(), s = i ?? o;
	return /* @__PURE__ */ t("div", {
		className: "acl-checkbox-group",
		children: [/* @__PURE__ */ e("input", {
			...a,
			id: s,
			type: "checkbox",
			className: "acl-checkbox"
		}), /* @__PURE__ */ e("label", {
			htmlFor: s,
			children: r
		})]
	});
}
// src/components/Badge/Badge.tsx
function o({ variant: t = "info", children: n, className: r = "", ...i }) {
	return /* @__PURE__ */ e("span", {
		...i,
		className: `acl-badge acl-badge--${t} ${r}`,
		children: n
	});
}
// src/components/Card/Card.tsx
function s({ title: n, children: r, className: i = "", ...a }) {
	return /* @__PURE__ */ t("section", {
		...a,
		className: `acl-card ${i}`,
		children: [n && /* @__PURE__ */ e("h2", {
			className: "acl-card-title",
			children: n
		}), /* @__PURE__ */ e("div", {
			className: "acl-card-content",
			children: r
		})]
	});
}
export { o as Badge, r as Button, s as Card, a as Checkbox, i as Input };
