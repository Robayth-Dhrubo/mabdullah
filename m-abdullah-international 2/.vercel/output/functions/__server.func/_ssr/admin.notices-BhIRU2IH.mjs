import { v as lazyRouteComponent, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { v as adminGetNotices } from "./admin-Kg4HPn2H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.notices-BhIRU2IH.js
var $$splitComponentImporter = () => import("./admin.notices-nlfjnNSv.mjs");
var Route = createFileRoute("/admin/notices")({
	loader: () => adminGetNotices(),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
