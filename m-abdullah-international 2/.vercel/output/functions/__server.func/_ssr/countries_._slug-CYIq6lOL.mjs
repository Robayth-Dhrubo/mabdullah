import { i as useLocale, o as useT, r as useLocalPath } from "./i18n-C_OfvFpK.mjs";
import { B as defaultStringifySearch, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { J as ArrowLeft, K as ArrowUpRight, X as Archive, q as ArrowRight } from "../_libs/lucide-react.mjs";
import { o as loadCountry } from "./page-loaders-C89xkStj.mjs";
import { t as PageShell } from "./page-shell-DXI6ZihS.mjs";
import { t as usePageData } from "./page-data-BVfwJpHo.mjs";
import { t as Flag } from "./flag-DSV2rX0V.mjs";
import { t as JobStatusBadge } from "./job-status-CsZkCcPY.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/countries_._slug-CYIq6lOL.js
var import_jsx_runtime = require_jsx_runtime();
var Route = createFileRoute("/countries_/$slug")({
	loader: loadCountry,
	head: ({ loaderData }) => ({ meta: [{ title: loaderData ? `${loaderData.country.name} — M Abdullah International` : "M Abdullah International" }] }),
	component: CountryDetail
});
function CountryDetail() {
	const { country, jobs, archiveCount, archiveCountry, notices } = usePageData();
	const localPath = useLocalPath();
	const number = new Intl.NumberFormat(useLocale());
	const t = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageShell, {
		title: country.name,
		eyebrow: country.region,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "container-x pb-14 pt-5 text-ink sm:pb-20",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: localPath("/countries"),
				className: "mb-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {
					"aria-hidden": true,
					className: "size-4 rtl:rotate-180"
				}), t("Back to Countries")]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid items-start gap-8 lg:grid-cols-12 lg:gap-14",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lg:col-span-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative overflow-hidden rounded-2xl bg-secondary",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							className: "aspect-[5/2] w-full object-cover lg:aspect-[5/4]",
							src: country.img,
							alt: "",
							width: 800,
							height: 640
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, {
							country: country.name,
							size: 42,
							className: "absolute start-5 top-5"
						})]
					}), country.trades.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "eyebrow text-primary",
							children: t("Trades")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-3 flex flex-wrap gap-2",
							children: country.trades.map((trade) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "rounded-md bg-secondary px-3 py-1.5 text-sm font-medium",
								children: t(trade)
							}, trade))
						})]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 space-y-8 lg:col-span-7",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-2xl font-semibold sm:text-3xl",
								children: t("Open job circulars")
							}),
							jobs.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "mt-4 divide-y border-y",
								children: jobs.map((job) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: localPath("/jobs/" + encodeURIComponent(job.slug)),
									className: "group flex items-center justify-between gap-4 py-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(JobStatusBadge, { status: job.status }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "mt-3 text-lg font-semibold text-primary group-hover:underline",
												children: t(job.title)
											}),
											(job.salary || job.deadline) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground",
												children: [job.salary && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("bdi", {
													translate: "no",
													children: job.salary
												}), job.deadline && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
													t("Closing date"),
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("bdi", {
														translate: "no",
														children: job.deadline
													})
												] })]
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
										"aria-hidden": true,
										className: "size-5 shrink-0 text-primary rtl:-scale-x-100"
									})]
								}) }, job.slug))
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-4 border-s-2 border-primary/45 bg-secondary/60 px-5 py-4 leading-relaxed",
								children: t("No open circulars for this destination.")
							}),
							archiveCount > 0 && archiveCountry && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: localPath("/jobs") + defaultStringifySearch({ country: archiveCountry }) + "#archive",
								className: "mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Archive, {
										"aria-hidden": true,
										className: "size-4"
									}),
									t("Archive"),
									" · ",
									t("Closed"),
									" (",
									number.format(archiveCount),
									")"
								]
							})
						] }),
						notices.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl font-semibold sm:text-3xl",
							children: t("Notices")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-3 divide-y border-t",
							children: notices.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: localPath("/notices/" + encodeURIComponent(n.id)),
								className: "flex items-center justify-between gap-3 py-4 font-semibold text-primary hover:underline",
								children: [t(n.title), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
									"aria-hidden": true,
									className: "size-4 shrink-0 rtl:-scale-x-100"
								})]
							}) }, n.id))
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center gap-x-6 gap-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: localPath("/jobs"),
								className: "inline-flex min-h-12 items-center gap-3 rounded-full bg-primary px-6 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90",
								children: [
									t("All job circulars"),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
										"aria-hidden": true,
										className: "size-4 shrink-0 rtl:rotate-180"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: localPath("/process"),
								className: "inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline",
								children: [
									t("Process and FAQs"),
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
										"aria-hidden": true,
										className: "size-4 shrink-0 rtl:-scale-x-100"
									})
								]
							})]
						})
					]
				})]
			})]
		})
	});
}
//#endregion
export { Route as n, CountryDetail as t };
