import { v as lazyRouteComponent, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as localizedHead } from "./locale-meta-BCPRWkJU.mjs";
import { t as getDictionary } from "./i18n-yliNoH-j.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/bn-e8gixnCs.js
var $$splitComponentImporter = () => import("./bn-CbDxuu6j.mjs");
var Route = createFileRoute("/bn")({
	loader: () => getDictionary({ data: { locale: "bn" } }),
	head: ({ matches, loaderData }) => localizedHead("bn", matches.at(-1)?.pathname ?? "/", loaderData),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
