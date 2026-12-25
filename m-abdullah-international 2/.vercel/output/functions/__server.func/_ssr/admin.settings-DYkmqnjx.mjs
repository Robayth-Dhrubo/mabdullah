import { v as lazyRouteComponent, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { b as adminGetSettings } from "./admin-Kg4HPn2H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.settings-DYkmqnjx.js
var $$splitComponentImporter = () => import("./admin.settings-BkoS6ZZ7.mjs");
var Route = createFileRoute("/admin/settings")({
	loader: () => adminGetSettings(),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
