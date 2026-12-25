import { i as isLocale } from "./language-GJ7Ijbtb.mjs";
import { v as lazyRouteComponent, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as getTranslationStatus } from "./i18n-yliNoH-j.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.translations-ChVYuwxq.js
var $$splitComponentImporter = () => import("./admin.translations-C638ucpA.mjs");
var Route = createFileRoute("/admin/translations")({
	validateSearch: (raw) => ({ locale: isLocale(raw["locale"]) ? raw["locale"] : "bn" }),
	loaderDeps: ({ search }) => ({ locale: search.locale ?? "bn" }),
	loader: ({ deps }) => getTranslationStatus({ data: deps }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
