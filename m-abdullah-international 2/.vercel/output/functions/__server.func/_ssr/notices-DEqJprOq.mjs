import { i as __toESM } from "../_runtime.mjs";
import { s as localePath } from "./language-GJ7Ijbtb.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { i as useLocale, o as useT, r as useLocalPath } from "./i18n-C_OfvFpK.mjs";
import { y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { K as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { s as noticesLoader } from "./page-loaders-C89xkStj.mjs";
import { t as PageShell } from "./page-shell-DXI6ZihS.mjs";
import { n as Section } from "./section-Dm9aeojv.mjs";
import { t as usePageData } from "./page-data-BVfwJpHo.mjs";
import { t as Flag } from "./flag-DSV2rX0V.mjs";
import { t as EmptySection } from "./empty-section-C1R2ugDL.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/notices-DEqJprOq.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Route = createFileRoute("/notices")({
	loader: noticesLoader,
	head: () => ({ meta: [{ title: "Important Notices — M Abdullah International" }, {
		name: "description",
		content: "Interview announcements, deadline reminders, training intakes and candidate instructions from M Abdullah International."
	}] }),
	component: NoticesPage
});
var ALL = "All";
function NoticesPage() {
	const localPath = useLocalPath();
	const tr = useT();
	const locale = useLocale();
	const notices = usePageData();
	const [kind, setKind] = (0, import_react.useState)(ALL);
	const kindsInUse = (0, import_react.useMemo)(() => [...new Set(notices.map((notice) => notice.kind))], [notices]);
	const filtered = notices.filter((notice) => kind === ALL || notice.kind === kind);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageShell, {
		breadcrumb: "Home / Notices",
		eyebrow: "Notices",
		title: "Announcements worth acting on.",
		intro: "Interview calls, closing dates, training intakes and anything we need every candidate to know. Check here before you travel to the office.",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, { children: [!notices.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptySection, {
			title: "No current notices",
			body: "For interview dates or changes to a circular, contact the office before travelling."
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-wrap gap-2 border-b pb-8",
			children: [ALL, ...kindsInUse].map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setKind(option),
				"aria-pressed": kind === option,
				className: `rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${kind === option ? "border-primary bg-primary text-primary-foreground" : "bg-card text-ink hover:border-primary/40"}`,
				children: tr(option)
			}, option))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-10 space-y-5",
			children: filtered.map((notice) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "rounded-2xl border bg-card p-7 md:p-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary",
								children: tr(notice.kind)
							}),
							notice.country ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "inline-flex items-center gap-2 text-xs font-medium text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, {
									country: notice.country,
									size: 18,
									className: "!ring-border"
								}), tr(notice.country)]
							}) : null,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-muted-foreground",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("bdi", { children: notice.publishedOn })
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-4 font-display text-xl font-semibold leading-snug text-ink",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "hover:underline",
							href: localePath("/notices/" + encodeURIComponent(notice.id), locale),
							children: tr(notice.title)
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground",
						children: tr(notice.body)
					}),
					notice.relatedJob ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: localPath("/jobs/" + encodeURIComponent(notice.relatedJob.slug)),
						className: "mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline",
						children: [
							tr(notice.relatedJob.label),
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4" })
						]
					}) : null
				]
			}, notice.id))
		})] }), " "] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			tone: "surface",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-6 rounded-2xl border bg-card px-8 py-7",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-xl font-semibold text-ink",
					children: tr("Applied already?")
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: tr("Check where your application stands with the reference number we gave you.")
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: localPath("/status"),
					className: "inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 font-semibold text-primary-foreground",
					children: [
						tr("Check application status"),
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-4 w-4" })
					]
				})]
			})
		})]
	});
}
//#endregion
export { Route as n, NoticesPage as t };
