import { v as lazyRouteComponent, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { g as adminGetJobs } from "./admin-Kg4HPn2H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.jobs-ELhcWuCw.js
var $$splitComponentImporter = () => import("./admin.jobs-8pMeTHsE.mjs");
var Route = createFileRoute("/admin/jobs")({
	loader: () => adminGetJobs(),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
