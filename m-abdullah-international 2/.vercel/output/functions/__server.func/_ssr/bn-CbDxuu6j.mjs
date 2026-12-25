import { t as LocaleProvider } from "./i18n-C_OfvFpK.mjs";
import { _ as Outlet } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { n as TranslationNotice } from "./language-picker-j4PQV0qS.mjs";
import { t as Route } from "./bn-e8gixnCs.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/bn-CbDxuu6j.js
var import_jsx_runtime = require_jsx_runtime();
function BanglaLayout() {
	const dictionary = Route.useLoaderData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocaleProvider, {
		locale: "bn",
		dictionary,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "font-bangla",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TranslationNotice, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})]
		})
	});
}
//#endregion
export { BanglaLayout as component };
