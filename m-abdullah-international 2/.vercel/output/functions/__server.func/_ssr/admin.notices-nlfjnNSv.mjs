import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { C as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { h as Plus, s as Trash2, y as Pencil } from "../_libs/lucide-react.mjs";
import { n as slugify } from "./utils-BYq9y-mj.mjs";
import { t as useSiteSettings } from "./use-settings-B-1yVTnV.mjs";
import { t as countries } from "./countries-BesM0qr1.mjs";
import { a as StarterTag, i as Panel, r as EmptyState, t as AdminPage } from "./shell-BIHQY1L1.mjs";
import { k as adminSaveNotice, u as adminDeleteNotice } from "./admin-Kg4HPn2H.mjs";
import { n as toPayload, t as Editor } from "./to-payload-B6lZteNq.mjs";
import { t as Route } from "./admin.notices-BhIRU2IH.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.notices-nlfjnNSv.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var fields = [
	{
		kind: "select",
		name: "kind",
		label: "Type of notice",
		required: true,
		options: [
			"Interview",
			"Recruitment update",
			"Deadline",
			"Training",
			"Office",
			"Candidate instruction",
			"Procedure change"
		].map((kind) => ({
			value: kind,
			label: kind
		}))
	},
	{
		kind: "text",
		name: "title",
		label: "Title",
		required: true
	},
	{
		kind: "textarea",
		name: "body",
		label: "Notice text",
		required: true,
		rows: 6
	},
	{
		kind: "select",
		name: "countrySlug",
		label: "Related destination",
		options: countries.map((country) => ({
			value: slugify(country.name),
			label: country.name
		}))
	},
	{
		kind: "text",
		name: "jobSlug",
		label: "Related circular",
		hint: "The web address of the circular, if this notice is about one."
	},
	{
		kind: "text",
		name: "attachmentUrl",
		label: "Approved attachment link",
		hint: "Optional public HTTPS link to the approved document."
	},
	{
		kind: "checkbox",
		name: "publish",
		label: "Publish on the chosen day, or now if blank",
		hint: "Unticked saves it without showing it on the website."
	},
	{
		kind: "date",
		name: "publishOn",
		label: "Publication date (Dhaka)"
	},
	{
		kind: "date",
		name: "expiresAt",
		label: "Remove automatically on",
		hint: "Leave empty to keep it up until you remove it."
	}
];
function NoticesAdminPage() {
	const notices = Route.useLoaderData();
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
		adminSaveNotice({ data: {
			...editing && editing !== "new" ? { id: editing.id } : {},
			values: {
				...toPayload(values),
				publish: values["publish"] === true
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AdminPage, {
		title: "Notices",
		intro: "Interview calls, closing dates, training intakes and anything candidates need to act on. Give a notice an expiry date and it removes itself.",
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => setEditing("new"),
			className: "inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 font-semibold text-primary-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), " New notice"]
		}),
		children: [notices.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			title: "No notices yet",
			body: "Publish one and it appears at the top of the public notices page."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "divide-y",
			children: notices.map((notice) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex gap-4 px-6 py-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary",
								children: notice.kind
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-muted-foreground",
								children: notice.publishedOn
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-2 font-display text-base font-semibold text-ink",
							children: [
								notice.title,
								" ",
								notice.starter && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StarterTag, {})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 line-clamp-2 text-sm text-muted-foreground",
							children: notice.body
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex shrink-0 items-start gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setEditing(notice),
						"aria-label": `Edit ${notice.title}`,
						className: "rounded-full p-2 text-muted-foreground hover:bg-secondary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							if (!confirm(`Delete "${notice.title}"?`)) return;
							adminDeleteNotice({ data: { id: notice.id } }).then(() => router.invalidate());
						},
						"aria-label": `Delete ${notice.title}`,
						className: "rounded-full p-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
					})]
				})]
			}, notice.id))
		}) }), editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Editor, {
			title: editing === "new" ? "New notice" : "Edit notice",
			fields: editableFields,
			initial: editing === "new" ? {
				kind: "Interview",
				publish: true
			} : {
				kind: editing.kind,
				title: editing.title,
				attachmentUrl: editing.attachmentUrl ?? "",
				body: editing.body,
				jobSlug: editing.relatedJob?.slug ?? "",
				publish: Boolean(editing.publishOn),
				publishOn: editing.publishOn ?? "",
				expiresAt: editing.expiresAt ?? "",
				countrySlug: editing.countrySlug ?? ""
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
export { NoticesAdminPage as component };
