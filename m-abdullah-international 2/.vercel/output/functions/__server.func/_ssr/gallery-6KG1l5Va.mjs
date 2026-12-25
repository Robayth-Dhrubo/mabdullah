import { o as useT, r as useLocalPath } from "./i18n-C_OfvFpK.mjs";
import { y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { n as galleryLoader } from "./page-loaders-C89xkStj.mjs";
import { t as useSiteSettings } from "./use-settings-B-1yVTnV.mjs";
import { t as PageShell } from "./page-shell-DXI6ZihS.mjs";
import { n as Section } from "./section-Dm9aeojv.mjs";
import { t as usePageData } from "./page-data-BVfwJpHo.mjs";
import { t as EmptySection } from "./empty-section-C1R2ugDL.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/gallery-6KG1l5Va.js
var import_jsx_runtime = require_jsx_runtime();
var Route = createFileRoute("/gallery")({
	loader: galleryLoader,
	head: () => ({ meta: [{ title: "Photo & Video Gallery — M Abdullah International" }, {
		name: "description",
		content: "Approved photographs and videos of the offices, the training centre, recruitment activity and company events."
	}] }),
	component: GalleryPage
});
function GalleryPage() {
	const localPath = useLocalPath();
	const t = useT();
	const assets = usePageData();
	const { destinations } = useSiteSettings();
	const places = assets.length ? [] : destinations.filter((c) => c.active && !c.isTarget && c.img);
	const groups = Array.from(new Set(assets.map((a) => a.category)));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageShell, {
		breadcrumb: "Home / Gallery",
		eyebrow: "Gallery",
		title: "Photo and video gallery",
		intro: "Explore recruitment, training and life at our offices.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, { children: [
			places.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mb-2 font-display text-2xl font-semibold",
					children: t("Destination gallery")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mb-7 text-sm text-muted-foreground",
					children: t("The countries we work in. Select a photo to explore the country.")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
					children: places.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: localPath("/countries/" + c.slug),
						className: "group overflow-hidden rounded-2xl border bg-card",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: c.img,
							alt: "",
							className: "aspect-[4/3] w-full object-cover transition-transform group-hover:scale-105",
							loading: "lazy"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block p-5 font-semibold text-primary",
							children: t(c.name)
						})]
					}, c.slug))
				})
			] }),
			!assets.length && !places.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptySection, {
				title: "No gallery items yet",
				body: "Explore the trades and facilities at our training centre.",
				href: localPath("/training"),
				label: "Training center"
			}),
			groups.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mb-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mb-6 text-2xl font-semibold capitalize",
					children: t(category.replaceAll("_", " "))
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
					children: assets.filter((a) => a.category === category).map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
						className: "overflow-hidden rounded-2xl border bg-card",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: a.videoUrl || a.url,
							target: "_blank",
							rel: "noopener noreferrer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: a.url,
								alt: t(a.alt),
								className: "aspect-[4/3] w-full object-cover",
								loading: "lazy"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
							className: "p-5 text-sm",
							children: [t(a.caption || a.alt), a.videoUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: a.videoUrl,
								className: "mt-3 block font-semibold text-primary underline",
								target: "_blank",
								rel: "noopener noreferrer",
								children: t("Watch video")
							})]
						})]
					}, a.id))
				})]
			}, category))
		] })
	});
}
//#endregion
export { Route as n, GalleryPage as t };
