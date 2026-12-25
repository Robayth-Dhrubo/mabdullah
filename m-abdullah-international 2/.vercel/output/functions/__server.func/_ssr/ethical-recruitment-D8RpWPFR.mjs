import { a as commitments } from "./site-nav-K9KHstmZ.mjs";
import { a as useLocalized, o as useT, r as useLocalPath } from "./i18n-C_OfvFpK.mjs";
import { y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { K as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { t as PageShell } from "./page-shell-DXI6ZihS.mjs";
import { n as Section, r as SectionHead } from "./section-Dm9aeojv.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ethical-recruitment-D8RpWPFR.js
var import_jsx_runtime = require_jsx_runtime();
var Route = createFileRoute("/ethical-recruitment")({
	head: () => ({ meta: [{ title: "Ethical Recruitment — M Abdullah International" }, {
		name: "description",
		content: "Our commitments on fees, contracts, passports and documentation — what candidates and employers can hold us to."
	}] }),
	component: EthicalPage
});
function EthicalPage() {
	const localPath = useLocalPath();
	const tr = useT();
	const commitments$1 = useLocalized(commitments);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageShell, {
		breadcrumb: "Home / Ethical recruitment",
		eyebrow: "Ethical recruitment",
		title: "What we will not do, in writing.",
		intro: "Most of what goes wrong in overseas recruitment goes wrong in the same few ways. These are our commitments on each of them — written so a candidate or an employer can hold us to them.",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-5 md:grid-cols-2",
			children: commitments$1.map((commitment, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "rounded-2xl border bg-card p-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-sm text-primary",
						children: String(index + 1).padStart(2, "0")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-3 font-display text-xl font-semibold text-ink",
						children: commitment.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm leading-relaxed text-muted-foreground",
						children: commitment.body
					})
				]
			}, commitment.title))
		}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			tone: "ink",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-3xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
						light: true,
						eyebrow: "If we fall short",
						title: "Tell us, and tell us in writing."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 text-base leading-relaxed text-ink-foreground/75",
						children: tr("If a candidate has been charged something they should not have been, sent on terms they did not agree to, or left without an answer, the office wants to know. Write to us or call, and keep a copy of what you send. A complaint we never hear is one we cannot fix.")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: localPath("/contact"),
						className: "mt-7 inline-flex items-center gap-2 font-semibold text-brand hover:underline",
						children: [
							tr("Office contacts"),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4" })
						]
					})
				]
			})
		})]
	});
}
//#endregion
export { Route as n, EthicalPage as t };
