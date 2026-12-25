import { i as isLocale } from "./_ssr/language-GJ7Ijbtb.mjs";
import { Q as notFound, v as lazyRouteComponent, y as createFileRoute } from "./_libs/@tanstack/react-router+[...].mjs";
import { t as localizedHead } from "./_ssr/locale-meta-BCPRWkJU.mjs";
import { t as getDictionary } from "./_ssr/i18n-yliNoH-j.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_locale-CTYtmW_g.js
var $$splitComponentImporter = () => import("./_locale-Dxfh_5Gz.mjs");
var Route = createFileRoute("/$locale")({
	beforeLoad: ({ params }) => {
		if (!isLocale(params.locale) || params.locale === "ar" || params.locale === "bn") throw notFound();
		return { language: params.locale };
	},
	loader: ({ context }) => context.language === "en" ? {} : getDictionary({ data: { locale: context.language } }),
	head: ({ params, matches, loaderData }) => localizedHead(params.locale, matches.at(-1)?.pathname ?? "/", loaderData, true),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
