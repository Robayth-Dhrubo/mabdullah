import { v as lazyRouteComponent, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { z as getStats } from "./admin-Kg4HPn2H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.index-PnpGlv4V.js
var $$splitComponentImporter = () => import("./admin.index-tk35LlXh.mjs");
var Route = createFileRoute("/admin/")({
	loader: () => getStats(),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
