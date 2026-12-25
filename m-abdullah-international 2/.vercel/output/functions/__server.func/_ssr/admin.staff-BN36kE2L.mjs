import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { C as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { n as roleLabel, r as rolePermissions } from "./domain-94hlOmFx.mjs";
import { i as Panel, r as EmptyState, t as AdminPage } from "./shell-BIHQY1L1.mjs";
import { P as adminSetStaffRole } from "./admin-Kg4HPn2H.mjs";
import { t as Route } from "./admin.staff-MQ_54M5O.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.staff-BN36kE2L.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var roles = Object.keys(roleLabel);
var whatEachRoleSees = {
	super_admin: "Everything, including staff accounts and the audit log.",
	recruitment_officer: "Candidate applications and CVs, job circulars and notices.",
	content_editor: "Pages, notices, training, stories, gallery and contact details. No candidate data.",
	translation_reviewer: "Public translations only. No candidate data."
};
function StaffAdminPage() {
	const staff = Route.useLoaderData();
	const router = useRouter();
	const [message, setMessage] = (0, import_react.useState)(null);
	const change = (id, role, active) => {
		setMessage(null);
		adminSetStaffRole({ data: {
			id,
			role,
			active
		} }).then((result) => {
			setMessage(result.ok ? "Saved." : result.message);
			if (result.ok) router.invalidate();
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AdminPage, {
		title: "Staff and roles",
		intro: "Manage access for staff members linked to Supabase Auth accounts.",
		children: [
			staff.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				title: "No staff accounts",
				body: "Create the first account in Supabase Auth, add a matching row in the staff table, and it appears here."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "divide-y",
				children: staff.map((member) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex flex-wrap items-center justify-between gap-4 px-6 py-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-base font-semibold text-ink",
							children: member.fullName
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-0.5 text-sm text-muted-foreground",
							children: member.email ?? member.id
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							value: member.role,
							onChange: (event) => change(member.id, event.target.value, member.active),
							"aria-label": `Role for ${member.fullName}`,
							className: "h-10 rounded-md border border-input bg-background px-3 text-sm text-ink",
							children: roles.map((role) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
								value: role,
								children: roleLabel[role]
							}, role))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => change(member.id, member.role, !member.active),
							className: "rounded-full border px-4 py-1.5 text-sm font-medium text-ink",
							children: member.active ? "Suspend" : "Reactivate"
						})]
					})]
				}, member.id))
			}) }),
			message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-primary",
				children: message
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10 grid gap-4 sm:grid-cols-2",
				children: roles.map((role) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border bg-card p-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-base font-semibold text-ink",
							children: roleLabel[role]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-relaxed text-muted-foreground",
							children: whatEachRoleSees[role]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-3 text-xs text-muted-foreground",
							children: [
								"Candidate records:",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "font-semibold text-ink",
									children: rolePermissions[role].candidates ? "yes" : "no"
								})
							]
						})
					]
				}, role))
			})
		]
	});
}
//#endregion
export { StaffAdminPage as component };
