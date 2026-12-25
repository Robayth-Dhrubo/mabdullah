import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { C as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Label } from "./label-De9MH1fh.mjs";
import { i as Panel, t as AdminPage } from "./shell-BIHQY1L1.mjs";
import { w as adminPublishPage } from "./admin-Kg4HPn2H.mjs";
import { t as Route } from "./admin.pages-DnYdLWy3.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.pages-CyfoTkae.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Pages() {
	const fields = Route.useLoaderData();
	const [id, setId] = (0, import_react.useState)(fields[0].id);
	const [draft, setDraft] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [message, setMessage] = (0, import_react.useState)("");
	const field = fields.find((f) => f.id === id);
	const text = draft ?? field.value;
	const router = useRouter();
	const dirty = text.trim() !== field.value;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminPage, {
		title: "Page content",
		intro: "Edit the English text on the public website. Each change goes live when you publish. Review the Bangla and Arabic versions in Translations after each update.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			method: "post",
			className: "space-y-6 p-6 sm:p-8",
			onSubmit: async (e) => {
				e.preventDefault();
				if (!dirty || busy || !text.trim()) return;
				setBusy(true);
				setMessage("");
				try {
					const result = await adminPublishPage({ data: {
						id,
						value: text
					} });
					if (!result.ok) {
						setMessage(result.fieldErrors?.["value"] || result.message);
						return;
					}
					await router.invalidate();
					setDraft(null);
					setMessage("Published. Review the translations for this revision.");
				} catch {
					setMessage("Could not confirm the update. Reload to check the public text.");
				} finally {
					setBusy(false);
				}
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "section",
					children: "Page and section"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					id: "section",
					className: "mt-2 block min-w-0 w-full rounded-md border bg-background p-3 text-sm",
					value: id,
					disabled: busy,
					onChange: (e) => {
						if (dirty && !confirm("Discard the unsaved text in this section?")) return;
						setId(e.target.value);
						setDraft(null);
						setMessage("");
					},
					children: fields.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: f.id,
						children: f.label
					}, f.id))
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2 rounded-xl bg-secondary p-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-sm font-semibold",
						children: "Currently published"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "break-words text-ink",
						children: field.value
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "copy",
						children: "English text"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						id: "copy",
						required: true,
						maxLength: 600,
						rows: 6,
						className: "mt-2 block w-full rounded-md border p-4",
						value: text,
						onChange: (e) => {
							setDraft(e.target.value);
							setMessage("");
						},
						disabled: busy
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm text-muted-foreground",
						children: [text.length, " / 600 characters"]
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						disabled: busy || !dirty || !text.trim(),
						className: "rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground disabled:opacity-50",
						children: busy ? "Publishing…" : "Publish text"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						disabled: busy || field.source === text,
						className: "text-sm underline disabled:opacity-50",
						onClick: () => {
							setDraft(field.source);
							setMessage("Original text loaded. Publish to restore it.");
						},
						children: "Load original text"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "status",
					className: "text-sm",
					children: message
				})
			]
		}) })
	});
}
//#endregion
export { Pages as component };
