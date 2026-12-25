import { v as lazyRouteComponent, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { p as adminGetCourses } from "./admin-Kg4HPn2H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.training-BA6DvlfD.js
var $$splitComponentImporter = () => import("./admin.training-Daj30TgY.mjs");
var Route = createFileRoute("/admin/training")({
	loader: () => adminGetCourses(),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
