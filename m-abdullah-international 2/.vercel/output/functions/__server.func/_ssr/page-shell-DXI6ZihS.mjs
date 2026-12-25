import { o as useT, r as useLocalPath } from "./i18n-C_OfvFpK.mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { n as SiteHeader, t as SiteFooter } from "./site-header-DbUrehRL.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/page-shell-DXI6ZihS.js
var import_jsx_runtime = require_jsx_runtime();
/** Shared public page introduction and content. */
function PageShell({ eyebrow, title, translateTitle = true, intro, breadcrumb, children }) {
	const t = useT();
	const localPath = useLocalPath();
	const crumbs = breadcrumb?.split(" / ").slice(1) ?? [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen flex-col bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "page-intro relative isolate overflow-hidden bg-ink pb-7 pt-4 sm:pb-10 sm:pt-7 lg:pb-12",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container-x space-y-3",
					children: [
						crumbs.length > 0 && crumbs.at(-1)?.toLowerCase() !== eyebrow?.toLowerCase() && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "hidden text-sm text-ink-foreground/85 sm:block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: localPath("/"),
								className: "hover:underline hover:text-cyan",
								children: t("Home")
							}), crumbs.map((label, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								"aria-hidden": true,
								className: "mx-2 text-cyan/70",
								children: "/"
							}), index < crumbs.length - 1 && label === "About" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: localPath("/about"),
								className: "hover:underline hover:text-cyan",
								children: t(label)
							}) : t(label)] }, label))]
						}),
						eyebrow && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow text-cyan",
							children: t(eyebrow)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "max-w-3xl text-balance font-display text-3xl font-semibold leading-tight text-ink-foreground sm:text-4xl lg:text-5xl",
							children: translateTitle ? t(title) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("bdi", {
								translate: "no",
								children: title
							})
						}),
						intro && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "max-w-2xl text-base leading-relaxed text-ink-foreground/90",
							children: t(intro)
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "flex-1",
				children
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
//#endregion
export { PageShell as t };
