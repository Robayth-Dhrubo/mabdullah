import { T as relatedBusinesses } from "./site-nav-K9KHstmZ.mjs";
import { a as useLocalized, o as useT } from "./i18n-C_OfvFpK.mjs";
import { y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { z as CircleAlert } from "../_libs/lucide-react.mjs";
import { t as PageShell } from "./page-shell-DXI6ZihS.mjs";
import { n as Section, r as SectionHead, t as NoteBand } from "./section-Dm9aeojv.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/related-businesses-CsD2h8oe.js
var import_jsx_runtime = require_jsx_runtime();
var Route = createFileRoute("/related-businesses")({
	head: () => ({ meta: [{ title: "Related Businesses — M Abdullah International" }, {
		name: "description",
		content: "Fast Fly, our travel sister concern, and Mahbub Technical Services Est. in the UAE — separate businesses with their own licences."
	}] }),
	component: RelatedBusinessesPage
});
function RelatedBusinessesPage() {
	const tr = useT();
	const relatedBusinesses$1 = useLocalized(relatedBusinesses);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageShell, {
		breadcrumb: "Home / Related businesses",
		eyebrow: "Related businesses",
		title: "Two other companies in the group.",
		intro: "They share ownership with us, not credentials. Each operates in its own name, under its own licence, with its own contact details.",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "space-y-10",
			children: relatedBusinesses$1.map((business) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "overflow-hidden rounded-2xl border bg-card lg:flex",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: business.img,
					alt: business.name,
					loading: "lazy",
					width: 800,
					height: 600,
					className: "h-56 w-full object-cover lg:h-auto lg:w-80"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex-1 p-8 md:p-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow text-primary",
							children: business.country
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-3 font-display text-2xl font-semibold text-ink",
							children: business.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: business.tagline
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground",
							children: business.intro
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-7 grid gap-7 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow text-muted-foreground",
								children: tr("Services")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-3 space-y-2",
								children: business.services.map((service) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-start gap-2.5 text-sm text-ink",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" }), service]
								}, service))
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "eyebrow text-muted-foreground",
									children: tr("Its own credentials")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-3 space-y-2",
									children: business.credentials.map((credential) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex items-start gap-2.5 text-sm text-ink",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-gold" }), credential]
									}, credential))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4 text-xs leading-relaxed text-muted-foreground",
									children: business.credentialNote
								})
							] })]
						})
					]
				})]
			}, business.name))
		}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			tone: "surface",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-3xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
					eyebrow: "Why we separate them",
					title: "One licence does not cover another company."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 space-y-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-4 rounded-2xl border bg-card p-7",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, {
							className: "mt-0.5 h-5 w-5 shrink-0 text-gold",
							strokeWidth: 1.75
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm leading-relaxed text-ink",
							children: tr("A travel agency accreditation is not a recruitment licence, and a UAE technical services licence does not authorise recruitment anywhere. Presenting them together would overstate what each company is permitted to do — so this page keeps them apart.")
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NoteBand, { children: tr("Recruitment enquiries go to M Abdullah International under RL No. 2205. Travel and ticketing enquiries go to Fast Fly. Construction and maintenance work in the UAE goes to Mahbub Technical Services Est.") })]
				})]
			})
		})]
	});
}
//#endregion
export { Route as n, RelatedBusinessesPage as t };
