import { s as localePath } from "./language-GJ7Ijbtb.mjs";
import { i as useLocale, o as useT, r as useLocalPath } from "./i18n-C_OfvFpK.mjs";
import { y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { m as Quote } from "../_libs/lucide-react.mjs";
import { c as success_storiesLoader } from "./page-loaders-C89xkStj.mjs";
import { t as PageShell } from "./page-shell-DXI6ZihS.mjs";
import { n as Section } from "./section-Dm9aeojv.mjs";
import { t as usePageData } from "./page-data-BVfwJpHo.mjs";
import { t as Flag } from "./flag-DSV2rX0V.mjs";
import { t as EmptySection } from "./empty-section-C1R2ugDL.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/success-stories-CF82PdDs.js
var import_jsx_runtime = require_jsx_runtime();
var Route = createFileRoute("/success-stories")({
	loader: success_storiesLoader,
	head: () => ({ meta: [{ title: "Success Stories — M Abdullah International" }, {
		name: "description",
		content: "Genuine, consented accounts from candidates who trained and went to work abroad through M Abdullah International."
	}] }),
	component: StoriesPage
});
function StoriesPage() {
	const localPath = useLocalPath();
	const tr = useT();
	const locale = useLocale();
	const successStories = usePageData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageShell, {
		breadcrumb: "Home / Success stories",
		eyebrow: "Success stories",
		title: "Candidate experiences abroad",
		intro: "Personal accounts from candidates who have given permission to share their experiences.",
		children: [successStories.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-6 md:grid-cols-2",
			children: successStories.map((story) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "rounded-2xl border bg-card p-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quote, {
						className: "h-7 w-7 text-primary/40",
						strokeWidth: 1.5
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-base leading-relaxed text-ink",
						children: tr(story.story)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex items-center gap-3 border-t pt-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, {
							country: story.country,
							size: 28,
							className: "!ring-border"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-base font-semibold text-ink",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "hover:underline",
								href: localePath("/success-stories/" + encodeURIComponent(story.id), locale),
								children: story.name
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted-foreground",
							children: [
								tr(story.occupation),
								" · ",
								tr(story.country)
							]
						})] })]
					})
				]
			}, story.name))
		}) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptySection, {
			title: "No published stories yet",
			body: "Learn how candidates prepare for interviews, training and departure.",
			href: localPath("/process"),
			label: "Recruitment process"
		}) }), " "]
	});
}
//#endregion
export { StoriesPage as n, Route as t };
