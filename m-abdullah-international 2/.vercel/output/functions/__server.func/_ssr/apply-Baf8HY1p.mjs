import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as useT, r as useLocalPath } from "./i18n-C_OfvFpK.mjs";
import { p as useLocation, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { c as ShieldCheck } from "../_libs/lucide-react.mjs";
import { d as submitApplication } from "./public-BDzOXN3F.mjs";
import { t as applyLoader } from "./page-loaders-C89xkStj.mjs";
import { t as useSiteSettings } from "./use-settings-B-1yVTnV.mjs";
import { t as useFormReady } from "./use-form-ready-DHUFYCrU.mjs";
import { t as PageShell } from "./page-shell-DXI6ZihS.mjs";
import { n as Section, t as NoteBand } from "./section-Dm9aeojv.mjs";
import { t as usePageData } from "./page-data-BVfwJpHo.mjs";
import { t as Input } from "./input-BY5p6LtC.mjs";
import { i as TextField, n as SelectField, r as TextAreaField, t as Field } from "./form-field-DcWHoHcY.mjs";
import { t as Checkbox } from "./checkbox-HbDVsu4x.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/apply-Baf8HY1p.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Route = createFileRoute("/apply")({
	loader: applyLoader,
	head: () => ({ meta: [{ title: "Submit Your CV — M Abdullah International" }, {
		name: "description",
		content: "Register with M Abdullah International. Submit your CV for a specific job circular or for general consideration."
	}] }),
	component: ApplyPage
});
var passportOptions = [
	"I hold a valid passport",
	"My passport has expired",
	"I have applied for a passport",
	"I do not have a passport yet"
];
function ApplyPage() {
	const localPath = useLocalPath();
	const tr = useT();
	const jobs = usePageData();
	const search = useLocation({ select: (location) => location.searchStr });
	const requestedJob = new URLSearchParams(search).get("job");
	const selectedJob = jobs.find((job) => job.slug === requestedJob)?.slug ?? "";
	const [reference, setReference] = (0, import_react.useState)(null);
	const [consented, setConsented] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [fieldErrors, setFieldErrors] = (0, import_react.useState)({});
	const { intakeEnabled, destinations, trades } = useSiteSettings();
	const ready = useFormReady();
	const [busy, setBusy] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageShell, {
		title: "Submit your CV",
		intro: "Apply to a specific circular, or register generally and we will contact you when something in your trade comes up.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid items-start gap-7 lg:gap-12 lg:grid-cols-[1.4fr_1fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "min-w-0 rounded-2xl border bg-card p-5 sm:p-8 lg:p-10",
				children: reference ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-brand/40 bg-brand/10 p-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-lg font-semibold text-ink",
							children: tr("Your application is with us")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-relaxed text-ink",
							children: tr("Write this reference number down. Quote it when you call, and use it to check where your application stands.")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 rounded-xl bg-card px-5 py-4 text-center font-display text-2xl font-semibold tracking-wide text-ink",
							children: reference
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: localPath("/status"),
							className: "mt-5 inline-flex font-semibold text-primary hover:underline",
							children: tr("Check your status")
						})
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
					disabled: !intakeEnabled || !ready,
					className: "min-w-0",
					children: [!intakeEnabled && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						role: "status",
						className: "mb-5 rounded-xl bg-secondary p-4 text-sm text-ink",
						children: [
							tr("Online service is currently unavailable. Please"),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "font-semibold underline",
								href: localPath("/contact"),
								children: tr("contact the office by phone")
							}),
							"."
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						method: "post",
						className: "space-y-8",
						onSubmit: (event) => {
							event.preventDefault();
							const form = new FormData(event.currentTarget);
							const cv = form.get("cv");
							if (cv instanceof File && cv.size > 4194304) {
								setError("Choose a file up to 4 MB.");
								return;
							}
							form.set("consent", consented ? "true" : "false");
							setBusy(true);
							setError(null);
							setFieldErrors({});
							submitApplication({ data: form }).then((result) => {
								if (result.ok) setReference(result.reference ?? null);
								else {
									setError(result.message);
									setFieldErrors(result.fieldErrors ?? {});
								}
							}).catch(() => setError("Could not confirm your submission. Please contact the office before resending.")).finally(() => setBusy(false));
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
								className: "space-y-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
										className: "font-display text-xl font-semibold text-ink",
										children: tr("About you")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										id: "fullName",
										label: "Full name",
										hint: "Exactly as it appears in your passport.",
										required: true,
										autoComplete: "name"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-6 sm:grid-cols-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											id: "phone",
											label: "Phone number",
											type: "tel",
											required: true,
											autoComplete: "tel"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											id: "whatsapp",
											label: "WhatsApp number",
											type: "tel",
											hint: "If it is the same, repeat it."
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										id: "email",
										label: "Email address",
										type: "email",
										autoComplete: "email"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextAreaField, {
										id: "presentAddress",
										label: "Present address",
										rows: 3,
										required: true
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
								className: "space-y-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
										className: "font-display text-xl font-semibold text-ink",
										children: tr("What you are applying for")
									}),
									requestedJob && !selectedJob && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										role: "alert",
										className: "rounded-xl border border-gold bg-gold/10 p-4 text-sm",
										children: tr("This circular is unavailable. Choose another open job or continue with general registration.")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
										id: "jobSlug",
										label: "Job circular",
										placeholder: "General registration — no specific circular",
										defaultValue: selectedJob,
										options: jobs.map((job) => ({
											value: job.slug,
											label: tr(job.title) + " — " + tr(job.country)
										})),
										hint: "Leave this as general registration if no open circular fits you."
									}, selectedJob),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-6 sm:grid-cols-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
											id: "countrySlug",
											label: "Preferred destination",
											options: destinations.filter((c) => !c.isTarget).map((country) => ({
												value: country.slug,
												label: country.name
											})),
											required: true
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
											id: "categorySlug",
											label: "Preferred job category",
											options: trades.map((category) => ({
												value: category.slug,
												label: category.name
											})),
											required: true
										})]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
								className: "space-y-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
										className: "font-display text-xl font-semibold text-ink",
										children: tr("Your background")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextAreaField, {
										id: "education",
										label: "Educational qualifications",
										rows: 3,
										required: true
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextAreaField, {
										id: "experience",
										label: "Work experience",
										rows: 4,
										required: true,
										placeholder: "Trade, years, where you worked and what you did."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										id: "languages",
										label: "Language skills",
										placeholder: "For example Bangla, Hindi, basic English"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
										id: "passportStatus",
										label: "Passport status",
										options: passportOptions,
										required: true,
										hint: "We record the status only. Do not upload your passport here."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										id: "cv",
										label: "Upload your CV",
										hint: "PDF or Word, up to 4 MB. Your CV is seen only by our recruitment staff and is never published.",
										required: true,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "cv",
											name: "cv",
											type: "file",
											accept: ".pdf,.doc,.docx",
											required: true,
											className: "cursor-pointer file:mr-4 file:rounded-full file:border-0 file:bg-secondary file:px-4 file:py-1.5 file:text-sm file:font-semibold file:text-primary"
										})
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-3 rounded-2xl border bg-secondary/60 p-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
									id: "consent",
									checked: consented,
									onCheckedChange: (value) => setConsented(value === true),
									className: "mt-0.5"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									htmlFor: "consent",
									className: "text-sm leading-relaxed text-ink",
									children: [
										tr("I agree that M Abdullah International may hold my details and my CV to consider me for overseas employment, and may share them with an employer when I am put forward for a specific job. I have read the"),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: localPath("/privacy"),
											className: "text-primary hover:underline",
											children: tr("privacy policy")
										}),
										"."
									]
								})]
							}),
							error ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: error }), Object.entries(fieldErrors).length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-2 space-y-1",
									children: Object.entries(fieldErrors).map(([field, problem]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: problem }, field))
								}) : null]
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								disabled: !consented || busy,
								className: "inline-flex h-12 w-full items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50",
								children: tr(busy ? "Sending…" : "Submit application")
							})
						]
					})]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border bg-card p-7",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {
								className: "h-7 w-7 text-primary",
								strokeWidth: 1.5
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-4 font-display text-lg font-semibold text-ink",
								children: tr("What happens to your CV")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: tr("It is stored privately and never published.") }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: tr("Only our recruitment staff can open it.") }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: tr("It goes to an employer only when you are put forward for a specific job.") }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: tr("You get a reference number you can use to check your status.") }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: tr("You can ask us to delete your details at any time.") })
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NoteBand, { children: tr("Submitting a CV is free. Nobody is authorised to charge you for registering with us, and no payment is ever required to be considered for a circular.") }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border bg-card p-7",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-base font-semibold text-ink",
								children: tr("Prefer to apply in person?")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-sm leading-relaxed text-muted-foreground",
								children: tr("Bring your CV, passport and any trade certificates to either office. We will register you there.")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: localPath("/contact"),
								className: "mt-4 inline-flex font-semibold text-primary hover:underline",
								children: tr("Office addresses")
							})
						]
					})
				]
			})]
		}) })
	});
}
//#endregion
export { Route as n, ApplyPage as t };
