import { i as useLocale, o as useT, r as useLocalPath } from "./i18n-C_OfvFpK.mjs";
import { y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { K as ArrowUpRight, Y as ArrowDown } from "../_libs/lucide-react.mjs";
import { t as useSiteSettings } from "./use-settings-B-1yVTnV.mjs";
import { t as PageShell } from "./page-shell-DXI6ZihS.mjs";
import { n as Section, t as NoteBand } from "./section-Dm9aeojv.mjs";
import { i as isPublicDestination } from "./publication-B9SLNLsO.mjs";
import { t as Flag } from "./flag-DSV2rX0V.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/countries-Duc9RpsT.js
var import_jsx_runtime = require_jsx_runtime();
var Route = createFileRoute("/countries")({
	head: () => ({ meta: [{ title: "Countries We Work In — M Abdullah International" }, {
		name: "description",
		content: "Destination countries across the Gulf, Europe and Asia where M Abdullah International places skilled, semi-skilled and general workers."
	}] }),
	component: CountriesPage
});
function CountriesPage() {
	const localPath = useLocalPath();
	const tr = useT();
	const locale = useLocale();
	const { destinations } = useSiteSettings();
	const active = destinations.filter(isPublicDestination);
	const number = new Intl.NumberFormat(locale);
	const regions = Array.from(new Set(active.map((c) => c.region)), (name, i) => ({
		id: "region-" + (i + 1),
		name,
		countries: active.filter((c) => c.region === name)
	}));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageShell, {
		eyebrow: "Countries we work in",
		title: "Where our candidates build their careers.",
		intro: "Opportunities vary by destination. Always check the specific job circular for terms, eligibility and deadlines.",
		children: [
			regions.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				"aria-label": tr("Countries we work in"),
				className: "container-x flex flex-wrap gap-2 pt-6",
				children: regions.map(({ id, name, countries }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: "#" + id,
					className: "inline-flex min-h-11 items-center gap-2 rounded-full border border-primary/25 bg-secondary/60 px-4 text-sm font-semibold text-primary hover:border-primary",
					children: [
						tr(name || "Countries"),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs tabular-nums",
							children: number.format(countries.length)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, {
							"aria-hidden": true,
							className: "size-3.5"
						})
					]
				}, id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "container-x mt-9 flex flex-wrap gap-x-5 gap-y-10 sm:gap-y-14",
				children: regions.map(({ id, name, countries: list }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					id,
					className: "min-w-0 grow basis-full scroll-mt-8 target:[&>h2]:text-primary " + (list.length === 1 ? "sm:basis-[calc(50%-0.625rem)]" : ""),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-3xl font-semibold text-ink sm:text-4xl",
						children: tr(name || "Countries")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-5 flex flex-wrap gap-4",
						children: list.map((country) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "group relative isolate min-h-44 min-w-0 grow basis-full overflow-hidden sm:basis-[calc(50%-0.5rem)] lg:basis-[calc(33.333%-0.75rem)] rounded-2xl focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-4 sm:min-h-60",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: country.img,
									alt: "",
									loading: "lazy",
									decoding: "async",
									width: 800,
									height: 1e3,
									className: "absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 -z-10 bg-card-overlay" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex h-full flex-col justify-between gap-10 bg-linear-to-t from-ink/95 via-ink/45 to-ink/5 p-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, {
											country: country.name,
											size: 36
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
											"aria-hidden": true,
											className: "size-6 text-white drop-shadow-md rtl:-scale-x-100"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-2xl font-semibold !text-ink-foreground",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											className: "after:absolute after:inset-0 hover:underline focus-visible:underline",
											href: localPath("/countries/" + encodeURIComponent(country.slug)),
											children: tr(country.name)
										})
									}), country.trades.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm text-ink-foreground",
										children: country.trades.map(tr).join(" · ")
									}) : null] })]
								})
							]
						}, country.slug))
					})]
				}, id))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(NoteBand, { children: tr("Destination lists change with demand and with government approvals. A country shown here does not mean vacancies are open today — the job circulars page is the only place a live vacancy appears.") }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: localPath("/jobs"),
				className: "mt-8 inline-flex items-center gap-2 font-semibold text-primary hover:underline",
				children: [
					tr("Browse job circulars"),
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
						"aria-hidden": true,
						className: "size-4 rtl:-scale-x-100"
					})
				]
			})] })
		]
	});
}
//#endregion
export { Route as n, CountriesPage as t };
