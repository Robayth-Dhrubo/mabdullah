import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { K as ArrowUpRight, o as TriangleAlert } from "../_libs/lucide-react.mjs";
import { t as useSiteSettings } from "./use-settings-B-1yVTnV.mjs";
import { r as rolePermissions } from "./domain-94hlOmFx.mjs";
import { o as adminItems, t as AdminPage } from "./shell-BIHQY1L1.mjs";
import { t as Route } from "./admin.index-PnpGlv4V.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.index-tk35LlXh.js
var import_jsx_runtime = require_jsx_runtime();
function OverviewPage() {
	const stats = Route.useLoaderData();
	const { session } = Route.useRouteContext();
	const permissions = rolePermissions[session.staff.role];
	const { intakeEnabled } = useSiteSettings();
	const tiles = [
		{
			label: "New applications",
			value: stats.newApplications,
			to: "/admin/applications",
			urgent: stats.newApplications > 0
		},
		{
			label: "Enquiries to answer",
			value: stats.unhandledEnquiries,
			to: "/admin/enquiries",
			urgent: stats.unhandledEnquiries > 0
		},
		{
			label: "Open circulars",
			value: stats.openJobs,
			to: "/admin/jobs",
			urgent: false
		},
		{
			label: "Closing soon",
			value: stats.closingSoon,
			to: "/admin/jobs",
			urgent: stats.closingSoon > 0
		},
		{
			label: "Live notices",
			value: stats.liveNotices,
			to: "/admin/notices",
			urgent: false
		},
		{
			label: "Stories awaiting publication",
			value: stats.unpublishedStories,
			to: "/admin/stories",
			urgent: false
		}
	].filter((tile) => {
		const permission = adminItems.find((item) => item.to === tile.to)?.permission;
		return permission && permissions[permission];
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AdminPage, {
		title: "Overview",
		intro: "What needs attention today. Everything here links to the page where you can act on it.",
		children: [
			!intakeEnabled && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mb-6 rounded-xl bg-secondary p-5 text-sm",
				role: "status",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Online forms are closed." }), " Published jobs, notices and pages are visible to everyone, but nobody can apply or send an enquiry online. A super administrator opens the forms under Contact details. Entries tagged Starter came with the site: replace the details and save, or delete them. They never show on the company's own address."]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
				children: [permissions.translations && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					className: "group rounded-2xl border bg-card p-6",
					to: "/admin/translations",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: "Languages"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-xl font-semibold",
							children: "Review translations"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-sm text-primary",
							children: "All public languages"
						})
					]
				}), tiles.map((tile) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: tile.to,
					className: "group rounded-2xl border bg-card p-6 transition-colors hover:border-primary/30",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: tile.label
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: `mt-2 font-display text-4xl font-semibold ${tile.urgent ? "text-primary" : "text-ink"}`,
							children: tile.value
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100",
							children: ["Open ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4" })]
						})
					]
				}, tile.label))]
			}),
			permissions.jobs && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 flex items-start gap-4 rounded-2xl border border-gold/40 bg-gold/10 p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "mt-0.5 h-5 w-5 shrink-0 text-gold",
					strokeWidth: 1.75
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-sm leading-relaxed text-ink",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-semibold",
						children: "Before you publish anything"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1",
						children: "A circular goes live under licence RL No. 2205. Publish only salary figures, employer names and deadlines the company has approved — leave a field empty rather than guessing, and candidates will be told to ask the office."
					})]
				})]
			})
		]
	});
}
//#endregion
export { OverviewPage as component };
