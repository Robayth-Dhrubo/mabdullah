import { v as lazyRouteComponent, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as adminAuditLog, x as adminGetStaff } from "./admin-Kg4HPn2H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.audit-DTeB991m.js
var $$splitComponentImporter = () => import("./admin.audit-CR3WT-a8.mjs");
var Route = createFileRoute("/admin/audit")({
	loader: async () => {
		const [events, staff] = await Promise.all([adminAuditLog(), adminGetStaff()]);
		return {
			events,
			staff
		};
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
