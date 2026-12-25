import { i as __toESM } from "../_runtime.mjs";
import { O as steps, f as faqs } from "./site-nav-K9KHstmZ.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { a as useLocalized, o as useT, r as useLocalPath } from "./i18n-C_OfvFpK.mjs";
import { y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Trigger2, h as require_jsx_runtime, i as Root2, n as Header, r as Item, t as Content2 } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { B as ChevronDown, K as ArrowUpRight, l as ShieldAlert } from "../_libs/lucide-react.mjs";
import { t as cn } from "./utils-BYq9y-mj.mjs";
import { t as PageShell } from "./page-shell-DXI6ZihS.mjs";
import { n as Section, r as SectionHead, t as NoteBand } from "./section-Dm9aeojv.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/process-BeLyYafw.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Accordion = Root2;
var AccordionItem = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Item, {
	ref,
	className: cn("border-b", className),
	...props
}));
AccordionItem.displayName = "AccordionItem";
var AccordionTrigger = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {
	className: "flex",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Trigger2, {
		ref,
		className: cn("flex flex-1 items-center justify-between py-4 text-sm font-medium cursor-pointer transition-all hover:underline text-left [&[data-state=open]>svg]:rotate-180", className),
		...props,
		children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" })]
	})
}));
AccordionTrigger.displayName = Trigger2.displayName;
var AccordionContent = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2, {
	ref,
	className: "overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("pb-4 pt-0", className),
		children
	})
}));
AccordionContent.displayName = Content2.displayName;
var Route = createFileRoute("/process")({
	head: () => ({ meta: [{ title: "Recruitment Process & FAQs — M Abdullah International" }, {
		name: "description",
		content: "How overseas recruitment works with us, step by step, and answers to the questions candidates ask most."
	}] }),
	component: ProcessPage
});
function ProcessPage() {
	const localPath = useLocalPath();
	const tr = useT();
	const faqs$1 = useLocalized(faqs);
	const steps$1 = useLocalized(steps);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageShell, {
		breadcrumb: "Home / Recruitment process",
		eyebrow: "How it works",
		title: "From the circular to the airport.",
		intro: "The exact route depends on the job, the employer and the destination. This is the shape of it, so you know what is coming and what should never be asked of you.",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
				eyebrow: "The steps",
				title: "Seven stages."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-10 space-y-4",
				children: steps$1.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex gap-5 rounded-2xl border bg-card p-6 sm:gap-7 sm:p-7",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary font-display text-lg font-semibold text-primary",
						children: index + 1
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-lg font-semibold text-ink",
						children: step.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm leading-relaxed text-muted-foreground",
						children: step.body
					})] })]
				}, step.title))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
				tone: "ink",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-6 sm:flex-row sm:items-start",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, {
						className: "h-9 w-9 shrink-0 text-brand",
						strokeWidth: 1.5
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl font-semibold !text-ink-foreground sm:text-3xl",
							children: tr("Protect yourself")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 max-w-2xl text-base leading-relaxed text-ink-foreground/75",
							children: tr("Every circular we recruit for is published on this website under licence RL No. 2205. If you are shown a circular in our name that is not listed here, or you are asked to pay someone outside our offices, stop and call us first. Ask for a receipt for every payment, and never hand over your passport to anyone who is not processing your visa.")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: localPath("/contact"),
							className: "mt-6 inline-flex items-center gap-2 font-semibold text-brand hover:underline",
							children: [
								tr("Verified office contacts"),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4" })
							]
						})
					] })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
					eyebrow: "Questions",
					title: "What candidates ask us most."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Accordion, {
					type: "single",
					collapsible: true,
					className: "mt-8 max-w-3xl",
					children: faqs$1.map((faq) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionItem, {
						value: faq.q,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionTrigger, {
							className: "text-left font-display text-base font-semibold text-ink",
							children: faq.q
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionContent, {
							className: "text-sm leading-relaxed text-muted-foreground",
							children: faq.a
						})]
					}, faq.q))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 max-w-3xl",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NoteBand, { children: tr("Confirm fees directly with the office and request an official receipt for each payment.") })
				})
			] })
		]
	});
}
//#endregion
export { Route as n, ProcessPage as t };
