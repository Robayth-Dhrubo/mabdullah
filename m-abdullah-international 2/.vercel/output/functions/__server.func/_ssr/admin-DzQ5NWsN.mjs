import { Y as redirect, v as lazyRouteComponent, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as rolePermissions } from "./domain-94hlOmFx.mjs";
import { o as adminItems } from "./shell-BIHQY1L1.mjs";
import { R as getSession } from "./admin-Kg4HPn2H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-DzQ5NWsN.js
var $$splitComponentImporter = () => import("./admin-DGWWpzXI.mjs");
var Route = createFileRoute("/admin")({
	beforeLoad: async ({ location }) => {
		const session = await getSession();
		const path = location.pathname.replace(/\/$/, "");
		if (!session.staff && path !== "/admin/login") throw redirect({ to: "/admin/login" });
		if (session.staff) {
			const permission = adminItems.find((item) => item.to === path)?.permission;
			if (path === "/admin/login" || permission && !rolePermissions[session.staff.role][permission]) throw redirect({ to: "/admin" });
		}
		return { session };
	},
	head: () => ({ meta: [{ title: "Staff dashboard — M Abdullah International" }, {
		name: "robots",
		content: "noindex, nofollow"
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
