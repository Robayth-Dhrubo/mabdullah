import { i as __toESM } from "./_runtime.mjs";
import { d as saveLanguage, r as direction } from "./_ssr/language-GJ7Ijbtb.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { t as LocaleProvider } from "./_ssr/i18n-C_OfvFpK.mjs";
import { _ as Outlet } from "./_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { n as TranslationNotice } from "./_ssr/language-picker-j4PQV0qS.mjs";
import { t as Route } from "./_locale-CTYtmW_g.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_locale-Dxfh_5Gz.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function LocaleLayout() {
	const { language } = Route.useRouteContext();
	const dictionary = Route.useLoaderData();
	(0, import_react.useEffect)(() => {
		if (language === "en") saveLanguage("en");
	}, [language]);
	if (language === "en") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LocaleProvider, {
		locale: language,
		dictionary,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			dir: direction(language),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TranslationNotice, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})]
		})
	}, language);
}
//#endregion
export { LocaleLayout as component };
