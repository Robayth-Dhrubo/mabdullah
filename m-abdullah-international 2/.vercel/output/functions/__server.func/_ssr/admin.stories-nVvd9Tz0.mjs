import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { C as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { h as Plus, l as ShieldAlert, s as Trash2, y as Pencil } from "../_libs/lucide-react.mjs";
import { n as slugify } from "./utils-BYq9y-mj.mjs";
import { t as useSiteSettings } from "./use-settings-B-1yVTnV.mjs";
import { t as countries } from "./countries-BesM0qr1.mjs";
import { i as Panel, r as EmptyState, t as AdminPage } from "./shell-BIHQY1L1.mjs";
import { d as adminDeleteStory, j as adminSaveStory } from "./admin-Kg4HPn2H.mjs";
import { n as toPayload, t as Editor } from "./to-payload-B6lZteNq.mjs";
import { t as Route } from "./admin.stories-D1CCS6A5.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.stories-nVvd9Tz0.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var fields = [
	{
		kind: "text",
		name: "displayName",
		label: "Name to display",
		required: true,
		hint: "Whatever the candidate agreed to — a first name only is fine."
	},
	{
		kind: "select",
		name: "countrySlug",
		label: "Destination",
		options: countries.map((country) => ({
			value: slugify(country.name),
			label: country.name
		}))
	},
	{
		kind: "text",
		name: "mediaUrl",
		label: "Approved photo or video link",
		hint: "Optional HTTPS link covered by written consent."
	},
	{
		kind: "text",
		name: "occupation",
		label: "Occupation"
	},
	{
		kind: "textarea",
		name: "story",
		label: "Their experience, in their own words",
		required: true,
		rows: 6
	},
	{
		kind: "checkbox",
		name: "consentRecorded",
		label: "Written consent is on file",
		hint: "Tick only when you hold their permission to publish their name, words and photograph."
	},
	{
		kind: "text",
		name: "consentNote",
		label: "Where the consent is recorded",
		hint: "For example: signed form dated 3 March, held in the office file."
	},
	{
		kind: "checkbox",
		name: "published",
		label: "Show on the success stories page",
		hint: "Refused unless consent is recorded."
	}
];
function StoriesAdminPage() {
	const stories = Route.useLoaderData();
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
		adminSaveStory({ data: {
			...editing && editing !== "new" ? { id: editing.id } : {},
			values: {
				...toPayload(values),
				occupation: String(values["occupation"] ?? ""),
				consentRecorded: values["consentRecorded"] === true,
				published: values["published"] === true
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
		title: "Success stories",
		intro: "Accounts from candidates who went abroad through us.",
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => setEditing("new"),
			className: "inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 font-semibold text-primary-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), " New story"]
		}),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-6 flex items-start gap-4 rounded-2xl border border-gold/40 bg-gold/10 p-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldAlert, {
					className: "mt-0.5 h-5 w-5 shrink-0 text-gold",
					strokeWidth: 1.75
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm leading-relaxed text-ink",
					children: "Never write a story on a candidate's behalf, and never publish one without their written permission. The form refuses to publish a story with no consent recorded, and so does the database — but the judgment is yours before either of them sees it."
				})]
			}),
			stories.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				title: "No stories yet",
				body: "The public page explains that it is waiting on real, consented accounts rather than showing invented ones."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "divide-y",
				children: stories.map((story) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex flex-wrap items-center justify-between gap-4 px-6 py-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-base font-semibold text-ink",
							children: story.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-0.5 text-sm text-muted-foreground",
							children: [story.occupation, story.country].filter(Boolean).join(" · ")
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `rounded-full px-3 py-1 text-xs font-semibold ${story.published ? "bg-brand/15 text-ink" : story.consentRecorded ? "bg-secondary text-primary" : "bg-gold/20 text-ink"}`,
								children: story.published ? "Published" : story.consentRecorded ? "Ready" : "No consent on file"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setEditing(story),
								"aria-label": `Edit ${story.name}`,
								className: "rounded-full p-2 text-muted-foreground hover:bg-secondary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-4 w-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									if (!confirm(`Delete the story from ${story.name}?`)) return;
									adminDeleteStory({ data: { id: story.id } }).then(() => router.invalidate());
								},
								"aria-label": `Delete ${story.name}`,
								className: "rounded-full p-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
							})
						]
					})]
				}, story.id))
			}) }),
			editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Editor, {
				title: editing === "new" ? "New success story" : "Edit story",
				fields: editableFields,
				initial: editing === "new" ? {} : {
					displayName: editing.name,
					mediaUrl: editing.mediaUrl ?? "",
					countrySlug: editing.countrySlug ?? "",
					consentNote: editing.consentNote ?? "",
					occupation: editing.occupation,
					story: editing.story,
					consentRecorded: editing.consentRecorded,
					published: editing.published
				},
				error,
				fieldErrors,
				busy,
				onSubmit: save,
				onClose: () => setEditing(null)
			}) : null
		]
	});
}
//#endregion
export { StoriesAdminPage as component };
