import { C as profile, c as credentials, w as reasons } from "./site-nav-K9KHstmZ.mjs";
import { a as useLocalized, o as useT, r as useLocalPath } from "./i18n-C_OfvFpK.mjs";
import { y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { K as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { t as hero_workforce_v2_default } from "./hero-workforce-v2-BvRg9jrZ.mjs";
import { t as useSiteSettings } from "./use-settings-B-1yVTnV.mjs";
import { t as PageShell } from "./page-shell-DXI6ZihS.mjs";
import { n as Section, r as SectionHead } from "./section-Dm9aeojv.mjs";
import { t as Flag } from "./flag-DSV2rX0V.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/for-employers-BAq_9S-I.js
var import_jsx_runtime = require_jsx_runtime();
var Route = createFileRoute("/for-employers")({
	head: () => ({ meta: [{ title: "For Employers — M Abdullah International" }, {
		name: "description",
		content: "Hiring skilled, semi-skilled and general workers from Bangladesh: a licensed agency with its own training centre and a representative in the Gulf."
	}] }),
	component: EmployersPage
});
function EmployersPage() {
	const localPath = useLocalPath();
	const tr = useT();
	const credentials$1 = useLocalized(credentials);
	const profile$1 = useLocalized(profile);
	const { destinations, trades: workerCategories } = useSiteSettings();
	const activeCountries = destinations.filter((c) => !c.isTarget);
	const reasons$1 = useLocalized(reasons);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageShell, {
		breadcrumb: "Home / For employers",
		eyebrow: "For employers",
		title: "Workers who can do the job on day one.",
		intro: "We recruit from Bangladesh for employers in the Gulf, Europe and Asia — under our own licence, from our own candidate pool, trade-tested at our own centre.",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid items-start gap-12 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
					eyebrow: "Why us",
					title: "What you get from working with the licence holder directly."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-8 grid gap-6 sm:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
							label: "Established",
							value: String(profile$1.established)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
							label: "Recruitment licence",
							value: profile$1.licence
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
							label: "Active destinations",
							value: String(activeCountries.length)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Fact, {
							label: "Trade groups recruited",
							value: String(workerCategories.length)
						})
					]
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: hero_workforce_v2_default,
					alt: "Workers on site",
					loading: "lazy",
					width: 1600,
					height: 1100,
					className: "aspect-[4/3] w-full rounded-2xl object-cover"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3",
				children: reasons$1.map((reason) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-2xl border bg-card p-7",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-lg font-semibold text-ink",
						children: reason.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm leading-relaxed text-muted-foreground",
						children: reason.body
					})]
				}, reason.title))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
				tone: "surface",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
					eyebrow: "Where we place",
					title: "Destinations we already supply.",
					intro: "Workers we have placed are working in these markets. We will tell you honestly whether we have depth in yours."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8 flex flex-wrap gap-3",
					children: activeCountries.map((country) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-2.5 rounded-full border bg-card px-4 py-2 text-sm font-medium text-ink",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, {
							country: country.name,
							size: 20,
							className: "!ring-border"
						}), tr(country.name)]
					}, country.name))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-10 lg:grid-cols-[1.1fr_1fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
					eyebrow: "Credentials",
					title: "What we hold, and what we don't claim."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-8 space-y-4",
					children: credentials$1.map((credential) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex flex-wrap items-baseline justify-between gap-3 rounded-2xl border bg-card px-6 py-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-base font-semibold text-ink",
							children: tr(credential.name)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: credential.issuer
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "text-right",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-medium text-primary",
								children: credential.detail
							}), credential.heldBy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: [
									tr("Held by"),
									" ",
									credential.heldBy
								]
							}) : null]
						})]
					}, tr(credential.name)))
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border bg-ink p-8 md:p-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl font-semibold !text-ink-foreground",
							children: tr("Tell us what you need")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-base leading-relaxed text-ink-foreground/75",
							children: tr("Send the trades, the headcount and the timeline. We will tell you what we can realistically supply and by when — including when the answer is that we cannot.")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: localPath("/request-manpower"),
							className: "mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-brand px-6 font-semibold text-ink",
							children: [
								tr("Request manpower"),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4" })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: localPath("/ethical-recruitment"),
							className: "mt-4 block text-sm font-semibold text-brand hover:underline",
							children: tr("How we recruit, and what we will not do")
						})
					]
				})]
			}) })
		]
	});
}
function Fact({ label, value }) {
	const tr = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border bg-card px-6 py-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-xs uppercase tracking-wide text-muted-foreground",
			children: tr(label)
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "mt-1.5 font-display text-2xl font-semibold text-ink",
			children: value
		})]
	});
}
//#endregion
export { Route as n, EmployersPage as t };
