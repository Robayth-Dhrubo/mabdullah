import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as X } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-BY5p6LtC.mjs";
import { t as Label } from "./label-De9MH1fh.mjs";
import { t as Textarea } from "./textarea-DLVUiAKn.mjs";
import { t as Checkbox } from "./checkbox-HbDVsu4x.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/to-payload-B6lZteNq.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* One form component for every record type in the dashboard, driven by a field
* list. The server re-validates everything with the same Zod schema the public
* forms use, so this is about typing less, not about trusting the browser.
*/
function Editor({ title, description, fields, initial, submitLabel = "Save", error, fieldErrors, busy, onSubmit, onClose }) {
	const [values, setValues] = (0, import_react.useState)(() => {
		const start = {};
		for (const field of fields) {
			const given = initial?.[field.name];
			if (field.kind === "checkbox") start[field.name] = given === true;
			else if (field.kind === "lines") start[field.name] = Array.isArray(given) ? given.join("\n") : given ?? "";
			else start[field.name] = given ?? "";
		}
		return start;
	});
	const set = (name, value) => setValues((previous) => ({
		...previous,
		[name]: value
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex justify-end bg-ink/40",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex h-full w-full max-w-2xl flex-col bg-card shadow-2xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start justify-between gap-4 border-b px-7 py-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl font-semibold text-ink",
					children: title
				}), description ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: description
				}) : null] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: onClose,
					"aria-label": "Close",
					className: "rounded-full p-2 text-muted-foreground hover:bg-secondary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				method: "post",
				className: "flex min-h-0 flex-1 flex-col",
				onSubmit: (event) => {
					event.preventDefault();
					onSubmit(values);
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "min-h-0 flex-1 space-y-6 overflow-y-auto px-7 py-6",
					children: fields.map((field) => {
						const problem = fieldErrors?.[field.name];
						const id = `field-${field.name}`;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [field.kind === "checkbox" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
								id,
								checked: values[field.name] === true,
								onCheckedChange: (next) => set(field.name, next === true),
								className: "mt-0.5"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: id,
								children: field.label
							}), field.hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: field.hint
							}) : null] })]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
								htmlFor: id,
								children: [field.label, "required" in field && field.required ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "ml-1 text-primary",
									children: "*"
								}) : null]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2",
								children: field.kind === "textarea" || field.kind === "lines" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									id,
									rows: field.kind === "lines" ? 5 : field.rows ?? 4,
									value: String(values[field.name] ?? ""),
									onChange: (event) => set(field.name, event.target.value)
								}) : field.kind === "select" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									id,
									value: String(values[field.name] ?? ""),
									onChange: (event) => set(field.name, event.target.value),
									className: "h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-ink",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "",
										children: "Select one"
									}), field.options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: option.value,
										children: option.label
									}, option.value))]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id,
									list: field.kind === "text" && field.suggestions ? id + "-suggestions" : void 0,
									type: field.kind === "number" ? "number" : field.kind === "date" ? "date" : "text",
									value: String(values[field.name] ?? ""),
									onChange: (event) => set(field.name, event.target.value)
								}), field.kind === "text" && field.suggestions && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("datalist", {
									id: id + "-suggestions",
									children: field.suggestions.map((label) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { value: label }, label))
								})] })
							}),
							field.hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1.5 text-xs text-muted-foreground",
								children: field.hint
							}) : null
						] }), problem ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1.5 text-xs font-medium text-destructive",
							children: problem
						}) : null] }, field.name);
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-t px-7 py-5",
					children: [error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-4 rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive",
						children: error
					}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: busy,
							className: "inline-flex h-11 flex-1 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground disabled:opacity-60",
							children: busy ? "Saving…" : submitLabel
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onClose,
							className: "inline-flex h-11 items-center justify-center rounded-full border px-6 font-semibold text-ink",
							children: "Cancel"
						})]
					})]
				})]
			})]
		})
	});
}
/** Turns an editor's raw values into what a Zod schema expects. */
function toPayload(values, lineFields = []) {
	const out = {};
	for (const [key, value] of Object.entries(values)) {
		if (lineFields.includes(key)) {
			out[key] = typeof value === "string" ? value : "";
			continue;
		}
		out[key] = value === "" ? void 0 : value;
	}
	return out;
}
//#endregion
export { toPayload as n, Editor as t };
