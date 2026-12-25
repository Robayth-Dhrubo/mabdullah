import { v as lazyRouteComponent, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as adminGetEnquiries } from "./admin-Kg4HPn2H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.enquiries-B8llGel4.js
var $$splitComponentImporter = () => import("./admin.enquiries-CnIBCBBO.mjs");
var Route = createFileRoute("/admin/enquiries")({
	loader: () => adminGetEnquiries({ data: {} }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
