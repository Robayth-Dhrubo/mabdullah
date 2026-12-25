import { v as lazyRouteComponent, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { y as adminGetPages } from "./admin-Kg4HPn2H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.pages-DnYdLWy3.js
var $$splitComponentImporter = () => import("./admin.pages-CyfoTkae.mjs");
var Route = createFileRoute("/admin/pages")({
	loader: () => adminGetPages(),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
