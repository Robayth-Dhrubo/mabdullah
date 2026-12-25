import { C as profile, M as values, N as vision, c as credentials, g as leadership, k as strengths, y as mission } from "./site-nav-K9KHstmZ.mjs";
import { a as useLocalized, o as useT, r as useLocalPath } from "./i18n-C_OfvFpK.mjs";
import { x as Link, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { K as ArrowUpRight, V as Check } from "../_libs/lucide-react.mjs";
import { t as hero_workforce_v2_default } from "./hero-workforce-v2-BvRg9jrZ.mjs";
import { t as training_workshop_default } from "./training-workshop-BNly3F_s.mjs";
import { t as PageShell } from "./page-shell-DXI6ZihS.mjs";
import { n as Section, r as SectionHead, t as NoteBand } from "./section-Dm9aeojv.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/about-Dyh9WEKs.js
var import_jsx_runtime = require_jsx_runtime();
var Route = createFileRoute("/about")({
	head: () => ({ meta: [{ title: "About Us — M Abdullah International" }, {
		name: "description",
		content: "Established in 2016, a government-approved manpower recruiting agency in Bangladesh, licence RL No. 2205."
	}] }),
	component: AboutPage
});
function AboutPage() {
	const localPath = useLocalPath();
	const tr = useT();
	const credentials$1 = useLocalized(credentials);
	const leadership$1 = useLocalized(leadership);
	const mission$1 = useLocalized(mission);
	const profile$1 = useLocalized(profile);
	const strengths$1 = useLocalized(strengths);
	const values$1 = useLocalized(values);
	const vision$1 = useLocalized(vision);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageShell, {
		breadcrumb: "Home / About",
		eyebrow: "About the company",
		title: "A decade of licensed recruitment.",
		intro: "Company history, leadership, values and the credentials behind the work.",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid items-start gap-12 lg:grid-cols-[1.1fr_1fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
						eyebrow: "Company overview",
						title: "Who we are."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 text-lg leading-relaxed text-muted-foreground",
						children: profile$1.intro
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-lg leading-relaxed text-muted-foreground",
						children: tr("Our workforce spans construction, hospitality, manufacturing, healthcare support and agriculture — electricians, welders, masons, drivers, cleaners, nurses, cooks and more.")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
						className: "mt-10 overflow-hidden rounded-2xl border",
						children: [
							["Company name", profile$1.name],
							["Established", String(profile$1.established)],
							["Recruitment licence", profile$1.licence],
							["Business", profile$1.business],
							["Country of origin", profile$1.origin]
						].map(([label, value], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `flex items-center justify-between gap-6 px-5 py-4 text-sm ${i % 2 === 0 ? "bg-secondary/50" : "bg-card"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
								className: "text-muted-foreground",
								children: tr(label ?? "")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "text-right font-semibold text-ink",
								children: value
							})]
						}, label))
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: hero_workforce_v2_default,
					alt: "Workers on a construction site",
					loading: "lazy",
					width: 900,
					height: 1100,
					className: "aspect-[4/5] w-full rounded-3xl object-cover shadow-soft"
				})]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
				tone: "surface",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
						eyebrow: "Mission, vision and values",
						title: "What we work towards."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-10 grid gap-6 lg:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-3xl bg-ink p-9",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow mb-4 text-cyan",
								children: tr("Our vision")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-lg leading-relaxed text-ink-foreground/85",
								children: vision$1
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-3xl border bg-card p-9",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow mb-4 text-primary",
								children: tr("Our mission")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-4",
								children: mission$1.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex gap-3 text-base leading-relaxed text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "mt-1 h-4 w-4 shrink-0 text-primary" }), item]
								}, item))
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 flex flex-wrap gap-3",
						children: values$1.map((value) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-full border bg-card px-4 py-2 text-sm font-medium text-ink",
							children: value
						}, value))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
					eyebrow: "Management",
					title: "The people responsible.",
					intro: "Two people carry the company and its overseas operations."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 grid gap-6 lg:grid-cols-2",
					children: leadership$1.map((person) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
						className: "overflow-hidden rounded-3xl border bg-card",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-8",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "eyebrow mb-3 text-primary",
									children: person.role
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-2xl font-semibold text-ink",
									children: person.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4 text-base leading-relaxed text-muted-foreground",
									children: person.bio
								})
							]
						})
					}, person.name))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: localPath("/team"),
					className: "mt-8 inline-flex items-center gap-2 font-semibold text-primary hover:underline",
					children: [
						tr("Meet the whole team"),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4" })
					]
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
				tone: "ink",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
					eyebrow: "Why choose us",
					light: true,
					title: "Strengths employers and candidates rely on."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
					children: strengths$1.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border border-ink-foreground/10 bg-ink-foreground/5 p-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-semibold text-ink-foreground",
							children: item.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-relaxed text-ink-foreground/70",
							children: item.body
						})]
					}, item.title))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid items-start gap-12 lg:grid-cols-[1fr_1.1fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: training_workshop_default,
					alt: "Trainees at the technical training centre",
					loading: "lazy",
					width: 900,
					height: 700,
					className: "aspect-[4/3] w-full rounded-3xl object-cover shadow-soft"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
						eyebrow: "Licences and memberships",
						title: "Credentials, and whose they are.",
						intro: "Documents are published only once the company confirms they are current and approved for public display."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-8 space-y-4",
						children: credentials$1.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "rounded-2xl border bg-card p-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-semibold text-ink",
										children: tr(item.name)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary",
										children: item.detail
									}),
									item.heldBy ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-ink",
										children: [
											tr("Held by"),
											" ",
											item.heldBy
										]
									}) : null
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-sm text-muted-foreground",
								children: item.issuer
							})]
						}, item.name))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NoteBand, { children: tr("IATA and ATAB accreditation belongs to Fast Fly, our travel sister concern, not to the recruitment agency. We keep the two separate so nobody is misled about which company holds which credential.") })
					})
				] })]
			}) })
		]
	});
}
//#endregion
export { Route as n, AboutPage as t };
