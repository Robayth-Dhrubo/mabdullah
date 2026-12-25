import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { C as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { C as Mail, V as Check, _ as Phone, s as Trash2 } from "../_libs/lucide-react.mjs";
import { t as useSiteSettings } from "./use-settings-B-1yVTnV.mjs";
import { n as dueForReview } from "./publication-B9SLNLsO.mjs";
import { i as Panel, r as EmptyState, t as AdminPage } from "./shell-BIHQY1L1.mjs";
import { N as adminSetEnquiryHandled, s as adminDeleteEnquiry } from "./admin-Kg4HPn2H.mjs";
import { t as Route } from "./admin.enquiries-B8llGel4.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.enquiries-CnIBCBBO.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var extraLabels = {
	headcount: "Headcount",
	timeline: "Needed by",
	roles: "Roles and skills",
	terms: "Salary and terms"
};
function EnquiriesAdminPage() {
	const enquiries = Route.useLoaderData();
	const router = useRouter();
	const [filter, setFilter] = (0, import_react.useState)("open");
	const [message, setMessage] = (0, import_react.useState)(null);
	const { retentionDays } = useSiteSettings();
	const remove = (id, name) => {
		if (!confirm(`Delete the enquiry from ${name}? This cannot be undone.`)) return;
		setMessage(null);
		adminDeleteEnquiry({ data: { id } }).then((result) => {
			if (result.ok) router.invalidate();
			else setMessage(result.message);
		}).catch(() => setMessage("Could not confirm the deletion. Refresh and check."));
	};
	const shown = enquiries.filter((enquiry) => filter === "all" || !enquiry.handled);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AdminPage, {
		title: "Enquiries",
		intro: "Messages from the contact form and requirements from employers. Mark one as handled once somebody has replied.",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-2",
				children: ["open", "all"].map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setFilter(option),
					"aria-pressed": filter === option,
					className: `rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${filter === option ? "border-primary bg-primary text-primary-foreground" : "bg-card text-ink hover:border-primary/40"}`,
					children: option === "open" ? "Needs a reply" : "All"
				}, option))
			}),
			message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "mt-4 text-sm text-destructive",
				children: message
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6",
				children: shown.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					title: filter === "open" ? "Nothing waiting" : "No enquiries yet",
					body: "Messages sent through the contact page and employer requirement forms arrive here."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "divide-y",
					children: shown.map((enquiry) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "px-6 py-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-start justify-between gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary",
												children: enquiry.kind === "employer" ? "Employer" : "Candidate"
											}), enquiry.handled ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs text-muted-foreground",
												children: "Handled"
											}) : null]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-2 font-display text-base font-semibold text-ink",
											children: [
												enquiry.name,
												" ",
												dueForReview(enquiry.receivedAt, retentionDays) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-amber-800 text-xs",
													children: [" ", "· Review period passed — keep or delete"]
												}),
												enquiry.company ? ` — ${enquiry.company}` : ""
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-1 flex flex-wrap gap-4 text-sm text-muted-foreground",
											children: [enquiry.phone ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: `tel:${enquiry.phone.replace(/[^+\d]/g, "")}`,
												className: "inline-flex items-center gap-1.5 hover:text-primary",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-3.5 w-3.5" }),
													" ",
													enquiry.phone
												]
											}) : null, enquiry.email ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: `mailto:${enquiry.email}`,
												className: "inline-flex items-center gap-1.5 hover:text-primary",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "h-3.5 w-3.5" }),
													" ",
													enquiry.email
												]
											}) : null]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex shrink-0 gap-2",
									children: [!enquiry.handled ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											adminSetEnquiryHandled({ data: {
												id: enquiry.id,
												handled: true
											} }).then(() => router.invalidate());
										},
										className: "inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-semibold text-ink",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }), " Mark handled"]
									}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => remove(enquiry.id, enquiry.name),
										"aria-label": `Delete the enquiry from ${enquiry.name}`,
										className: "inline-flex h-10 items-center rounded-full border border-destructive/40 px-3 text-destructive",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
									})]
								})]
							}),
							enquiry.message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 whitespace-pre-line text-sm leading-relaxed text-muted-foreground",
								children: enquiry.message
							}) : null,
							Object.keys(enquiry.extra).length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
								className: "mt-4 grid gap-3 sm:grid-cols-2",
								children: Object.entries(enquiry.extra).map(([key, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-xl bg-secondary/60 px-4 py-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
										className: "text-xs uppercase tracking-wide text-muted-foreground",
										children: extraLabels[key] ?? key
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
										className: "mt-1 whitespace-pre-line text-sm text-ink",
										children: value
									})]
								}, key))
							}) : null
						]
					}, enquiry.id))
				}) })
			})
		]
	});
}
//#endregion
export { EnquiriesAdminPage as component };
