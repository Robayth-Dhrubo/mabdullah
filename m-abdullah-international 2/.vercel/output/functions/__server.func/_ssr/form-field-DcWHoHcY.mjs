import { o as useT } from "./i18n-C_OfvFpK.mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Input } from "./input-BY5p6LtC.mjs";
import { t as Label } from "./label-De9MH1fh.mjs";
import { t as Textarea } from "./textarea-DLVUiAKn.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/form-field-DcWHoHcY.js
var import_jsx_runtime = require_jsx_runtime();
/** Label, control and optional hint, laid out the same way on every form. */
function Field({ id, label, hint, required, children }) {
	const tr = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
			htmlFor: id,
			children: [tr(label), required ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "ml-1 text-primary",
				children: "*"
			}) : null]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-2",
			children
		}),
		hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1.5 text-xs text-muted-foreground",
			children: tr(hint)
		}) : null
	] });
}
function TextField({ id, label, hint, required, type = "text", placeholder, autoComplete }) {
	const tr = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
		id,
		label,
		hint,
		required,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
			id,
			name: id,
			type,
			required,
			placeholder: placeholder ? tr(placeholder) : void 0,
			autoComplete
		})
	});
}
function SelectField({ id, label, options, hint, required, placeholder = "Select one", defaultValue = "" }) {
	const tr = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
		id,
		label,
		hint,
		required,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
			id,
			name: id,
			required,
			defaultValue,
			className: "h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
				value: "",
				disabled: required,
				children: tr(placeholder)
			}), options.map((option) => {
				const value = typeof option === "string" ? option : option.value;
				const text = typeof option === "string" ? option : option.label;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value,
					children: tr(text)
				}, value);
			})]
		})
	});
}
function TextAreaField({ id, label, hint, required, rows = 5, placeholder }) {
	const tr = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
		id,
		label,
		hint,
		required,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
			id,
			name: id,
			rows,
			required,
			placeholder: placeholder ? tr(placeholder) : void 0
		})
	});
}
//#endregion
export { TextField as i, SelectField as n, TextAreaField as r, Field as t };
