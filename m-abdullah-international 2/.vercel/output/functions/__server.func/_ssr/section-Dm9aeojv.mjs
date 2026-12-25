import { o as useT } from "./i18n-C_OfvFpK.mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/section-Dm9aeojv.js
var import_jsx_runtime = require_jsx_runtime();
/** Eyebrow, heading and optional intro, used at the top of a page section. */
function SectionHead({ eyebrow, title, intro, light = false }) {
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "max-w-3xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: `eyebrow mb-4 ${light ? "text-cyan" : "text-primary"}`,
				children: eyebrow ? t(eyebrow) : eyebrow
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: `font-display text-3xl font-semibold leading-tight sm:text-4xl ${light ? "!text-ink-foreground" : "text-ink"}`,
				children: title ? t(title) : title
			}),
			intro ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: `mt-5 text-lg leading-relaxed ${light ? "text-ink-foreground/70" : "text-muted-foreground"}`,
				children: intro ? t(intro) : intro
			}) : null
		]
	});
}
/** The banded note used across the designs. */
function NoteBand({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-start gap-3 rounded-2xl border border-border bg-secondary/70 px-5 py-4 text-sm leading-relaxed text-ink",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children })]
	});
}
/** A plain content section with consistent vertical rhythm. */
function Section({ children, tone = "default", id }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id,
		className: `py-8 sm:py-12 lg:py-16 ${tone === "ink" ? "bg-ink" : tone === "surface" ? "bg-secondary/50" : "bg-background"}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "container-x",
			children
		})
	});
}
//#endregion
export { Section as n, SectionHead as r, NoteBand as t };
