import { v as lazyRouteComponent, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { C as adminGetTradeGroups, m as adminGetDestinations } from "./admin-Kg4HPn2H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.destinations-FoWpJ-S5.js
var $$splitComponentImporter = () => import("./admin.destinations-C1lj6psk.mjs");
var Route = createFileRoute("/admin/destinations")({
	loader: async () => ({
		destinations: await adminGetDestinations(),
		trades: await adminGetTradeGroups()
	}),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
