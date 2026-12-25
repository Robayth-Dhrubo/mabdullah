import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { C as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { h as Plus, s as Trash2, y as Pencil } from "../_libs/lucide-react.mjs";
import { n as slugify } from "./utils-BYq9y-mj.mjs";
import { t as useSiteSettings } from "./use-settings-B-1yVTnV.mjs";
import { r as workerCategories } from "./services-B16O8BxD.mjs";
import { t as JobStatusBadge } from "./job-status-CsZkCcPY.mjs";
import { t as countries } from "./countries-BesM0qr1.mjs";
import { a as StarterTag, i as Panel, r as EmptyState, t as AdminPage } from "./shell-BIHQY1L1.mjs";
import { D as adminSaveJob, c as adminDeleteJob } from "./admin-Kg4HPn2H.mjs";
import { n as toPayload, t as Editor } from "./to-payload-B6lZteNq.mjs";
import { t as Route } from "./admin.jobs-ELhcWuCw.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.jobs-8pMeTHsE.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var LINE_FIELDS = [
	"benefits",
	"qualifications",
	"documents"
];
var fields = [
	{
		kind: "text",
		name: "title",
		label: "Job title",
		required: true
	},
	{
		kind: "text",
		name: "slug",
		label: "Web address",
		required: true,
		hint: "Lowercase words joined by hyphens. Changing it breaks any link already shared."
	},
	{
		kind: "select",
		name: "countrySlug",
		label: "Destination",
		required: true,
		options: countries.map((country) => ({
			value: slugify(country.name),
			label: country.target ? `${country.name} (target market)` : country.name
		}))
	},
	{
		kind: "select",
		name: "categorySlug",
		label: "Trade",
		required: true,
		options: workerCategories.map((category) => ({
			value: slugify(category.name),
			label: category.name
		}))
	},
	{
		kind: "select",
		name: "status",
		label: "Status",
		required: true,
		options: [
			{
				value: "draft",
				label: "Draft — not visible to anyone"
			},
			{
				value: "open",
				label: "Open"
			},
			{
				value: "closing-soon",
				label: "Closing soon"
			},
			{
				value: "closed",
				label: "Closed — moves to the archive"
			}
		]
	},
	{
		kind: "number",
		name: "vacancies",
		label: "Number of vacancies"
	},
	{
		kind: "textarea",
		name: "summary",
		label: "Short summary",
		required: true,
		rows: 2,
		hint: "One or two lines. This is what appears on the circular card."
	},
	{
		kind: "text",
		name: "employer",
		label: "Employer name"
	},
	{
		kind: "checkbox",
		name: "employerPublished",
		label: "The employer has approved publishing their name",
		hint: "Leave unticked and the name stays internal, whatever is typed above."
	},
	{
		kind: "text",
		name: "salary",
		label: "Salary",
		hint: "Only a figure the company has approved. Leave empty and the circular says to ask the office."
	},
	{
		kind: "lines",
		name: "benefits",
		label: "Benefits",
		hint: "One per line."
	},
	{
		kind: "lines",
		name: "qualifications",
		label: "Qualifications required",
		hint: "One per line."
	},
	{
		kind: "text",
		name: "experience",
		label: "Experience required"
	},
	{
		kind: "text",
		name: "age",
		label: "Age range"
	},
	{
		kind: "text",
		name: "hours",
		label: "Working hours"
	},
	{
		kind: "text",
		name: "contract",
		label: "Contract length"
	},
	{
		kind: "lines",
		name: "documents",
		label: "Documents to bring",
		hint: "One per line."
	},
	{
		kind: "text",
		name: "interview",
		label: "Interview or trade test details"
	},
	{
		kind: "text",
		name: "posterUrl",
		label: "Approved circular link",
		hint: "Optional public HTTPS link to the approved document."
	},
	{
		kind: "date",
		name: "deadline",
		label: "Closing date"
	}
];
function JobsAdminPage() {
	const jobs = Route.useLoaderData();
	const { destinations, trades } = useSiteSettings();
	const editableFields = fields.map((field) => field.kind === "select" && (field.name === "countrySlug" || field.name === "categorySlug") ? {
		...field,
		options: (field.name === "categorySlug" ? trades : destinations.filter((c) => !c.isTarget)).map((c) => ({
			value: c.slug,
			label: c.name
		}))
	} : field);
	const router = useRouter();
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	const [fieldErrors, setFieldErrors] = (0, import_react.useState)({});
	const [busy, setBusy] = (0, import_react.useState)(false);
	const save = (values) => {
		setBusy(true);
		setError(null);
		setFieldErrors({});
		adminSaveJob({ data: {
			...editing && editing !== "new" ? { id: editing.id } : {},
			values: {
				...toPayload(values, [...LINE_FIELDS]),
				employerPublished: values["employerPublished"] === true,
				vacancies: Number(values["vacancies"] ?? 0)
			}
		} }).then((result) => {
			if (result.ok) {
				setEditing(null);
				router.invalidate();
			} else {
				setError(result.message);
				setFieldErrors(result.fieldErrors ?? {});
			}
		}).finally(() => setBusy(false));
	};
	const remove = (job) => {
		if (!confirm(`Delete "${job.title}"? This cannot be undone.`)) return;
		adminDeleteJob({ data: { id: job.id } }).then(() => router.invalidate());
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AdminPage, {
		title: "Job circulars",
		intro: "Add, edit, publish and close vacancies. A draft is invisible; a closed circular moves to the public archive rather than disappearing.",
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => setEditing("new"),
			className: "inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 font-semibold text-primary-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), " New circular"]
		}),
		children: [jobs.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			title: "No circulars yet",
			body: "Add the first vacancy and it appears on the public job circulars page as soon as you set it to open."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "divide-y",
			children: jobs.map((job) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex flex-wrap items-center justify-between gap-4 px-6 py-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-display text-base font-semibold text-ink",
						children: [
							job.title,
							" ",
							job.starter && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StarterTag, {})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-0.5 text-sm text-muted-foreground",
						children: [
							job.country,
							" · ",
							job.category,
							" · ",
							job.vacancies,
							" vacancies"
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(JobStatusBadge, { status: job.status }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setEditing(job),
							"aria-label": `Edit ${job.title}`,
							className: "rounded-full p-2 text-muted-foreground hover:bg-secondary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-4 w-4" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => remove(job),
							"aria-label": `Delete ${job.title}`,
							className: "rounded-full p-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
						})
					]
				})]
			}, job.id))
		}) }), editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Editor, {
			title: editing === "new" ? "New job circular" : "Edit circular",
			description: "Anything left empty is shown to candidates as 'ask the office' rather than guessed at.",
			fields: editableFields,
			initial: editing === "new" ? {
				status: "draft",
				vacancies: 0
			} : {
				title: editing.title,
				posterUrl: editing.posterUrl ?? "",
				slug: editing.slug,
				countrySlug: editing.countrySlug,
				categorySlug: editing.categorySlug || slugify(editing.category),
				status: editing.status,
				vacancies: editing.vacancies,
				summary: editing.summary,
				employer: editing.employer ?? "",
				employerPublished: editing.employerPublished ?? Boolean(editing.employer),
				salary: editing.salary ?? "",
				benefits: editing.benefits,
				qualifications: editing.qualifications,
				experience: editing.experience,
				age: editing.age ?? "",
				hours: editing.hours,
				contract: editing.contract,
				documents: editing.documents,
				interview: editing.interview,
				deadline: editing.deadlineDate ?? ""
			},
			error,
			fieldErrors,
			busy,
			onSubmit: save,
			onClose: () => setEditing(null)
		}) : null]
	});
}
//#endregion
export { JobsAdminPage as component };
