import { v as lazyRouteComponent, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { f as adminGetApplications } from "./admin-Kg4HPn2H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.applications-DabWh5HX.js
var $$splitComponentImporter = () => import("./admin.applications-CGMZXtv2.mjs");
var Route = createFileRoute("/admin/applications")({
	loader: () => adminGetApplications({ data: {} }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
