import { i as __toESM } from "../_runtime.mjs";
import { l as demandSteps } from "./site-nav-K9KHstmZ.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { a as useLocalized, o as useT, r as useLocalPath } from "./i18n-C_OfvFpK.mjs";
import { y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { p as submitManpowerRequest } from "./public-BDzOXN3F.mjs";
import { t as useSiteSettings } from "./use-settings-B-1yVTnV.mjs";
import { t as useFormReady } from "./use-form-ready-DHUFYCrU.mjs";
import { t as PageShell } from "./page-shell-DXI6ZihS.mjs";
import { n as Section, r as SectionHead, t as NoteBand } from "./section-Dm9aeojv.mjs";
import { i as TextField, n as SelectField, r as TextAreaField } from "./form-field-DcWHoHcY.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/request-manpower-B08Z0rk3.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Route = createFileRoute("/request-manpower")({
	head: () => ({ meta: [{ title: "Request Manpower — M Abdullah International" }, {
		name: "description",
		content: "Send your manpower requirement: trades, headcount, terms and timeline. We reply with what we can supply and by when."
	}] }),
	component: RequestManpowerPage
});
var timelines = [
	"Within 1 month",
	"1 to 3 months",
	"3 to 6 months",
	"Planning ahead, no fixed date"
];
function RequestManpowerPage() {
	const localPath = useLocalPath();
	const tr = useT();
	const { destinations, trades: workerCategories } = useSiteSettings();
	const activeCountries = destinations.filter((c) => !c.isTarget);
	const demandSteps$1 = useLocalized(demandSteps);
	const [sent, setSent] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const { intakeEnabled } = useSiteSettings();
	const ready = useFormReady();
	const [busy, setBusy] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageShell, {
		title: "Request manpower",
		intro: "The more precise the brief, the more useful our answer. Salary and terms stay between us until you approve what we publish.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid items-start gap-7 lg:gap-12 lg:grid-cols-[1.3fr_1fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "min-w-0 rounded-2xl border bg-card p-5 sm:p-8 lg:p-10",
				children: sent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-brand/40 bg-brand/10 p-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-lg font-semibold text-ink",
						children: tr("Your requirement is with us")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm leading-relaxed text-ink",
						children: tr("We will come back to you with what we can realistically supply and by when — including if the answer is that we cannot.")
					})]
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
							const text = (key) => String(form.get(key) ?? "");
							setBusy(true);
							setError(null);
							submitManpowerRequest({ data: {
								consent: form.has("consent"),
								company: text("company"),
								contactName: text("contactName"),
								position: text("position"),
								email: text("email"),
								phone: text("phone"),
								countrySlug: text("countrySlug") || void 0,
								categorySlug: text("categorySlug"),
								headcount: Number(text("headcount") || 0),
								timeline: text("timeline"),
								roles: text("roles"),
								terms: text("terms"),
								message: text("message")
							} }).then((result) => {
								if (result.ok) setSent(true);
								else setError(result.message);
							}).catch(() => setError("Could not confirm your submission. Please contact the office before resending.")).finally(() => setBusy(false));
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
								className: "space-y-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
										className: "font-display text-xl font-semibold text-ink",
										children: tr("Your company")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
										id: "company",
										label: "Company name",
										required: true,
										autoComplete: "organization"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-6 sm:grid-cols-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											id: "contactName",
											label: "Contact person",
											required: true,
											autoComplete: "name"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											id: "position",
											label: "Position",
											autoComplete: "organization-title"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-6 sm:grid-cols-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											id: "email",
											label: "Email address",
											type: "email",
											required: true,
											autoComplete: "email"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											id: "phone",
											label: "Phone or WhatsApp",
											type: "tel",
											required: true,
											autoComplete: "tel"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
										id: "countrySlug",
										label: "Country of operation",
										options: activeCountries.map((country) => ({
											value: country.slug,
											label: country.name
										})),
										hint: "If your country is not listed, use the message field — we may still be able to help."
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
								className: "space-y-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
										className: "font-display text-xl font-semibold text-ink",
										children: tr("The requirement")
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-6 sm:grid-cols-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
											id: "categorySlug",
											label: "Trade group",
											options: workerCategories.map((category) => ({
												value: category.slug,
												label: category.name
											})),
											required: true
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
											id: "headcount",
											label: "Headcount",
											type: "number",
											required: true,
											placeholder: "For example 40"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
										id: "timeline",
										label: "When do you need them on site?",
										options: timelines,
										required: true
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextAreaField, {
										id: "roles",
										label: "Roles and skills required",
										rows: 4,
										required: true,
										placeholder: "Specific trades, certificates, years of experience, any licence requirements."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextAreaField, {
										id: "terms",
										label: "Salary, benefits and contract terms",
										rows: 4,
										required: true,
										placeholder: "Monthly salary and currency, accommodation, food, transport, working hours, overtime, contract length."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextAreaField, {
										id: "message",
										label: "Anything else",
										rows: 3
									})
								]
							}),
							error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive",
								children: error
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-start gap-3 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									name: "consent",
									required: true,
									type: "checkbox",
									className: "mt-1"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									tr("I agree to the use of my information to answer this enquiry under the"),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										className: "underline",
										href: localPath("/privacy"),
										target: "_blank",
										children: tr("privacy policy")
									}),
									"."
								] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								disabled: busy,
								className: "inline-flex h-12 w-full items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground disabled:opacity-60",
								children: tr(busy ? "Sending…" : "Send requirement")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs leading-relaxed text-muted-foreground",
								children: tr("We use what you send to answer your requirement and nothing else. Terms you share are not published without your approval.")
							})
						]
					})]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
					eyebrow: "After you send it",
					title: "How it proceeds."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-8 space-y-3",
					children: demandSteps$1.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex gap-4 rounded-2xl border bg-card px-6 py-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-primary",
							children: index + 1
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-base font-semibold text-ink",
							children: step.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm leading-relaxed text-muted-foreground",
							children: step.body
						})] })]
					}, step.title))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NoteBand, { children: tr("If we cannot fill your requirement in the time you need, we say so rather than take the demand letter and keep you waiting.") })
				})
			] })]
		}) })
	});
}
//#endregion
export { Route as n, RequestManpowerPage as t };
