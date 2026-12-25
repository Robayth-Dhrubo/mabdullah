import { g as leadership, u as departments } from "./site-nav-K9KHstmZ.mjs";
import { a as useLocalized, o as useT } from "./i18n-C_OfvFpK.mjs";
import { y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as PageShell } from "./page-shell-DXI6ZihS.mjs";
import { n as Section, r as SectionHead } from "./section-Dm9aeojv.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/team-BY2LY0Od.js
var import_jsx_runtime = require_jsx_runtime();
var Route = createFileRoute("/team")({
	head: () => ({ meta: [{ title: "Our Team — M Abdullah International" }, {
		name: "description",
		content: "Management, recruitment, documentation and training staff, and our representatives in the destination countries."
	}] }),
	component: TeamPage
});
function TeamPage() {
	const tr = useT();
	const departments$1 = useLocalized(departments);
	const leadership$1 = useLocalized(leadership);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageShell, {
		breadcrumb: "Home / About / Our Team",
		eyebrow: "Our team",
		title: "The people behind the company.",
		intro: "Each person handles a specific part of the process, so candidates and employers know exactly who to contact.",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
			eyebrow: "Management",
			title: "Who runs the company.",
			intro: "The two people responsible for the agency and its overseas operations."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-10 grid gap-6 lg:grid-cols-2",
			children: leadership$1.map((person) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
				className: "flex flex-col overflow-hidden rounded-3xl border bg-card sm:flex-row",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 p-7",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow mb-3 text-primary",
							children: person.role
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-xl font-semibold text-ink",
							children: person.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-relaxed text-muted-foreground",
							children: person.bio
						})
					]
				})
			}, person.name))
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
			tone: "surface",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
				eyebrow: "Departments",
				title: "Who you will deal with.",
				intro: "Recruitment, documentation, accounts, training and our overseas representatives."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10 space-y-10",
				children: departments$1.map((department) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow mb-5 text-muted-foreground",
					children: tr(department.name)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
					children: department.roles.map((role) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
						className: "overflow-hidden rounded-2xl border bg-card transition-shadow hover:shadow-soft",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "p-5",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm font-medium text-primary",
								children: role
							})
						})
					}, role))
				})] }, department.name))
			})]
		})]
	});
}
//#endregion
export { TeamPage as n, Route as t };
