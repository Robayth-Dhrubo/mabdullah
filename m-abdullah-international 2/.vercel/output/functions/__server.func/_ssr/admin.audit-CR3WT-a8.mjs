import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { i as Panel, r as EmptyState, t as AdminPage } from "./shell-BIHQY1L1.mjs";
import { t as Route } from "./admin.audit-DTeB991m.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.audit-CR3WT-a8.js
var import_jsx_runtime = require_jsx_runtime();
function AuditPage() {
	const { events, staff } = Route.useLoaderData();
	const names = new Map(staff.map((person) => [person.id, person.fullName]));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminPage, {
		title: "Audit history",
		intro: "Recent staff changes, publication events and requests to open a CV. Times are shown in Dhaka local time.",
		children: events.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			title: "No events recorded",
			body: "The most recent 100 entries will appear here."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "divide-y",
			children: events.map((event) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex flex-wrap items-center justify-between gap-4 px-6 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-semibold text-ink",
					children: event.action.replaceAll(".", " · ").replaceAll("_", " ")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: [
						event.actor ? names.get(event.actor) ?? "Former staff member" : "No staff account",
						" ",
						"· ",
						event.entity.replaceAll("_", " ")
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
					dateTime: event.created_at,
					className: "text-sm tabular-nums",
					children: new Date(event.created_at).toLocaleString("en-GB", {
						dateStyle: "medium",
						timeStyle: "medium",
						timeZone: "Asia/Dhaka"
					})
				})]
			}, event.id))
		}) })
	});
}
//#endregion
export { AuditPage as component };
