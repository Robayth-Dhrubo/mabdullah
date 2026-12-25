import { i as __toESM } from "../_runtime.mjs";
import { x as pendingDetails } from "./site-nav-K9KHstmZ.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { C as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Input } from "./input-BY5p6LtC.mjs";
import { t as Label } from "./label-De9MH1fh.mjs";
import { i as Panel, t as AdminPage } from "./shell-BIHQY1L1.mjs";
import { A as adminSaveSettings } from "./admin-Kg4HPn2H.mjs";
import { t as Route } from "./admin.settings-DYkmqnjx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.settings-BkoS6ZZ7.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var fields = [
	{
		name: "whatsapp",
		label: "WhatsApp number",
		hint: "Once set, the WhatsApp buttons across the site start working."
	},
	{
		name: "openingHours",
		label: "Opening hours"
	},
	{
		name: "mapsMain",
		label: "Google Maps link — Fakirapool office"
	},
	{
		name: "mapsSecond",
		label: "Google Maps link — Purana Paltan office"
	},
	{
		name: "facebook",
		label: "Facebook page"
	},
	{
		name: "linkedin",
		label: "LinkedIn page"
	},
	{
		name: "youtube",
		label: "YouTube channel"
	}
];
function SettingsAdminPage() {
	const settings = Route.useLoaderData();
	const router = useRouter();
	const [message, setMessage] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AdminPage, {
		title: "Contact details",
		intro: "The details the office can change without a developer. Everything here appears on the public contact page.",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			method: "post",
			className: "space-y-6 p-8",
			onSubmit: (event) => {
				event.preventDefault();
				const form = new FormData(event.currentTarget);
				const values = Object.fromEntries(fields.map((field) => [field.name, String(form.get(field.name) ?? "")]));
				setBusy(true);
				setMessage(null);
				adminSaveSettings({ data: {
					...values,
					retention: String(form.get("retention") ?? ""),
					retentionDays: Number(form.get("retentionDays")) || void 0,
					intakeApproved: form.has("intakeApproved")
				} }).then((result) => {
					setMessage(result.ok ? "Saved." : Object.entries(result.fieldErrors ?? {}).map(([k, v]) => k + " — " + v).join(", ") || result.message);
					if (result.ok) router.invalidate();
				}).finally(() => setBusy(false));
			},
			children: [
				fields.map((field) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: field.name,
						children: field.label
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: field.name,
						name: field.name,
						defaultValue: settings[field.name] ?? "",
						className: "mt-2"
					}),
					"hint" in field && field.hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1.5 text-xs text-muted-foreground",
						children: field.hint
					}) : null
				] }, field.name)),
				settings.canApprove && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
					className: "space-y-4 rounded-xl border p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
							className: "font-semibold",
							children: "Applications and enquiries"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "retention",
							children: "Company-approved retention terms for CVs and enquiries"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							name: "retention",
							id: "retention",
							maxLength: 600,
							className: "w-full rounded-lg border p-3",
							placeholder: "How long CVs and enquiries are kept, and what happens then. Candidates see this wording in the privacy notice.",
							defaultValue: settings.retention ?? ""
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "retentionDays",
							children: "Flag records for removal after this many days"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "retentionDays",
							name: "retentionDays",
							type: "number",
							min: 1,
							max: 3650,
							defaultValue: settings.retentionDays ?? ""
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm",
							children: [
								"Review the",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: "/privacy",
									target: "_blank",
									className: "underline",
									children: "privacy notice"
								}),
								" ",
								"and agree on a review schedule before opening intake. Nothing is deleted automatically: staff remove flagged records from Applications and Enquiries."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "flex items-start gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "checkbox",
								name: "intakeApproved",
								defaultChecked: settings.intakeApproved ?? false
							}), "The company has approved the notice and retention terms. Enable public forms."]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-4 border-t pt-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						disabled: busy,
						className: "inline-flex h-11 items-center justify-center rounded-full bg-primary px-8 font-semibold text-primary-foreground disabled:opacity-60",
						children: busy ? "Saving…" : "Save"
					}), message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-primary",
						children: message
					}) : null]
				})
			]
		}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-8 rounded-2xl border bg-card p-7",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-base font-semibold text-ink",
					children: "Contact details to verify"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Publish only verified contact information. Leave unavailable details blank."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 space-y-2",
					children: pendingDetails.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-start gap-2.5 text-sm text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-gold" }), item]
					}, item))
				})
			]
		})]
	});
}
//#endregion
export { SettingsAdminPage as component };
