import { s as localePath } from "./language-GJ7Ijbtb.mjs";
import { i as useLocale, o as useT } from "./i18n-C_OfvFpK.mjs";
import { Q as notFound, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as getCourses } from "./public-BDzOXN3F.mjs";
import { t as PageShell } from "./page-shell-DXI6ZihS.mjs";
import { t as usePageData } from "./page-data-BVfwJpHo.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/training_._slug-DNXtI9c-.js
var import_jsx_runtime = require_jsx_runtime();
async function loadCourse({ params }) {
	const item = (await getCourses()).find((course) => course.slug === params.slug);
	if (!item) throw notFound();
	return item;
}
var Route = createFileRoute("/training_/$slug")({
	loader: loadCourse,
	head: ({ loaderData }) => ({ meta: [{ title: loaderData ? `${loaderData.title} — M Abdullah International` : "M Abdullah International" }] }),
	component: CourseDetail
});
function CourseDetail() {
	const item = usePageData();
	const locale = useLocale();
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageShell, {
		title: item.title,
		eyebrow: "Training",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "container-x max-w-3xl space-y-6 py-14 text-ink [&_a]:font-semibold [&_a]:text-primary [&_a]:underline [&_h2]:text-xl [&_dt]:font-semibold [&_ul]:list-inside [&_ul]:list-disc",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t(item.description) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: item.skills.map((skill) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: t(skill) }, skill)) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", { children: [
					["Eligibility", item.eligibility],
					["Duration", item.duration],
					["Location", item.location],
					["Schedule", item.schedule],
					["Next intake", item.nextIntake],
					["Fees", item.fees],
					["Certificate", item.certificate]
				].map(([label, value]) => value && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: t(label) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: label === "Fees" || label === "Next intake" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("bdi", {
					translate: "no",
					children: value
				}) : t(value) })] }, label)) }),
				item.registration && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t(item.registration) }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: localePath("/contact", locale),
					children: t("Contact the training office")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: localePath("/training", locale),
					children: t("Back to Training")
				}) })
			]
		})
	});
}
//#endregion
export { Route as n, loadCourse as r, CourseDetail as t };
