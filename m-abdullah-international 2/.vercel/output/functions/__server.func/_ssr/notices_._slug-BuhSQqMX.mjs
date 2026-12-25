import { s as localePath } from "./language-GJ7Ijbtb.mjs";
import { i as useLocale, o as useT } from "./i18n-C_OfvFpK.mjs";
import { Q as notFound, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { s as getNotices } from "./public-BDzOXN3F.mjs";
import { t as PageShell } from "./page-shell-DXI6ZihS.mjs";
import { t as usePageData } from "./page-data-BVfwJpHo.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/notices_._slug-BuhSQqMX.js
var import_jsx_runtime = require_jsx_runtime();
async function loadNotice({ params }) {
	const item = (await getNotices()).find((notice) => notice.id === params.slug);
	if (!item) throw notFound();
	return { item };
}
var Route = createFileRoute("/notices_/$slug")({
	loader: loadNotice,
	head: ({ loaderData }) => ({ meta: [{ title: loaderData ? `${loaderData.item.title} — M Abdullah International` : "M Abdullah International" }] }),
	component: NoticeDetail
});
function NoticeDetail() {
	const { item } = usePageData();
	const locale = useLocale();
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageShell, {
		title: item.title,
		eyebrow: item.kind,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "container-x max-w-3xl space-y-6 py-14 text-ink [&_a]:font-semibold [&_a]:text-primary [&_a]:underline [&_h2]:text-xl [&_dt]:font-semibold [&_ul]:list-inside [&_ul]:list-disc",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("bdi", { children: item.publishedOn }),
					" ·",
					" ",
					t(item.country ?? "All destinations")
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "whitespace-pre-line",
					children: t(item.body)
				}),
				item.relatedJob && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: localePath("/jobs/" + item.relatedJob.slug, locale),
					children: t(item.relatedJob.label)
				}),
				item.attachmentUrl?.startsWith("https://") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					className: "block",
					href: item.attachmentUrl,
					target: "_blank",
					rel: "noopener noreferrer",
					children: t("View original notice")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: localePath("/notices", locale),
					children: t("Back to Notices")
				}) })
			]
		})
	});
}
//#endregion
export { Route as n, loadNotice as r, NoticeDetail as t };
