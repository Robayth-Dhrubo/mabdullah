import { a as useLocalized, o as useT, r as useLocalPath } from "./i18n-C_OfvFpK.mjs";
import { y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { K as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { t as useSiteSettings } from "./use-settings-B-1yVTnV.mjs";
import { t as PageShell } from "./page-shell-DXI6ZihS.mjs";
import { n as Section, r as SectionHead, t as NoteBand } from "./section-Dm9aeojv.mjs";
import { n as services } from "./services-B16O8BxD.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/services-BiE1cjx2.js
var import_jsx_runtime = require_jsx_runtime();
var Route = createFileRoute("/services")({
	head: () => ({ meta: [{ title: "Recruitment Services — M Abdullah International" }, {
		name: "description",
		content: "Overseas manpower recruitment, candidate sourcing, screening, interview coordination, documentation guidance and pre-departure support."
	}] }),
	component: ServicesPage
});
function ServicesPage() {
	const localPath = useLocalPath();
	const tr = useT();
	const services$1 = useLocalized(services);
	const workerCategories = useLocalized(useSiteSettings().trades);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageShell, {
		breadcrumb: "Home / Services",
		eyebrow: "What we do",
		title: "Overseas manpower recruitment, end to end.",
		intro: "We connect Bangladeshi candidates with employers abroad who need skilled, semi-skilled and non-skilled workers — and we stay with both sides through the whole process.",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
				eyebrow: "Our services",
				title: "Eight services, one recruitment desk.",
				intro: "Employers deal with one team from the demand letter to departure. Candidates deal with the same team from registration to arrival."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10 grid gap-5 md:grid-cols-2",
				children: services$1.map((service, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-2xl border bg-card p-7",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-sm text-primary",
							children: String(index + 1).padStart(2, "0")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-3 font-display text-xl font-semibold text-ink",
							children: service.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-relaxed text-muted-foreground",
							children: service.body
						})
					]
				}, service.title))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
				tone: "surface",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
					eyebrow: "Worker categories",
					title: "The trades we recruit for.",
					intro: "Taken from our company profile. A trade listed here is one we source for — it does not mean a vacancy is open today."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3",
					children: workerCategories.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-2xl border bg-card p-7",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg font-semibold text-ink",
							children: tr(category.name)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-4 space-y-2",
							children: category.roles.map((role) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-start gap-2.5 text-sm text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" }), role]
							}, role))
						})]
					}, tr(category.name)))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NoteBand, { children: tr("Recruitment capacity changes with employer demand and with government approvals. Before advertising a particular position, check the job circulars page — that is the only place a live vacancy appears.") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 flex flex-wrap gap-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: localPath("/jobs"),
					className: "inline-flex items-center gap-2 font-semibold text-primary hover:underline",
					children: [
						tr("Current job circulars"),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4" })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: localPath("/for-employers"),
					className: "inline-flex items-center gap-2 font-semibold text-primary hover:underline",
					children: [
						tr("Hiring from Bangladesh?"),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4" })
					]
				})]
			})] })
		]
	});
}
//#endregion
export { ServicesPage as n, Route as t };
