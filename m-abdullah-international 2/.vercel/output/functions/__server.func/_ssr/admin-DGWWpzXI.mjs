import { _ as Outlet } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { n as AdminShell } from "./shell-BIHQY1L1.mjs";
import { L as adminSignOut } from "./admin-Kg4HPn2H.mjs";
import { t as Route } from "./admin-DzQ5NWsN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-DGWWpzXI.js
var import_jsx_runtime = require_jsx_runtime();
function AdminLayout() {
	const { session } = Route.useRouteContext();
	if (!session.staff) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminShell, {
		staff: session.staff,
		persistent: session.persistent,
		databaseStatus: session.databaseStatus,
		onSignOut: () => {
			adminSignOut().then(() => {
				window.location.replace("/admin/login");
			});
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
	});
}
//#endregion
export { AdminLayout as component };
