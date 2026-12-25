import { o as useT } from "./i18n-C_OfvFpK.mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { K as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { r as SiteLink } from "./site-header-DbUrehRL.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/empty-section-C1R2ugDL.js
var import_jsx_runtime = require_jsx_runtime();
function EmptySection({ title, body, href = "/contact", label = "Contact the office" }) {
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border bg-secondary/50 p-7 md:p-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl font-semibold text-ink",
				children: t(title)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-2xl leading-relaxed text-muted-foreground",
				children: t(body)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLink, {
				to: href,
				className: "mt-5 inline-flex items-center gap-2 font-semibold text-primary hover:underline",
				children: [t(label), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4" })]
			})
		]
	});
}
//#endregion
export { EmptySection as t };
