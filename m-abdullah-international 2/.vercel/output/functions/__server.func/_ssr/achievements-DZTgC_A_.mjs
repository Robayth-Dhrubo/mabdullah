import { C as profile, c as credentials } from "./site-nav-K9KHstmZ.mjs";
import { a as useLocalized, o as useT } from "./i18n-C_OfvFpK.mjs";
import { y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as PageShell } from "./page-shell-DXI6ZihS.mjs";
import { n as Section, r as SectionHead, t as NoteBand } from "./section-Dm9aeojv.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/achievements-DZTgC_A_.js
var import_jsx_runtime = require_jsx_runtime();
var Route = createFileRoute("/achievements")({
	head: () => ({ meta: [{ title: "Achievements — M Abdullah International" }, {
		name: "description",
		content: "Company registration and industry memberships."
	}] }),
	component: AchievementsPage
});
var rawHighlights = [
	{
		value: String(profile.established),
		label: "Year established"
	},
	{
		value: profile.licence,
		label: "Government recruitment licence"
	},
	{
		value: "BAIRA",
		label: "Industry membership"
	},
	{
		value: "Raabed",
		label: "Own technical training centre"
	}
];
function AchievementsPage() {
	const tr = useT();
	const credentials$1 = useLocalized(credentials);
	useLocalized(profile);
	const highlights = useLocalized(rawHighlights);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageShell, {
		breadcrumb: "Home / Achievements",
		eyebrow: "Achievements",
		title: "Our achievements and recognition.",
		intro: "Company registration, recruitment licence and industry memberships.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
				eyebrow: "Credentials",
				title: "Official licences and memberships.",
				intro: "A government-approved manpower recruiting agency since 2016. Every document is published only after the company confirms it is current."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4",
				children: highlights.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border bg-card p-7",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-2xl font-semibold text-ink",
						children: item.value
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted-foreground",
						children: item.label
					})]
				}, item.label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4",
				children: credentials$1.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
					className: "overflow-hidden rounded-2xl border bg-card",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-lg font-semibold text-ink",
								children: tr(item.name)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm font-medium text-primary",
								children: item.detail
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm leading-relaxed text-muted-foreground",
								children: item.issuer
							}),
							item.heldBy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-3 text-xs font-semibold text-ink",
								children: [
									tr("Held by"),
									" ",
									item.heldBy
								]
							}) : null
						]
					})
				}, tr(item.name)))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NoteBand, { children: tr("Certificates are displayed publicly only after the company confirms they are current and approved for publication.") })
			})
		] })
	});
}
//#endregion
export { Route as n, AchievementsPage as t };
