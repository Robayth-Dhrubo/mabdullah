import { s as localePath } from "./language-GJ7Ijbtb.mjs";
import { i as useLocale, o as useT, r as useLocalPath } from "./i18n-C_OfvFpK.mjs";
import { y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { J as ArrowLeft, K as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { a as jobs_slugLoader } from "./page-loaders-C89xkStj.mjs";
import { n as whatsappLink, t as useSiteSettings } from "./use-settings-B-1yVTnV.mjs";
import { t as PageShell } from "./page-shell-DXI6ZihS.mjs";
import { n as Section } from "./section-Dm9aeojv.mjs";
import { t as usePageData } from "./page-data-BVfwJpHo.mjs";
import { t as Flag } from "./flag-DSV2rX0V.mjs";
import { t as JobStatusBadge } from "./job-status-CsZkCcPY.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/jobs._slug-Ha6k3E_w.js
var import_jsx_runtime = require_jsx_runtime();
var Route = createFileRoute("/jobs/$slug")({
	loader: jobs_slugLoader,
	head: ({ loaderData }) => ({ meta: [{ title: loaderData ? `${loaderData.job.title} — ${loaderData.job.country} — M Abdullah International` : "Job circular — M Abdullah International" }, {
		name: "description",
		content: loaderData?.job.summary ?? "Overseas job circular."
	}] }),
	component: JobDetailPage
});
function JobDetailPage() {
	const tr = useT();
	const localPath = useLocalPath();
	const { job, others } = usePageData();
	const whatsapp = whatsappLink(useSiteSettings());
	const locale = useLocale();
	const applyPath = localePath("/apply", locale);
	const canApply = job.status === "open" || job.status === "closing-soon";
	const related = others.filter((other) => other.slug !== job.slug);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageShell, {
		eyebrow: `${tr(job.country)} · ${tr(job.category)}`,
		title: job.title,
		intro: job.summary,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, { children: [
			tr(job.title) !== job.title && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-4 text-sm text-muted-foreground",
				translate: "no",
				dir: "auto",
				children: job.title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: localPath("/jobs"),
					className: "inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-primary hover:underline",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "h-4 w-4" }),
						" ",
						tr("All job circulars")
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(JobStatusBadge, { status: job.status })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3 flex flex-col gap-4 rounded-2xl bg-secondary p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-[0.95rem] leading-relaxed text-ink",
					children: job.status === "closed" ? tr("This circular is closed. Submit your CV and we will contact you when something in your trade opens.") : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: tr("Closing date") }),
						" · ",
						job.deadline ?? tr("Stated by the office")
					] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: canApply ? `${applyPath}?job=${encodeURIComponent(job.slug)}` : applyPath,
					className: "inline-flex min-h-12 w-full shrink-0 px-6 py-2 text-center sm:w-auto items-center justify-center gap-2 rounded-full bg-primary font-semibold text-primary-foreground",
					children: [tr(canApply ? "Apply with your CV" : "Register your CV"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4" })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 grid items-start gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Block, {
							title: "Compensation and terms",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
								className: "divide-y rounded-2xl border bg-card",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Salary",
										value: job.salary ?? "Stated by the office"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Working hours",
										value: job.hours
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Contract",
										value: job.contract
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
										label: "Vacancies",
										value: new Intl.NumberFormat(locale).format(job.vacancies)
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-5 space-y-2.5",
								children: job.benefits.map((benefit) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-start gap-2.5 text-sm text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" }), tr(benefit)]
								}, tr(benefit)))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Block, {
							title: "Who can apply",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-2.5",
								children: job.qualifications.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-start gap-2.5 text-sm text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" }), tr(item)]
								}, tr(item)))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
								className: "mt-5 divide-y rounded-2xl border bg-card",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Experience",
									value: job.experience
								}), job.age ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
									label: "Age",
									value: job.age
								}) : null]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Block, {
							title: "Documents to bring",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "space-y-2.5",
								children: job.documents.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "flex items-start gap-2.5 text-sm text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" }), tr(item)]
								}, tr(item)))
							})
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "space-y-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border bg-card p-5 md:p-7",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
								className: "space-y-4 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									label: "Interview",
									value: job.interview
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
									label: "Published",
									value: job.publishedOn
								})]
							}),
							job.employer ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-4 text-sm text-muted-foreground",
								children: [
									tr("Employer:"),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-ink",
										children: job.employer
									})
								]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 text-sm text-muted-foreground",
								children: tr("The employer's name is published only where the employer has approved it. Ask the office.")
							}),
							job.posterUrl?.startsWith("https://") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: job.posterUrl,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "mt-4 inline-flex font-semibold text-primary underline",
								children: tr("View original circular")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: localPath("/contact"),
								className: "mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-full border font-semibold text-ink",
								children: tr("Contact us")
							}),
							whatsapp && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: whatsapp,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "mt-3 flex min-h-12 items-center justify-center rounded-full bg-primary px-4 text-center text-sm font-semibold text-primary-foreground",
								children: tr("WhatsApp us")
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-2xl border bg-card p-7",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-base font-semibold text-ink",
							children: tr("Check before you pay")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-relaxed text-muted-foreground",
							children: tr("This circular is published under recruitment licence RL No. 2205. Nobody is authorised to collect money for it outside our offices. Ask for a receipt for every payment you make.")
						})]
					})]
				})]
			})
		] }), related.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
			tone: "surface",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl font-semibold text-ink",
				children: tr("Other open circulars")
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 space-y-4",
				children: related.map((other) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: localPath("/jobs/" + encodeURIComponent(other.slug)),
					className: "flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-card px-6 py-5 transition-colors hover:border-primary/30",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, {
							country: other.country,
							size: 28,
							className: "!ring-border"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-base font-semibold text-ink",
							children: tr(other.title)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted-foreground",
							children: [
								tr(other.country),
								" · ",
								tr(other.category)
							]
						})] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(JobStatusBadge, { status: other.status })]
				}, other.slug))
			})]
		}) : null]
	});
}
function Block({ title, children }) {
	const tr = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
		className: "font-display text-xl font-semibold text-ink",
		children: tr(title)
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "mt-4",
		children
	})] });
}
function Row({ label, value }) {
	const tr = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 px-4 py-3 sm:px-5 sm:py-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
			className: "text-sm text-muted-foreground",
			children: tr(label)
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
			className: "text-[0.95rem] font-medium text-ink",
			children: (label === "Salary" || label === "Published") && /\p{N}/u.test(value) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("bdi", {
				translate: "no",
				children: value
			}) : tr(value)
		})]
	});
}
function Stat({ label, value }) {
	const tr = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
		className: "text-sm font-medium text-muted-foreground",
		children: tr(label)
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
		className: "mt-1 font-medium text-ink",
		children: (label === "Salary" || label === "Published") && /\p{N}/u.test(value) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("bdi", {
			translate: "no",
			children: value
		}) : tr(value)
	})] });
}
//#endregion
export { Route as n, JobDetailPage as t };
