import { s as localePath } from "./language-GJ7Ijbtb.mjs";
import { i as useLocale, o as useT } from "./i18n-C_OfvFpK.mjs";
import { Q as notFound, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { l as getStories } from "./public-BDzOXN3F.mjs";
import { t as PageShell } from "./page-shell-DXI6ZihS.mjs";
import { t as usePageData } from "./page-data-BVfwJpHo.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/success-stories_._slug-Dd_9VopD.js
var import_jsx_runtime = require_jsx_runtime();
async function loadStory({ params }) {
	const item = (await getStories()).find((story) => story.id === params.slug);
	if (!item) throw notFound();
	return item;
}
var Route = createFileRoute("/success-stories_/$slug")({
	loader: loadStory,
	head: ({ loaderData }) => ({ meta: [{ title: loaderData ? `${loaderData.name} — M Abdullah International` : "M Abdullah International" }] }),
	component: StoryDetail
});
function StoryDetail() {
	const item = usePageData();
	const locale = useLocale();
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageShell, {
		translateTitle: false,
		title: item.name,
		eyebrow: "Success stories",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "container-x max-w-3xl space-y-6 py-14 text-ink [&_a]:font-semibold [&_a]:text-primary [&_a]:underline [&_h2]:text-xl [&_dt]:font-semibold [&_ul]:list-inside [&_ul]:list-disc",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					t(item.occupation),
					" · ",
					t(item.country)
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "whitespace-pre-line",
					children: t(item.story)
				}),
				item.mediaUrl?.startsWith("https://") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: item.mediaUrl,
					target: "_blank",
					rel: "noopener noreferrer",
					children: t("View photo or video")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: localePath("/success-stories", locale),
					children: t("Back to Success Stories")
				}) })
			]
		})
	});
}
//#endregion
export { StoryDetail as n, loadStory as r, Route as t };
