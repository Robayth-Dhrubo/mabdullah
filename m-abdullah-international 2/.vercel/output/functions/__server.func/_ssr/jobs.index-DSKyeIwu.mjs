import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { i as useLocale, o as useT, r as useLocalPath } from "./i18n-C_OfvFpK.mjs";
import { B as defaultStringifySearch, C as useRouter, m as useRouterState, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { K as ArrowUpRight, d as Search } from "../_libs/lucide-react.mjs";
import { i as jobs_indexLoader } from "./page-loaders-C89xkStj.mjs";
import { t as PageShell } from "./page-shell-DXI6ZihS.mjs";
import { n as Section, r as SectionHead } from "./section-Dm9aeojv.mjs";
import { t as usePageData } from "./page-data-BVfwJpHo.mjs";
import { t as Flag } from "./flag-DSV2rX0V.mjs";
import { t as EmptySection } from "./empty-section-C1R2ugDL.mjs";
import { t as JobStatusBadge } from "./job-status-CsZkCcPY.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/jobs.index-DSKyeIwu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Route = createFileRoute("/jobs/")({
	loader: jobs_indexLoader,
	head: () => ({ meta: [{ title: "Job Circulars — M Abdullah International" }, {
		name: "description",
		content: "Current overseas job circulars from M Abdullah International (RL No. 2205), with destination, trade, requirements and how to apply."
	}] }),
	component: JobsPage
});
var ALL = "All";
function words(value) {
	return value.normalize("NFKC").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f\u064b-\u065f\u0640]/gu, "").normalize("NFC").replace(/[^\p{L}\p{M}\p{N}]+/gu, " ").trim();
}
function choices(jobs, field) {
	const open = new Set(jobs.filter((job) => job.status !== "closed").map((job) => job[field]));
	return Array.from(new Set(jobs.map((job) => job[field]))).sort().map((value) => ({
		value,
		archived: !open.has(value)
	}));
}
function JobsPage() {
	const localPath = useLocalPath();
	const tr = useT();
	const locale = useLocale();
	const number = new Intl.NumberFormat(locale);
	const jobs = usePageData();
	const published = (0, import_react.useMemo)(() => jobs.filter((job) => job.status !== "draft"), [jobs]);
	const countries = (0, import_react.useMemo)(() => choices(published, "country"), [published]);
	const trades = (0, import_react.useMemo)(() => choices(published, "category"), [published]);
	const router = useRouter();
	const params = useRouterState({ select: (state) => state.location.search });
	const [filters, setFilters] = (0, import_react.useState)(() => ({
		country: countries.find((c) => c.value === params.country)?.value ?? ALL,
		trade: trades.find((t) => t.value === params.trade)?.value ?? ALL,
		q: typeof params.q === "string" ? params.q.slice(0, 120) : ""
	}));
	const pending = (0, import_react.useRef)(void 0);
	(0, import_react.useEffect)(() => () => clearTimeout(pending.current), []);
	function update(next) {
		setFilters(next);
		clearTimeout(pending.current);
		function save() {
			pending.current = void 0;
			const result = { ...params };
			for (const key of [
				"country",
				"trade",
				"q"
			]) {
				const value = next[key].trim();
				if (!value || key !== "q" && value === ALL) delete result[key];
				else result[key] = value;
			}
			router.navigate({
				href: localPath("/jobs") + defaultStringifySearch(result),
				replace: true,
				resetScroll: false
			});
		}
		if (next.q && next.q !== filters.q) pending.current = setTimeout(save, 280);
		else save();
	}
	const { country, trade, q } = filters;
	const filtering = Boolean(q || country !== ALL || trade !== ALL);
	const index = (0, import_react.useMemo)(() => published.map((job) => ({
		job,
		text: words([
			job.title,
			job.category,
			job.country,
			job.summary
		].flatMap((text) => [text, tr(text)]).join(" "))
	})), [published, tr]);
	const terms = words(q).split(" ").filter(Boolean);
	const matches = index.filter(({ job, text }) => (country === ALL || job.country === country) && (trade === ALL || job.category === trade) && terms.every((term) => text.includes(term))).map(({ job }) => job);
	const filtered = matches.filter((job) => job.status !== "closed");
	const archivedJobs = matches.filter((job) => job.status === "closed");
	const activeCount = published.filter((job) => job.status !== "closed").length;
	const resultLabel = tr("Open");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageShell, {
		title: "Current job circulars",
		intro: "Review the requirements and closing date before applying.",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, { children: !published.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptySection, {
				title: "No open vacancies",
				body: "Check back for new job circulars or contact the office to verify an offer."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					role: "search",
					"aria-label": tr("Search jobs"),
					className: "grid grid-cols-2 items-end gap-3 md:grid-cols-[2fr_1fr_1fr] md:gap-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "col-span-2 text-sm font-semibold md:col-span-1",
							children: [tr("Search jobs"), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "relative mt-1.5 block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
									"aria-hidden": "true",
									className: "absolute start-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "h-12 w-full rounded-xl border border-ink/25 bg-card ps-11 pe-3 text-base font-normal placeholder:text-muted-foreground",
									type: "search",
									value: q,
									maxLength: 120,
									onBlur: () => {
										if (pending.current !== void 0) update(filters);
									},
									onChange: (e) => update({
										...filters,
										q: e.target.value
									}),
									placeholder: tr("Job title, trade or country")
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(JobFilter, {
							label: "Destination",
							options: countries,
							value: country,
							onChange: (value) => update({
								...filters,
								country: value
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(JobFilter, {
							label: "Trade",
							options: trades,
							value: trade,
							onChange: (value) => update({
								...filters,
								trade: value
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-3 flex min-h-11 flex-wrap items-center justify-between gap-x-3 gap-y-1 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						role: "status",
						"aria-atomic": "true",
						className: "flex flex-wrap items-center gap-x-3 gap-y-1 text-muted-foreground",
						children: [activeCount > 0 && (filtered.length > 0 || archivedJobs.length === 0) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: locale === "en" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							number.format(filtered.length),
							" of",
							" ",
							number.format(activeCount),
							" ",
							tr("active")
						] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							resultLabel,
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("bdi", {
								dir: "ltr",
								children: [
									number.format(filtered.length),
									" /",
									" ",
									number.format(activeCount)
								]
							})
						] }) }), archivedJobs.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							className: "inline-flex min-h-10 items-center gap-1.5 font-semibold text-primary underline-offset-4 hover:underline",
							href: "#archive",
							children: [
								tr("Archive"),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-full bg-secondary px-2 text-xs",
									children: number.format(archivedJobs.length)
								})
							]
						})]
					}), filtering && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => update({
							q: "",
							country: ALL,
							trade: ALL
						}),
						className: "min-h-11 font-semibold text-primary hover:underline",
						children: tr("Clear filters")
					})]
				}),
				filtered.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 grid gap-5 " + (filtered.length < 2 ? "max-w-2xl" : filtered.length === 2 ? "md:grid-cols-2" : "md:grid-cols-2 lg:grid-cols-3"),
					children: filtered.map((job) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(JobCard, { job }, job.slug))
				}) : !archivedJobs.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 rounded-2xl border bg-card p-8 text-center",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-xl font-semibold text-ink",
						children: tr("No circular matches that combination.")
					})
				}) : !filtering ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptySection, {
					title: "No open vacancies",
					body: "Check back for new job circulars or contact the office to verify an offer."
				}) : null
			] }) }),
			archivedJobs.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
				id: "archive",
				tone: "surface",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
					eyebrow: "Archive",
					title: "Closed circulars.",
					intro: "Kept for reference. These are not open and cannot be applied to."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8 space-y-4",
					children: archivedJobs.map((job) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: localPath("/jobs/" + encodeURIComponent(job.slug)),
						className: "flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-card px-6 py-5 transition-colors hover:border-primary/30",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, {
								country: job.country,
								size: 28,
								className: "!ring-border"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-base font-semibold text-ink",
								children: tr(job.title)
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted-foreground",
								children: [
									tr(job.country),
									" · ",
									tr(job.category)
								]
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(JobStatusBadge, { status: job.status })]
					}, job.slug))
				})]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: localPath("/apply"),
					className: "inline-flex items-center gap-2 font-semibold text-primary hover:underline",
					children: [
						tr("Submit your CV"),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4" })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: localPath("/notices"),
					className: "inline-flex items-center gap-2 font-semibold text-primary hover:underline",
					children: [
						tr("Interview announcements"),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4" })
					]
				})]
			}) })
		]
	});
}
function JobFilter({ label, options, value, onChange }) {
	const tr = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: "min-w-0 text-sm font-semibold",
		children: [tr(label), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
			className: "mt-1.5 block h-12 w-full truncate rounded-xl border border-ink/25 bg-card px-3 text-base font-normal",
			value,
			onChange: (event) => onChange(event.target.value),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
				value: ALL,
				children: tr(ALL)
			}), options.map(({ value, archived }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
				value,
				children: [tr(value), archived ? " · " + tr("Closed") : ""]
			}, value))]
		})]
	});
}
function JobCard({ job }) {
	const tr = useT();
	const localPath = useLocalPath();
	const locale = useLocale();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
		href: localPath("/jobs/" + encodeURIComponent(job.slug)),
		className: "group flex flex-col overflow-hidden rounded-2xl border bg-card transition-[border-color,box-shadow] hover:border-primary/40 hover:shadow-soft",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative aspect-[5/2] max-h-64 overflow-hidden bg-ink",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: job.img,
					alt: "",
					loading: "lazy",
					width: 800,
					height: 500,
					className: "h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-card-overlay" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "absolute bottom-4 start-5 flex items-center gap-2 text-sm font-semibold text-ink-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, {
							country: job.country,
							size: 20
						}),
						" ",
						tr(job.country)
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-1 flex-col p-5 sm:p-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary",
						children: tr(job.category)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(JobStatusBadge, { status: job.status })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-3 font-display text-xl font-semibold leading-snug text-ink group-hover:text-primary",
					children: tr(job.title)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 mb-4 text-[0.95rem] leading-relaxed text-muted-foreground",
					children: tr(job.summary)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-auto flex flex-wrap items-center justify-between gap-2 border-t pt-4 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-muted-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							new Intl.NumberFormat(locale).format(job.vacancies),
							" ",
							tr("vacancies")
						] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "inline-flex items-center gap-1 font-semibold text-primary",
						children: [
							tr("View circular"),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4" })
						]
					})]
				})
			]
		})]
	});
}
//#endregion
export { Route as n, JobsPage as t };
