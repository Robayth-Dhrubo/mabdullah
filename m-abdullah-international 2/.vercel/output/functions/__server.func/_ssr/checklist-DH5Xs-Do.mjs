import { i as checklist } from "./site-nav-K9KHstmZ.mjs";
import { a as useLocalized, o as useT, r as useLocalPath } from "./i18n-C_OfvFpK.mjs";
import { y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { K as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { t as PageShell } from "./page-shell-DXI6ZihS.mjs";
import { n as Section, r as SectionHead, t as NoteBand } from "./section-Dm9aeojv.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/checklist-DH5Xs-Do.js
var import_jsx_runtime = require_jsx_runtime();
var Route = createFileRoute("/checklist")({
	head: () => ({ meta: [{ title: "Pre-departure Checklist — M Abdullah International" }, {
		name: "description",
		content: "What to carry, what to check before you fly, and what to do on arrival at your destination."
	}] }),
	component: ChecklistPage
});
function ChecklistPage() {
	const localPath = useLocalPath();
	const tr = useT();
	const checklist$1 = useLocalized(checklist);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageShell, {
		breadcrumb: "Home / Pre-departure checklist",
		eyebrow: "Before you fly",
		title: "Leave nothing to sort out at the airport.",
		intro: "Work through this before departure day. Your employer and your destination may require more — this is the floor, not the ceiling.",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-14",
			children: checklist$1.map((group, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
				eyebrow: `Part ${index + 1}`,
				title: group.name
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-8 space-y-3",
				children: group.items.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-start gap-4 rounded-2xl border bg-card px-6 py-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "checkbox",
						"aria-label": item,
						className: "mt-0.5 size-5 shrink-0 cursor-pointer accent-primary"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-base leading-relaxed text-ink",
						children: item
					})]
				}, item))
			})] }, group.name))
		}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			tone: "surface",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-3xl space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NoteBand, { children: tr("General guidance. The requirements of your destination and of your employer always come first — the recruitment office will tell you what applies to your contract.") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: localPath("/contact"),
					className: "inline-flex items-center gap-2 font-semibold text-primary hover:underline",
					children: [
						tr("Ask the office about your departure"),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4" })
					]
				})]
			})
		})]
	});
}
//#endregion
export { Route as n, ChecklistPage as t };
