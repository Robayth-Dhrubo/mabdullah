import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { C as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { h as Plus, s as Trash2, y as Pencil } from "../_libs/lucide-react.mjs";
import { a as StarterTag, i as Panel, r as EmptyState, t as AdminPage } from "./shell-BIHQY1L1.mjs";
import { T as adminSaveCourse, a as adminDeleteCourse } from "./admin-Kg4HPn2H.mjs";
import { n as toPayload, t as Editor } from "./to-payload-B6lZteNq.mjs";
import { t as Route } from "./admin.training-BA6DvlfD.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.training-Daj30TgY.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var fields = [
	{
		kind: "text",
		name: "title",
		label: "Course title",
		required: true
	},
	{
		kind: "text",
		name: "slug",
		label: "Web address",
		required: true
	},
	{
		kind: "textarea",
		name: "description",
		label: "Description",
		rows: 4
	},
	{
		kind: "lines",
		name: "skills",
		label: "Skills taught",
		hint: "One per line."
	},
	{
		kind: "text",
		name: "eligibility",
		label: "Who can enrol"
	},
	{
		kind: "text",
		name: "duration",
		label: "Duration"
	},
	{
		kind: "text",
		name: "location",
		label: "Training location"
	},
	{
		kind: "text",
		name: "schedule",
		label: "Class schedule"
	},
	{
		kind: "text",
		name: "nextIntake",
		label: "Next intake"
	},
	{
		kind: "text",
		name: "fees",
		label: "Fees",
		hint: "Only if the company has approved the figure for publication. Leave empty otherwise."
	},
	{
		kind: "text",
		name: "certificate",
		label: "Certificate awarded"
	},
	{
		kind: "textarea",
		name: "registration",
		label: "How to register",
		rows: 3
	},
	{
		kind: "checkbox",
		name: "published",
		label: "Show on the training page",
		hint: "Leave unticked until the dates and fees are confirmed."
	}
];
function TrainingAdminPage() {
	const courses = Route.useLoaderData();
	const router = useRouter();
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	const [fieldErrors, setFieldErrors] = (0, import_react.useState)({});
	const [busy, setBusy] = (0, import_react.useState)(false);
	const save = (values) => {
		setBusy(true);
		setError(null);
		setFieldErrors({});
		adminSaveCourse({ data: {
			...editing && editing !== "new" ? { id: editing.id } : {},
			values: {
				...toPayload(values, ["skills"]),
				published: values["published"] === true,
				description: String(values["description"] ?? "")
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
		title: "Training courses",
		intro: "Courses at Raabed Technical Training Center. A course stays hidden until you tick it as published, so an unconfirmed schedule never sends anyone to Dhaka for nothing.",
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => setEditing("new"),
			className: "inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 font-semibold text-primary-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), " New course"]
		}),
		children: [courses.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			title: "No courses yet",
			body: "The training page currently lists the trade areas only. Add a course here and it appears with its dates and registration details."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "divide-y",
			children: courses.map((course) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex flex-wrap items-center justify-between gap-4 px-6 py-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-display text-base font-semibold text-ink",
						children: [
							course.title,
							" ",
							course.starter && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StarterTag, {})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-0.5 text-sm text-muted-foreground",
						children: [course.duration, course.nextIntake].filter(Boolean).join(" · ") || "No dates set"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setEditing(course),
						"aria-label": `Edit ${course.title}`,
						className: "rounded-full p-2 text-muted-foreground hover:bg-secondary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-4 w-4" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							if (!confirm(`Delete "${course.title}"?`)) return;
							adminDeleteCourse({ data: { id: course.id } }).then(() => router.invalidate());
						},
						"aria-label": `Delete ${course.title}`,
						className: "rounded-full p-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
					})]
				})]
			}, course.id))
		}) }), editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Editor, {
			title: editing === "new" ? "New course" : "Edit course",
			fields,
			initial: editing === "new" ? {} : {
				title: editing.title,
				slug: editing.slug,
				description: editing.description,
				skills: editing.skills,
				eligibility: editing.eligibility ?? "",
				duration: editing.duration ?? "",
				location: editing.location ?? "",
				schedule: editing.schedule ?? "",
				nextIntake: editing.nextIntake ?? "",
				fees: editing.fees ?? "",
				certificate: editing.certificate ?? "",
				registration: editing.registration ?? "",
				published: true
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
export { TrainingAdminPage as component };
