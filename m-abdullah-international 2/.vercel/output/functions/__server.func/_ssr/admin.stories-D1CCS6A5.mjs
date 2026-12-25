import { v as lazyRouteComponent, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { S as adminGetStories } from "./admin-Kg4HPn2H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.stories-D1CCS6A5.js
var $$splitComponentImporter = () => import("./admin.stories-nVvd9Tz0.mjs");
var Route = createFileRoute("/admin/stories")({
	loader: () => adminGetStories(),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
