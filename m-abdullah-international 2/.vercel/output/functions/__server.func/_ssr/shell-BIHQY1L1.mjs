import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { A as FileText, D as Image, E as Inbox, O as GraduationCap, T as Languages, U as Building2, W as Briefcase, k as Globe, m as Quote, n as Users, u as Settings, w as LayoutDashboard } from "../_libs/lucide-react.mjs";
import { t as useFormReady } from "./use-form-ready-DHUFYCrU.mjs";
import { n as roleLabel, r as rolePermissions } from "./domain-94hlOmFx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shell-BIHQY1L1.js
var import_jsx_runtime = require_jsx_runtime();
var adminItems = [
	{
		to: "/admin",
		label: "Overview",
		icon: LayoutDashboard,
		permission: null
	},
	{
		to: "/admin/applications",
		label: "Applications",
		icon: Users,
		permission: "candidates"
	},
	{
		to: "/admin/enquiries",
		label: "Enquiries",
		icon: Inbox,
		permission: "candidates"
	},
	{
		to: "/admin/jobs",
		label: "Job circulars",
		icon: Briefcase,
		permission: "jobs"
	},
	{
		to: "/admin/notices",
		label: "Notices",
		icon: FileText,
		permission: "notices"
	},
	{
		to: "/admin/destinations",
		label: "Destinations",
		icon: Globe,
		permission: "jobs"
	},
	{
		to: "/admin/training",
		label: "Training courses",
		icon: GraduationCap,
		permission: "content"
	},
	{
		to: "/admin/stories",
		label: "Success stories",
		icon: Quote,
		permission: "content"
	},
	{
		to: "/admin/media",
		label: "Photos and video",
		icon: Image,
		permission: "content"
	},
	{
		to: "/admin/pages",
		label: "Page content",
		icon: FileText,
		permission: "content"
	},
	{
		to: "/admin/settings",
		label: "Contact details",
		icon: Building2,
		permission: "content"
	},
	{
		to: "/admin/translations",
		label: "Translations",
		icon: Languages,
		permission: "translations"
	},
	{
		to: "/admin/audit",
		label: "Audit history",
		icon: FileText,
		permission: "staff"
	},
	{
		to: "/admin/staff",
		label: "Staff and roles",
		icon: Settings,
		permission: "staff"
	}
];
function AdminShell({ staff, persistent, databaseStatus, onSignOut, children }) {
	const ready = useFormReady();
	const allowed = adminItems.filter((item) => item.permission === null || rolePermissions[staff.role][item.permission]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		"data-staff-ready": ready,
		inert: !ready,
		className: "min-h-dvh bg-surface",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "border-b bg-ink",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-lg font-semibold text-ink-foreground",
						children: "M Abdullah International"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-ink-foreground/60",
						children: "Staff dashboard · RL No. 2205"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-right",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium text-ink-foreground",
								children: staff.fullName
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-ink-foreground/60",
								children: roleLabel[staff.role]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onSignOut,
							className: "rounded-full border border-ink-foreground/25 px-4 py-1.5 text-sm font-medium text-ink-foreground",
							children: "Sign out"
						})]
					})]
				})
			}),
			!persistent ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "border-b border-gold/40 bg-gold/15",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mx-auto max-w-7xl px-6 py-3 text-sm text-ink",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
							className: "font-semibold",
							children: "Development store — nothing here is saved."
						}),
						" ",
						databaseStatus
					]
				})
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto flex max-w-7xl flex-col gap-8 px-6 py-8 lg:flex-row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "lg:w-60 lg:shrink-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "flex flex-wrap gap-1 lg:flex-col",
						children: allowed.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: item.to,
							activeOptions: { exact: item.to === "/admin" },
							activeProps: { className: "flex items-center gap-3 rounded-xl bg-card px-4 py-2.5 text-sm font-semibold text-primary shadow-sm" },
							inactiveProps: { className: "flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-muted-foreground hover:bg-card/70" },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(item.icon, { className: "h-4 w-4" }), item.label]
						}) }, item.to))
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
					className: "min-w-0 flex-1",
					children
				})]
			})
		]
	});
}
function AdminPage({ title, intro, action, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap items-start justify-between gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "font-display text-2xl font-semibold text-ink",
			children: title
		}), intro ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground",
			children: intro
		}) : null] }), action]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-8",
		children
	})] });
}
/** Marks an entry that came with the site and still needs the office's facts. */
function StarterTag() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "ml-1 rounded-full bg-gold/20 px-2.5 py-0.5 align-middle text-xs font-semibold text-ink",
		children: "Starter"
	});
}
function Panel({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "rounded-2xl border bg-card",
		children
	});
}
function EmptyState({ title, body }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border bg-card p-12 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-display text-lg font-semibold text-ink",
			children: title
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground",
			children: body
		})]
	});
}
//#endregion
export { StarterTag as a, Panel as i, AdminShell as n, adminItems as o, EmptyState as r, AdminPage as t };
