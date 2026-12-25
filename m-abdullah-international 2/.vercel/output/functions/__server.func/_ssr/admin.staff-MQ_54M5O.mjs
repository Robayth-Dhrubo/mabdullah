import { v as lazyRouteComponent, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { x as adminGetStaff } from "./admin-Kg4HPn2H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.staff-MQ_54M5O.js
var $$splitComponentImporter = () => import("./admin.staff-BN36kE2L.mjs");
var Route = createFileRoute("/admin/staff")({
	loader: () => adminGetStaff(),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
