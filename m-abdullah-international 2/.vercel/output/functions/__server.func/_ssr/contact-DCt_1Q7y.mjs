import { i as __toESM } from "../_runtime.mjs";
import { S as phones, b as offices, d as emails } from "./site-nav-K9KHstmZ.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { a as useLocalized, o as useT, r as useLocalPath } from "./i18n-C_OfvFpK.mjs";
import { y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { C as Mail, F as Clock, S as MapPin, _ as Phone, b as MessageCircle } from "../_libs/lucide-react.mjs";
import { f as submitEnquiry } from "./public-BDzOXN3F.mjs";
import { n as whatsappLink, t as useSiteSettings } from "./use-settings-B-1yVTnV.mjs";
import { t as useFormReady } from "./use-form-ready-DHUFYCrU.mjs";
import { t as PageShell } from "./page-shell-DXI6ZihS.mjs";
import { n as Section, r as SectionHead } from "./section-Dm9aeojv.mjs";
import { i as TextField, n as SelectField, r as TextAreaField } from "./form-field-DcWHoHcY.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-DCt_1Q7y.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Route = createFileRoute("/contact")({
	head: () => ({ meta: [{ title: "Contact Us — M Abdullah International" }, {
		name: "description",
		content: "Offices in Motijheel and Purana Paltan, Dhaka. Phone numbers, email addresses and an enquiry form for candidates and employers."
	}] }),
	component: ContactPage
});
var tel = (number) => `tel:${number.replace(/[^+\d]/g, "")}`;
function ContactPage() {
	const localPath = useLocalPath();
	const tr = useT();
	const emails$1 = useLocalized(emails);
	const offices$1 = useLocalized(offices);
	const phones$1 = useLocalized(phones);
	const settings = useSiteSettings();
	const whatsapp = whatsappLink(settings);
	const maps = [settings.mapsMain, settings.mapsSecond];
	const [sent, setSent] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)(null);
	const [fieldErrors, setFieldErrors] = (0, import_react.useState)({});
	const { intakeEnabled, destinations, trades } = settings;
	const ready = useFormReady();
	const [busy, setBusy] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageShell, {
		breadcrumb: "Home / Contact",
		eyebrow: "Contact",
		title: "Talk to the office, not to a middleman.",
		intro: "These are our verified channels. Anyone collecting money or documents in our name elsewhere is not acting for us.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-12 lg:grid-cols-[1fr_1.1fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
						eyebrow: "Offices",
						title: "Two addresses in Dhaka."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8 space-y-5",
						children: offices$1.map((office, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "rounded-2xl border bg-card p-7",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow text-primary",
								children: office.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-3 flex gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
									className: "mt-0.5 h-5 w-5 shrink-0 text-muted-foreground",
									strokeWidth: 1.5
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-base leading-relaxed text-ink",
									children: office.address
								}), maps[index] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: maps[index],
									target: "_blank",
									rel: "noreferrer noopener",
									className: "mt-2 inline-flex text-sm font-semibold text-primary hover:underline",
									children: tr("Open in Google Maps")
								}) : null] })]
							})]
						}, office.address))
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl font-semibold text-ink",
						children: tr("Phone")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-5 space-y-3",
						children: phones$1.map((phone) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center justify-between gap-4 rounded-2xl border bg-card px-6 py-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {
									className: "h-4 w-4 text-muted-foreground",
									strokeWidth: 1.5
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: tel(phone.number),
									className: "font-medium text-ink hover:text-primary",
									children: phone.number
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-muted-foreground",
								children: phone.place
							})]
						}, phone.number))
					})] }),
					whatsapp || settings.openingHours ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3",
						children: [whatsapp ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: whatsapp,
							target: "_blank",
							rel: "noreferrer noopener",
							className: "flex items-center gap-3 rounded-2xl border bg-card px-6 py-4 font-medium text-ink hover:border-primary/30",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {
								className: "h-4 w-4 text-muted-foreground",
								strokeWidth: 1.5
							}), tr("Message us on WhatsApp")]
						}) : null, settings.openingHours ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex items-center gap-3 rounded-2xl border bg-card px-6 py-4 text-sm text-ink",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
								className: "h-4 w-4 shrink-0 text-muted-foreground",
								strokeWidth: 1.5
							}), tr(settings.openingHours)]
						}) : null]
					}) : null,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-xl font-semibold text-ink",
						children: tr("Email")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-5 space-y-3",
						children: emails$1.map((email) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-card px-6 py-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
									className: "h-4 w-4 text-muted-foreground",
									strokeWidth: 1.5
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: `mailto:${email.address}`,
									className: "font-medium text-ink hover:text-primary",
									children: email.address
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-muted-foreground",
								children: email.label
							})]
						}, email.address))
					})] })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border bg-card p-8 md:p-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-2xl font-semibold text-ink",
					children: tr("Send an enquiry")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm leading-relaxed text-muted-foreground",
					children: tr("For a specific job circular, submit your CV instead — it reaches the recruitment desk with your trade and documents attached.")
				})] }), sent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 rounded-2xl border border-brand/40 bg-brand/10 p-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-lg font-semibold text-ink",
						children: tr("Thank you — your enquiry is with the office")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm leading-relaxed text-ink",
						children: tr("Somebody will get back to you on the number you gave. If it is urgent, call the office directly rather than waiting.")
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
								href: phones$1[0] ? tel(phones$1[0].number) : "#offices",
								children: tr("call the office")
							}),
							"."
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						method: "post",
						className: "mt-8 space-y-6",
						onSubmit: (event) => {
							event.preventDefault();
							const form = new FormData(event.currentTarget);
							const text = (key) => String(form.get(key) ?? "");
							setBusy(true);
							setError(null);
							setFieldErrors({});
							submitEnquiry({ data: {
								consent: form.has("consent"),
								name: text("name"),
								phone: text("phone"),
								email: text("email"),
								countrySlug: text("country") || void 0,
								categorySlug: text("category") || void 0,
								message: text("message")
							} }).then((result) => {
								if (result.ok) setSent(true);
								else {
									setError(result.message);
									setFieldErrors(result.fieldErrors ?? {});
								}
							}).catch(() => setError("Could not confirm your submission. Please contact the office before resending.")).finally(() => setBusy(false));
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextField, {
								id: "name",
								label: "Full name",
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
									id: "email",
									label: "Email address",
									type: "email",
									autoComplete: "email"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-6 sm:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
									id: "country",
									label: "Country of interest",
									options: destinations.filter((c) => !c.isTarget).map((c) => ({
										value: c.slug,
										label: c.name
									}))
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectField, {
									id: "category",
									label: "Job category",
									options: trades.map((c) => ({
										value: c.slug,
										label: c.name
									}))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TextAreaField, {
								id: "message",
								label: "Message",
								required: true,
								placeholder: "Tell us your trade, your experience and what you are looking for."
							}),
							error ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive",
								children: [error, Object.values(fieldErrors).length > 0 ? ` ${Object.values(fieldErrors).join(" ")}` : ""]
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
								children: tr(busy ? "Sending…" : "Send enquiry")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs leading-relaxed text-muted-foreground",
								children: [
									tr("We use what you send only to answer your enquiry. See the"),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: localPath("/privacy"),
										className: "text-primary hover:underline",
										children: tr("privacy policy")
									}),
									"."
								]
							})
						]
					})]
				})]
			})]
		}) })
	});
}
//#endregion
export { Route as n, ContactPage as t };
