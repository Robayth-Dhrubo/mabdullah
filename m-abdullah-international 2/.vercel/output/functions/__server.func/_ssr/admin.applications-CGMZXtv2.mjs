import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { C as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { P as Download, c as ShieldCheck, s as Trash2 } from "../_libs/lucide-react.mjs";
import { t as useSiteSettings } from "./use-settings-B-1yVTnV.mjs";
import { t as Textarea } from "./textarea-DLVUiAKn.mjs";
import { a as stageLabel } from "./domain-94hlOmFx.mjs";
import { n as dueForReview } from "./publication-B9SLNLsO.mjs";
import { i as Panel, r as EmptyState, t as AdminPage } from "./shell-BIHQY1L1.mjs";
import { F as adminSetStage, i as adminDeleteApplication, r as adminCvLink } from "./admin-Kg4HPn2H.mjs";
import { t as Route } from "./admin.applications-DabWh5HX.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.applications-CGMZXtv2.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var stages = Object.keys(stageLabel);
function ApplicationsAdminPage() {
	const applications = Route.useLoaderData();
	const router = useRouter();
	const [filter, setFilter] = (0, import_react.useState)("all");
	const [open, setOpen] = (0, import_react.useState)(null);
	const shown = applications.filter((application) => filter === "all" || application.stage === filter);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AdminPage, {
		title: "Applications",
		intro: "Every CV submitted through the website. Only recruitment officers and administrators can open this page.",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: ["all", ...stages].map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setFilter(option),
					"aria-pressed": filter === option,
					className: `rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${filter === option ? "border-primary bg-primary text-primary-foreground" : "bg-card text-ink hover:border-primary/40"}`,
					children: option === "all" ? "All" : stageLabel[option]
				}, option))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6",
				children: shown.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					title: "Nothing here yet",
					body: "Applications submitted through the Submit your CV page land here, each with a reference number the candidate can quote."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "divide-y",
					children: shown.map((application) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ApplicationRow, {
						application,
						expanded: open === application.id,
						onToggle: () => setOpen(open === application.id ? null : application.id),
						onChanged: () => router.invalidate()
					}, application.id))
				}) })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 flex items-start gap-4 rounded-2xl border bg-card p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
					className: "mt-0.5 h-5 w-5 shrink-0 text-primary",
					strokeWidth: 1.75
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm leading-relaxed text-muted-foreground",
					children: "A CV link expires in five minutes. Anyone with the link can use it during that time. Keep links private and download a CV only when reviewing the application."
				})]
			})
		]
	});
}
function ApplicationRow({ application, expanded, onToggle, onChanged }) {
	const [notes, setNotes] = (0, import_react.useState)(application.internalNotes ?? "");
	const [message, setMessage] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const { retentionDays } = useSiteSettings();
	const remove = () => {
		if (!confirm(`Delete the application from ${application.fullName} (${application.reference}) and its CV? This cannot be undone.`)) return;
		setBusy(true);
		adminDeleteApplication({ data: { id: application.id } }).then((result) => {
			if (result.ok) onChanged();
			else setMessage(result.message);
		}).catch(() => setMessage("Could not confirm the deletion. Refresh and check.")).finally(() => setBusy(false));
	};
	const setStage = (stage) => {
		setBusy(true);
		adminSetStage({ data: {
			id: application.id,
			stage,
			internalNotes: notes
		} }).then((result) => {
			setMessage(result.ok ? "Saved." : result.message);
			if (result.ok) onChanged();
		}).finally(() => setBusy(false));
	};
	const openCv = () => {
		adminCvLink({ data: { id: application.id } }).then((result) => {
			if (result.url) {
				const download = document.createElement("a");
				download.href = result.url;
				download.rel = "noreferrer";
				download.click();
			} else setMessage(result.message ?? null);
		}).catch(() => setMessage("Unable to open the CV. Try again."));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "px-6 py-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: onToggle,
			className: "flex w-full flex-wrap items-center justify-between gap-4 text-left",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-display text-base font-semibold text-ink",
					children: [
						application.fullName,
						" ",
						dueForReview(application.submittedAt, retentionDays) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-amber-800 text-xs",
							children: [" ", "· Review period passed — keep or delete"]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-0.5 text-sm text-muted-foreground",
					children: [
						application.reference,
						" ·",
						" ",
						application.job?.title ?? "General registration"
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary",
				children: stageLabel[application.stage]
			})]
		}), expanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid gap-6 lg:grid-cols-[1.2fr_1fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "space-y-3 text-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
						label: "Phone",
						value: application.phone
					}),
					application.whatsapp ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
						label: "WhatsApp",
						value: application.whatsapp
					}) : null,
					application.email ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
						label: "Email",
						value: application.email
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
						label: "Address",
						value: application.presentAddress
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
						label: "Passport",
						value: application.passportStatus
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
						label: "Education",
						value: application.education
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
						label: "Experience",
						value: application.experience
					}),
					application.languages ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
						label: "Languages",
						value: application.languages
					}) : null
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs uppercase tracking-wide text-muted-foreground",
					children: "Move to"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 flex flex-wrap gap-2",
					children: stages.map((stage) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: busy || stage === application.stage,
						onClick: () => setStage(stage),
						className: "rounded-full border px-3 py-1 text-xs font-medium text-ink disabled:opacity-40",
						children: stageLabel[stage]
					}, stage))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
					htmlFor: `notes-${application.id}`,
					className: "mt-5 block text-xs uppercase tracking-wide text-muted-foreground",
					children: "Internal notes"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
					id: `notes-${application.id}`,
					rows: 3,
					value: notes,
					onChange: (event) => setNotes(event.target.value),
					className: "mt-2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1.5 text-xs text-muted-foreground",
					children: "Not shown to the candidate. Saved when you move the stage."
				}),
				application.hasCv ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: openCv,
					className: "mt-5 inline-flex h-10 items-center gap-2 rounded-full border px-5 text-sm font-semibold text-ink",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "h-4 w-4" }), " Open CV"]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 text-sm text-muted-foreground",
					children: "No CV was uploaded with this application."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: remove,
					disabled: busy,
					className: "mt-5 flex h-10 items-center gap-2 rounded-full border border-destructive/40 px-5 text-sm font-semibold text-destructive disabled:opacity-40",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" }), " Delete application and CV"]
				}),
				message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-sm text-primary",
					children: message
				}) : null
			] })]
		}) : null]
	});
}
function Detail({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
		className: "text-xs uppercase tracking-wide text-muted-foreground",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
		className: "mt-0.5 whitespace-pre-line text-ink",
		children: value
	})] });
}
//#endregion
export { ApplicationsAdminPage as component };
