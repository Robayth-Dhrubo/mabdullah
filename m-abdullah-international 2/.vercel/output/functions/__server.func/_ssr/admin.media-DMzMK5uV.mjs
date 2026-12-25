import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { C as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { D as Image, a as Upload, s as Trash2 } from "../_libs/lucide-react.mjs";
import { t as Input } from "./input-BY5p6LtC.mjs";
import { t as Label } from "./label-De9MH1fh.mjs";
import { i as Panel, r as EmptyState, t as AdminPage } from "./shell-BIHQY1L1.mjs";
import { O as adminSaveMedia, l as adminDeleteMedia } from "./admin-Kg4HPn2H.mjs";
import { t as Route } from "./admin.media-CNejrgpG.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.media-DMzMK5uV.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var categories = [
	{
		value: "office",
		label: "Office and company"
	},
	{
		value: "management",
		label: "Management team"
	},
	{
		value: "recruitment",
		label: "Recruitment activities"
	},
	{
		value: "training_centre",
		label: "Training centre"
	},
	{
		value: "training_session",
		label: "Training sessions"
	},
	{
		value: "events",
		label: "Company events"
	},
	{
		value: "success",
		label: "Candidate success stories"
	}
];
function MediaAdminPage() {
	const assets = Route.useLoaderData();
	const router = useRouter();
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [message, setMessage] = (0, import_react.useState)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AdminPage, {
		title: "Photographs and video",
		intro: "What appears in the public gallery. Nobody should appear in a photograph here without having agreed to it — that applies to staff, trainees and candidates alike.",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			method: "post",
			id: "media-form",
			className: "space-y-6 p-8",
			onSubmit: (event) => {
				event.preventDefault();
				const target = event.currentTarget;
				const form = new FormData(target);
				if (editing) form.set("id", editing.id);
				const selected = form.get("file");
				if (selected instanceof File && selected.size > 4194304) {
					setMessage("Choose an image up to 4 MB.");
					return;
				}
				form.set("published", form.get("published") === "on" ? "true" : "false");
				setBusy(true);
				setMessage(null);
				adminSaveMedia({ data: form }).then((result) => {
					setMessage(result.ok ? "Saved." : Object.values(result.fieldErrors ?? {})[0] || result.message);
					if (result.ok) {
						target.reset();
						setEditing(null);
						router.invalidate();
					}
				}).catch(() => setMessage("Could not confirm the upload. Check the gallery before retrying.")).finally(() => setBusy(false));
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-6 sm:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "file",
							children: editing ? "Replacement image (optional)" : "Photo or video cover"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "file",
							name: "file",
							type: "file",
							accept: "image/jpeg,image/png,image/webp",
							required: !editing,
							className: "mt-2 cursor-pointer file:mr-4 file:rounded-full file:border-0 file:bg-secondary file:px-4 file:py-1.5 file:text-sm file:font-semibold file:text-primary"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1.5 text-xs text-muted-foreground",
							children: "Up to 4 MB. Use the original file, not a screenshot of it."
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "category",
						children: "Category"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
						id: "category",
						name: "category",
						defaultValue: editing?.category ?? "office",
						className: "mt-2 h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-ink",
						children: categories.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: category.value,
							children: category.label
						}, category.value))
					})] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "alt",
						children: "What the photograph shows"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "alt",
						name: "alt",
						defaultValue: editing?.alt,
						required: true,
						maxLength: 300,
						className: "mt-2"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1.5 text-xs text-muted-foreground",
						children: "Read aloud to visitors who cannot see the image, so describe it plainly: \"Trainees welding in the centre workshop\"."
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "caption",
					children: "Caption"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					id: "caption",
					name: "caption",
					defaultValue: editing?.caption,
					maxLength: 600,
					className: "mt-2"
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "videoUrl",
						children: "Approved video link (optional)"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "videoUrl",
						type: "url",
						name: "videoUrl",
						defaultValue: editing?.videoUrl,
						maxLength: 500,
						placeholder: "https://",
						className: "mt-2"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-xs text-muted-foreground",
						children: "This opens the video on its host. Upload only media cleared for public use. Hiding an item removes it from the gallery, but its image URL remains public."
					})
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "published",
						name: "published",
						type: "checkbox",
						defaultChecked: editing?.published ?? true,
						className: "h-4 w-4 rounded border-input"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "published",
						children: "Show in the public gallery"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-4 border-t pt-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "submit",
							disabled: busy,
							className: "inline-flex h-11 items-center gap-2 rounded-full bg-primary px-7 font-semibold text-primary-foreground disabled:opacity-60",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "h-4 w-4" }),
								" ",
								busy ? "Saving…" : editing ? "Save changes" : "Upload"
							]
						}),
						editing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: busy,
							onClick: () => {
								setEditing(null);
								setMessage(null);
							},
							children: "Cancel"
						}),
						message ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "status",
							className: "text-sm text-primary",
							children: message
						}) : null
					]
				})
			]
		}, editing?.id ?? "new") }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-10",
			children: assets.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				title: "Nothing uploaded yet",
				body: "Approved photos and linked videos will appear here."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
				children: assets.map((asset) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "overflow-hidden rounded-2xl border bg-card",
					children: [asset.url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: asset.url,
						alt: asset.alt,
						className: "aspect-[4/3] w-full object-cover"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex aspect-[4/3] items-center justify-center bg-secondary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, {
							className: "h-7 w-7 text-muted-foreground/60",
							strokeWidth: 1.5
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-medium text-ink",
							children: asset.alt
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 flex items-center justify-between",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `rounded-full px-3 py-1 text-xs font-semibold ${asset.published ? "bg-brand/15 text-ink" : "bg-secondary text-muted-foreground"}`,
									children: asset.published ? "Published" : "Hidden"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									disabled: busy,
									className: "text-sm font-semibold text-primary",
									onClick: () => {
										setEditing(asset);
										setMessage(null);
										document.getElementById("media-form")?.scrollIntoView({ block: "start" });
									},
									children: "Edit"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => {
										if (!confirm("Remove this entry from the gallery? The image file will remain in public storage.")) return;
										adminDeleteMedia({ data: { id: asset.id } }).then((result) => {
											if (!result.ok) {
												setMessage(result.message);
												return;
											}
											if (editing?.id === asset.id) setEditing(null);
											router.invalidate();
										});
									},
									"aria-label": "Delete photograph",
									className: "rounded-full p-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
								})
							]
						})]
					})]
				}, asset.id))
			})
		})]
	});
}
//#endregion
export { MediaAdminPage as component };
