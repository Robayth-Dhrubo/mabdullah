import { v as lazyRouteComponent, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as adminGetMedia } from "./admin-Kg4HPn2H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.media-CNejrgpG.js
var $$splitComponentImporter = () => import("./admin.media-DMzMK5uV.mjs");
var Route = createFileRoute("/admin/media")({
	loader: () => adminGetMedia(),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
