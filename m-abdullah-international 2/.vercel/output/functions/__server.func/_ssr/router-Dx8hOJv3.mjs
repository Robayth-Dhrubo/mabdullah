import { i as __toESM } from "../_runtime.mjs";
import { p as urlLanguage, r as direction } from "./language-GJ7Ijbtb.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as LocaleProvider } from "./i18n-C_OfvFpK.mjs";
import { C as useRouter, _ as Outlet, b as createRootRouteWithContext, d as Scripts, f as HeadContent, g as createRouter, m as useRouterState, v as lazyRouteComponent, x as Link, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { n as TranslationNotice } from "./language-picker-j4PQV0qS.mjs";
import { t as Route$55 } from "../_locale-CTYtmW_g.mjs";
import { c as getSiteSettings } from "./public-BDzOXN3F.mjs";
import { a as jobs_slugLoader, c as success_storiesLoader, i as jobs_indexLoader, l as trainingLoader, n as galleryLoader, o as loadCountry, r as indexLoader, s as noticesLoader, t as applyLoader } from "./page-loaders-C89xkStj.mjs";
import { n as Route$56 } from "./about-Dyh9WEKs.mjs";
import { n as Route$57 } from "./achievements-DZTgC_A_.mjs";
import { n as Route$58 } from "./apply-Baf8HY1p.mjs";
import { n as Route$59 } from "./checklist-DH5Xs-Do.mjs";
import { n as Route$60 } from "./contact-DCt_1Q7y.mjs";
import { n as Route$61 } from "./countries-Duc9RpsT.mjs";
import { n as Route$62 } from "./ethical-recruitment-D8RpWPFR.mjs";
import { n as Route$63 } from "./for-employers-BAq_9S-I.mjs";
import { n as Route$64 } from "./gallery-6KG1l5Va.mjs";
import { n as Route$65 } from "./notices-DEqJprOq.mjs";
import { n as Route$66 } from "./privacy-BVgzHiob.mjs";
import { n as Route$67 } from "./process-BeLyYafw.mjs";
import { n as Route$68 } from "./related-businesses-CsD2h8oe.mjs";
import { n as Route$69 } from "./request-manpower-B08Z0rk3.mjs";
import { t as Route$70 } from "./services-BiE1cjx2.mjs";
import { t as Route$71 } from "./status-OFLFV7AB.mjs";
import { t as Route$72 } from "./success-stories-CF82PdDs.mjs";
import { t as Route$73 } from "./team-BY2LY0Od.mjs";
import { t as Route$74 } from "./training-Cq1XZmMx.mjs";
import { n as Route$75 } from "./countries_._slug-CYIq6lOL.mjs";
import { n as Route$76 } from "./jobs._slug-Ha6k3E_w.mjs";
import { n as Route$77 } from "./jobs.index-DSKyeIwu.mjs";
import { n as Route$78, r as loadNotice } from "./notices_._slug-BuhSQqMX.mjs";
import { r as loadStory, t as Route$79 } from "./success-stories_._slug-Dd_9VopD.mjs";
import { n as Route$80, r as loadCourse } from "./training_._slug-DNXtI9c-.mjs";
import { t as Route$81 } from "../_locale._-BXFk6gKU.mjs";
import { n as Route$82 } from "./routes-C_FB56ED.mjs";
import { t as Route$83 } from "./admin-DzQ5NWsN.mjs";
import { t as Route$84 } from "./admin.applications-DabWh5HX.mjs";
import { t as Route$85 } from "./admin.audit-DTeB991m.mjs";
import { t as Route$86 } from "./admin.destinations-FoWpJ-S5.mjs";
import { t as Route$87 } from "./admin.enquiries-B8llGel4.mjs";
import { t as Route$88 } from "./admin.index-PnpGlv4V.mjs";
import { t as Route$89 } from "./admin.jobs-ELhcWuCw.mjs";
import { t as Route$90 } from "./admin.media-CNejrgpG.mjs";
import { t as Route$91 } from "./admin.notices-BhIRU2IH.mjs";
import { t as Route$92 } from "./admin.pages-DnYdLWy3.mjs";
import { t as Route$93 } from "./admin.settings-DYkmqnjx.mjs";
import { t as Route$94 } from "./admin.staff-MQ_54M5O.mjs";
import { t as Route$95 } from "./admin.stories-D1CCS6A5.mjs";
import { t as Route$96 } from "./admin.training-BA6DvlfD.mjs";
import { t as Route$97 } from "./admin.translations-ChVYuwxq.mjs";
import { t as Route$98 } from "./ar-CTm8qHgQ.mjs";
import { t as Route$99 } from "./bn-e8gixnCs.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-Dx8hOJv3.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-BVjpYlnQ.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message: describeThrown(error),
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
var MAX_SERIALIZED_LENGTH = 2e3;
function describeThrown(error) {
	if (error instanceof Response) return `Response ${error.status}${error.url ? ` at ${error.url}` : ""}`;
	if (error instanceof Error) return error.message;
	if (typeof error === "string") return error;
	const { message } = error ?? {};
	if (typeof message === "string" && message.length > 0) return message;
	try {
		return JSON.stringify(error)?.slice(0, MAX_SERIALIZED_LENGTH) ?? String(error);
	} catch {
		return String(error);
	}
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$54 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "M Abdullah International — Overseas Recruitment" },
			{
				name: "description",
				content: "Licensed overseas recruitment agency from Bangladesh, RL No. 2205."
			},
			{
				name: "author",
				content: "M Abdullah International"
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;1,9..144,400&family=Manrope:wght@400;500;600;700&family=Noto+Serif+Bengali:wght@400;500;600&family=Hind+Siliguri:wght@400;500;600;700&display=swap"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.ico",
				type: "image/x-icon"
			},
			{
				rel: "icon",
				href: "/favicon-32.png",
				type: "image/png",
				sizes: "32x32"
			},
			{
				rel: "apple-touch-icon",
				href: "/apple-touch-icon.png",
				sizes: "180x180"
			}
		]
	}),
	loader: () => getSiteSettings(),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	const pathname = useRouterState({ select: (state) => state.location.pathname });
	const lang = urlLanguage(pathname) ?? "en";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang,
		dir: direction(lang),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$54.useRouteContext();
	const settings = Route$54.useLoaderData();
	const pathname = useRouterState({ select: (state) => state.location.pathname });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LocaleProvider, {
			locale: "en",
			automatic: !pathname.startsWith("/admin") && (urlLanguage(pathname) ?? "en") === "en",
			dictionary: settings?.copy ?? {},
			children: [(urlLanguage(pathname) ?? "en") === "en" && !pathname.startsWith("/admin") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TranslationNotice, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})]
		})
	});
}
var $$splitComponentImporter$53 = () => import("../_locale.index-T9neNbaq.mjs");
var Route$53 = createFileRoute("/$locale/")({
	loader: indexLoader,
	component: lazyRouteComponent($$splitComponentImporter$53, "component")
});
var $$splitComponentImporter$52 = () => import("./admin.login-CbI9HwsP.mjs");
var Route$52 = createFileRoute("/admin/login")({
	head: () => ({ meta: [{ title: "Staff sign in — M Abdullah International" }, {
		name: "robots",
		content: "noindex, nofollow"
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$52, "component")
});
var $$splitComponentImporter$51 = () => import("./ar.index-BXhk0C94.mjs");
/** Arabic twin: the same page and the same data, read through the dictionary. */
var Route$51 = createFileRoute("/ar/")({
	loader: indexLoader,
	component: lazyRouteComponent($$splitComponentImporter$51, "component")
});
var $$splitComponentImporter$50 = () => import("./ar.about-B1ugNu71.mjs");
/** Arabic twin of /about. Same page, translated through the dictionary. */
var Route$50 = createFileRoute("/ar/about")({ component: lazyRouteComponent($$splitComponentImporter$50, "component") });
var $$splitComponentImporter$49 = () => import("./ar.achievements-Kh9JPzQM.mjs");
/** Arabic twin of /achievements. Same page, translated through the dictionary. */
var Route$49 = createFileRoute("/ar/achievements")({ component: lazyRouteComponent($$splitComponentImporter$49, "component") });
var $$splitComponentImporter$48 = () => import("./ar.apply-CHMC54gq.mjs");
/** Arabic twin of /apply. Same page, translated through the dictionary. */
var Route$48 = createFileRoute("/ar/apply")({
	loader: applyLoader,
	component: lazyRouteComponent($$splitComponentImporter$48, "component")
});
var $$splitComponentImporter$47 = () => import("./ar.checklist-tS9LFhPd.mjs");
/** Arabic twin of /checklist. Same page, translated through the dictionary. */
var Route$47 = createFileRoute("/ar/checklist")({ component: lazyRouteComponent($$splitComponentImporter$47, "component") });
var $$splitComponentImporter$46 = () => import("./ar.contact-BsEGyWKN.mjs");
/** Arabic twin of /contact. Same page, translated through the dictionary. */
var Route$46 = createFileRoute("/ar/contact")({ component: lazyRouteComponent($$splitComponentImporter$46, "component") });
var $$splitComponentImporter$45 = () => import("./ar.countries-CKuOOxWV.mjs");
/** Arabic twin of /countries. Same page, translated through the dictionary. */
var Route$45 = createFileRoute("/ar/countries")({ component: lazyRouteComponent($$splitComponentImporter$45, "component") });
var $$splitComponentImporter$44 = () => import("./ar.ethical-recruitment-BgJ-44mj.mjs");
/** Arabic twin of /ethical-recruitment. Same page, translated through the dictionary. */
var Route$44 = createFileRoute("/ar/ethical-recruitment")({ component: lazyRouteComponent($$splitComponentImporter$44, "component") });
var $$splitComponentImporter$43 = () => import("./ar.for-employers-D1NpV52J.mjs");
/** Arabic twin of /for-employers. Same page, translated through the dictionary. */
var Route$43 = createFileRoute("/ar/for-employers")({ component: lazyRouteComponent($$splitComponentImporter$43, "component") });
var $$splitComponentImporter$42 = () => import("./ar.gallery-DdOu0Cz8.mjs");
/** Arabic twin: the same page and the same data, read through the dictionary. */
var Route$42 = createFileRoute("/ar/gallery")({
	loader: galleryLoader,
	component: lazyRouteComponent($$splitComponentImporter$42, "component")
});
var $$splitComponentImporter$41 = () => import("./ar.notices-BStwrh_c.mjs");
/** Arabic twin: the same page and the same data, read through the dictionary. */
var Route$41 = createFileRoute("/ar/notices")({
	loader: noticesLoader,
	component: lazyRouteComponent($$splitComponentImporter$41, "component")
});
var $$splitComponentImporter$40 = () => import("./ar.privacy-D4kpxruU.mjs");
/** Arabic twin of /privacy. Same page, translated through the dictionary. */
var Route$40 = createFileRoute("/ar/privacy")({ component: lazyRouteComponent($$splitComponentImporter$40, "component") });
var $$splitComponentImporter$39 = () => import("./ar.process-Bf3VpM1p.mjs");
/** Arabic twin of /process. Same page, translated through the dictionary. */
var Route$39 = createFileRoute("/ar/process")({ component: lazyRouteComponent($$splitComponentImporter$39, "component") });
var $$splitComponentImporter$38 = () => import("./ar.related-businesses-CNK1Wojw.mjs");
/** Arabic twin of /related-businesses. Same page, translated through the dictionary. */
var Route$38 = createFileRoute("/ar/related-businesses")({ component: lazyRouteComponent($$splitComponentImporter$38, "component") });
var $$splitComponentImporter$37 = () => import("./ar.request-manpower-DREA195r.mjs");
/** Arabic twin of /request-manpower. Same page, translated through the dictionary. */
var Route$37 = createFileRoute("/ar/request-manpower")({ component: lazyRouteComponent($$splitComponentImporter$37, "component") });
var $$splitComponentImporter$36 = () => import("./ar.services-dvj8wAT5.mjs");
/** Arabic twin of /services. Same page, translated through the dictionary. */
var Route$36 = createFileRoute("/ar/services")({ component: lazyRouteComponent($$splitComponentImporter$36, "component") });
var $$splitComponentImporter$35 = () => import("./ar.status-Bi2cR7SJ.mjs");
/** Arabic twin of /status. Same page, translated through the dictionary. */
var Route$35 = createFileRoute("/ar/status")({ component: lazyRouteComponent($$splitComponentImporter$35, "component") });
var $$splitComponentImporter$34 = () => import("./ar.success-stories-DOXgeWFy.mjs");
/** Arabic twin: the same page and the same data, read through the dictionary. */
var Route$34 = createFileRoute("/ar/success-stories")({
	loader: success_storiesLoader,
	component: lazyRouteComponent($$splitComponentImporter$34, "component")
});
var $$splitComponentImporter$33 = () => import("./ar.team-BWgOlEdB.mjs");
/** Arabic twin of /team. Same page, translated through the dictionary. */
var Route$33 = createFileRoute("/ar/team")({ component: lazyRouteComponent($$splitComponentImporter$33, "component") });
var $$splitComponentImporter$32 = () => import("./ar.training-Du71Fpm3.mjs");
/** Arabic twin: the same page and the same data, read through the dictionary. */
var Route$32 = createFileRoute("/ar/training")({
	loader: trainingLoader,
	component: lazyRouteComponent($$splitComponentImporter$32, "component")
});
var $$splitComponentImporter$31 = () => import("./bn.index-DBeuM6Uh.mjs");
/** Bangla twin: the same page and the same data, read through the dictionary. */
var Route$31 = createFileRoute("/bn/")({
	loader: indexLoader,
	component: lazyRouteComponent($$splitComponentImporter$31, "component")
});
var $$splitComponentImporter$30 = () => import("./bn.about-CVU5s7e1.mjs");
/** Bangla twin of /about. Same page, translated through the dictionary. */
var Route$30 = createFileRoute("/bn/about")({ component: lazyRouteComponent($$splitComponentImporter$30, "component") });
var $$splitComponentImporter$29 = () => import("./bn.achievements-DF5Cro-6.mjs");
/** Bangla twin of /achievements. Same page, translated through the dictionary. */
var Route$29 = createFileRoute("/bn/achievements")({ component: lazyRouteComponent($$splitComponentImporter$29, "component") });
var $$splitComponentImporter$28 = () => import("./bn.apply-p_R8kDd1.mjs");
/** Bangla twin of /apply. Same page, translated through the dictionary. */
var Route$28 = createFileRoute("/bn/apply")({
	loader: applyLoader,
	component: lazyRouteComponent($$splitComponentImporter$28, "component")
});
var $$splitComponentImporter$27 = () => import("./bn.checklist-pVPePChE.mjs");
/** Bangla twin of /checklist. Same page, translated through the dictionary. */
var Route$27 = createFileRoute("/bn/checklist")({ component: lazyRouteComponent($$splitComponentImporter$27, "component") });
var $$splitComponentImporter$26 = () => import("./bn.contact-CRr47MPF.mjs");
/** Bangla twin of /contact. Same page, translated through the dictionary. */
var Route$26 = createFileRoute("/bn/contact")({ component: lazyRouteComponent($$splitComponentImporter$26, "component") });
var $$splitComponentImporter$25 = () => import("./bn.countries-CaW4FAiv.mjs");
/** Bangla twin of /countries. Same page, translated through the dictionary. */
var Route$25 = createFileRoute("/bn/countries")({ component: lazyRouteComponent($$splitComponentImporter$25, "component") });
var $$splitComponentImporter$24 = () => import("./bn.ethical-recruitment-DBApGKzb.mjs");
/** Bangla twin of /ethical-recruitment. Same page, translated through the dictionary. */
var Route$24 = createFileRoute("/bn/ethical-recruitment")({ component: lazyRouteComponent($$splitComponentImporter$24, "component") });
var $$splitComponentImporter$23 = () => import("./bn.for-employers-WswPCqjX.mjs");
/** Bangla twin of /for-employers. Same page, translated through the dictionary. */
var Route$23 = createFileRoute("/bn/for-employers")({ component: lazyRouteComponent($$splitComponentImporter$23, "component") });
var $$splitComponentImporter$22 = () => import("./bn.gallery-C514Wtfo.mjs");
/** Bangla twin: the same page and the same data, read through the dictionary. */
var Route$22 = createFileRoute("/bn/gallery")({
	loader: galleryLoader,
	component: lazyRouteComponent($$splitComponentImporter$22, "component")
});
var $$splitComponentImporter$21 = () => import("./bn.notices-QXZ-ouof.mjs");
/** Bangla twin: the same page and the same data, read through the dictionary. */
var Route$21 = createFileRoute("/bn/notices")({
	loader: noticesLoader,
	component: lazyRouteComponent($$splitComponentImporter$21, "component")
});
var $$splitComponentImporter$20 = () => import("./bn.privacy-CqYmCkbq.mjs");
/** Bangla twin of /privacy. Same page, translated through the dictionary. */
var Route$20 = createFileRoute("/bn/privacy")({ component: lazyRouteComponent($$splitComponentImporter$20, "component") });
var $$splitComponentImporter$19 = () => import("./bn.process-DuQePXTR.mjs");
/** Bangla twin of /process. Same page, translated through the dictionary. */
var Route$19 = createFileRoute("/bn/process")({ component: lazyRouteComponent($$splitComponentImporter$19, "component") });
var $$splitComponentImporter$18 = () => import("./bn.related-businesses-D5W_goB4.mjs");
/** Bangla twin of /related-businesses. Same page, translated through the dictionary. */
var Route$18 = createFileRoute("/bn/related-businesses")({ component: lazyRouteComponent($$splitComponentImporter$18, "component") });
var $$splitComponentImporter$17 = () => import("./bn.request-manpower-0obTX781.mjs");
/** Bangla twin of /request-manpower. Same page, translated through the dictionary. */
var Route$17 = createFileRoute("/bn/request-manpower")({ component: lazyRouteComponent($$splitComponentImporter$17, "component") });
var $$splitComponentImporter$16 = () => import("./bn.services-ZLF4-LyV.mjs");
/** Bangla twin of /services. Same page, translated through the dictionary. */
var Route$16 = createFileRoute("/bn/services")({ component: lazyRouteComponent($$splitComponentImporter$16, "component") });
var $$splitComponentImporter$15 = () => import("./bn.status-_9mpDWUJ.mjs");
/** Bangla twin of /status. Same page, translated through the dictionary. */
var Route$15 = createFileRoute("/bn/status")({ component: lazyRouteComponent($$splitComponentImporter$15, "component") });
var $$splitComponentImporter$14 = () => import("./bn.success-stories-BEv8pSiL.mjs");
/** Bangla twin: the same page and the same data, read through the dictionary. */
var Route$14 = createFileRoute("/bn/success-stories")({
	loader: success_storiesLoader,
	component: lazyRouteComponent($$splitComponentImporter$14, "component")
});
var $$splitComponentImporter$13 = () => import("./bn.team-CbrSULqh.mjs");
/** Bangla twin of /team. Same page, translated through the dictionary. */
var Route$13 = createFileRoute("/bn/team")({ component: lazyRouteComponent($$splitComponentImporter$13, "component") });
var $$splitComponentImporter$12 = () => import("./bn.training-CJ_nt_XI.mjs");
/** Bangla twin: the same page and the same data, read through the dictionary. */
var Route$12 = createFileRoute("/bn/training")({
	loader: trainingLoader,
	component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
var $$splitComponentImporter$11 = () => import("./ar.countries_._slug-Fu4g5FLl.mjs");
var Route$11 = createFileRoute("/ar/countries_/$slug")({
	loader: loadCountry,
	head: ({ loaderData }) => ({ meta: [{ title: loaderData ? `${loaderData.country.name} — M Abdullah International` : "M Abdullah International" }] }),
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("./ar.jobs.index-BMz8aeas.mjs");
/** Arabic twin: the same page and the same data, read through the dictionary. */
var Route$10 = createFileRoute("/ar/jobs/")({
	loader: jobs_indexLoader,
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./ar.jobs._slug-BE920ynw.mjs");
/** Arabic twin: the same page and the same data, read through the dictionary. */
var Route$9 = createFileRoute("/ar/jobs/$slug")({
	loader: jobs_slugLoader,
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./ar.notices_._slug-DAn9j8Zm.mjs");
var Route$8 = createFileRoute("/ar/notices_/$slug")({
	loader: loadNotice,
	head: ({ loaderData }) => ({ meta: [{ title: loaderData ? `${loaderData.item.title} — M Abdullah International` : "M Abdullah International" }] }),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./ar.success-stories_._slug-C3ZGJjuz.mjs");
var Route$7 = createFileRoute("/ar/success-stories_/$slug")({
	loader: loadStory,
	head: ({ loaderData }) => ({ meta: [{ title: loaderData ? `${loaderData.name} — M Abdullah International` : "M Abdullah International" }] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./ar.training_._slug-XT3Zf8_a.mjs");
var Route$6 = createFileRoute("/ar/training_/$slug")({
	loader: loadCourse,
	head: ({ loaderData }) => ({ meta: [{ title: loaderData ? `${loaderData.title} — M Abdullah International` : "M Abdullah International" }] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./bn.countries_._slug-eGSG-u40.mjs");
var Route$5 = createFileRoute("/bn/countries_/$slug")({
	loader: loadCountry,
	head: ({ loaderData }) => ({ meta: [{ title: loaderData ? `${loaderData.country.name} — M Abdullah International` : "M Abdullah International" }] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./bn.jobs.index-Bn0KQ3WT.mjs");
/** Bangla twin: the same page and the same data, read through the dictionary. */
var Route$4 = createFileRoute("/bn/jobs/")({
	loader: jobs_indexLoader,
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./bn.jobs._slug-C8KsP5ns.mjs");
/** Bangla twin: the same page and the same data, read through the dictionary. */
var Route$3 = createFileRoute("/bn/jobs/$slug")({
	loader: jobs_slugLoader,
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./bn.notices_._slug-CP65zcAr.mjs");
var Route$2 = createFileRoute("/bn/notices_/$slug")({
	loader: loadNotice,
	head: ({ loaderData }) => ({ meta: [{ title: loaderData ? `${loaderData.item.title} — M Abdullah International` : "M Abdullah International" }] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./bn.success-stories_._slug-B9oi4nQN.mjs");
var Route$1 = createFileRoute("/bn/success-stories_/$slug")({
	loader: loadStory,
	head: ({ loaderData }) => ({ meta: [{ title: loaderData ? `${loaderData.name} — M Abdullah International` : "M Abdullah International" }] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./bn.training_._slug-CM-9-S9e.mjs");
var Route = createFileRoute("/bn/training_/$slug")({
	loader: loadCourse,
	head: ({ loaderData }) => ({ meta: [{ title: loaderData ? `${loaderData.title} — M Abdullah International` : "M Abdullah International" }] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var IndexRoute = Route$82.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$54
});
var LocaleRoute = Route$55.update({
	id: "/$locale",
	path: "/$locale",
	getParentRoute: () => Route$54
});
var AboutRoute = Route$56.update({
	id: "/about",
	path: "/about",
	getParentRoute: () => Route$54
});
var AchievementsRoute = Route$57.update({
	id: "/achievements",
	path: "/achievements",
	getParentRoute: () => Route$54
});
var AdminRoute = Route$83.update({
	id: "/admin",
	path: "/admin",
	getParentRoute: () => Route$54
});
var ApplyRoute = Route$58.update({
	id: "/apply",
	path: "/apply",
	getParentRoute: () => Route$54
});
var ArRoute = Route$98.update({
	id: "/ar",
	path: "/ar",
	getParentRoute: () => Route$54
});
var BnRoute = Route$99.update({
	id: "/bn",
	path: "/bn",
	getParentRoute: () => Route$54
});
var ChecklistRoute = Route$59.update({
	id: "/checklist",
	path: "/checklist",
	getParentRoute: () => Route$54
});
var ContactRoute = Route$60.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => Route$54
});
var CountriesRoute = Route$61.update({
	id: "/countries",
	path: "/countries",
	getParentRoute: () => Route$54
});
var EthicalRecruitmentRoute = Route$62.update({
	id: "/ethical-recruitment",
	path: "/ethical-recruitment",
	getParentRoute: () => Route$54
});
var ForEmployersRoute = Route$63.update({
	id: "/for-employers",
	path: "/for-employers",
	getParentRoute: () => Route$54
});
var GalleryRoute = Route$64.update({
	id: "/gallery",
	path: "/gallery",
	getParentRoute: () => Route$54
});
var NoticesRoute = Route$65.update({
	id: "/notices",
	path: "/notices",
	getParentRoute: () => Route$54
});
var PrivacyRoute = Route$66.update({
	id: "/privacy",
	path: "/privacy",
	getParentRoute: () => Route$54
});
var ProcessRoute = Route$67.update({
	id: "/process",
	path: "/process",
	getParentRoute: () => Route$54
});
var RelatedBusinessesRoute = Route$68.update({
	id: "/related-businesses",
	path: "/related-businesses",
	getParentRoute: () => Route$54
});
var RequestManpowerRoute = Route$69.update({
	id: "/request-manpower",
	path: "/request-manpower",
	getParentRoute: () => Route$54
});
var ServicesRoute = Route$70.update({
	id: "/services",
	path: "/services",
	getParentRoute: () => Route$54
});
var StatusRoute = Route$71.update({
	id: "/status",
	path: "/status",
	getParentRoute: () => Route$54
});
var SuccessStoriesRoute = Route$72.update({
	id: "/success-stories",
	path: "/success-stories",
	getParentRoute: () => Route$54
});
var TeamRoute = Route$73.update({
	id: "/team",
	path: "/team",
	getParentRoute: () => Route$54
});
var TrainingRoute = Route$74.update({
	id: "/training",
	path: "/training",
	getParentRoute: () => Route$54
});
var LocaleIndexRoute = Route$53.update({
	id: "/",
	path: "/",
	getParentRoute: () => LocaleRoute
});
var LocaleSplatRoute = Route$81.update({
	id: "/$",
	path: "/$",
	getParentRoute: () => LocaleRoute
});
var AdminIndexRoute = Route$88.update({
	id: "/",
	path: "/",
	getParentRoute: () => AdminRoute
});
var AdminApplicationsRoute = Route$84.update({
	id: "/applications",
	path: "/applications",
	getParentRoute: () => AdminRoute
});
var AdminAuditRoute = Route$85.update({
	id: "/audit",
	path: "/audit",
	getParentRoute: () => AdminRoute
});
var AdminDestinationsRoute = Route$86.update({
	id: "/destinations",
	path: "/destinations",
	getParentRoute: () => AdminRoute
});
var AdminEnquiriesRoute = Route$87.update({
	id: "/enquiries",
	path: "/enquiries",
	getParentRoute: () => AdminRoute
});
var AdminJobsRoute = Route$89.update({
	id: "/jobs",
	path: "/jobs",
	getParentRoute: () => AdminRoute
});
var AdminLoginRoute = Route$52.update({
	id: "/login",
	path: "/login",
	getParentRoute: () => AdminRoute
});
var AdminMediaRoute = Route$90.update({
	id: "/media",
	path: "/media",
	getParentRoute: () => AdminRoute
});
var AdminNoticesRoute = Route$91.update({
	id: "/notices",
	path: "/notices",
	getParentRoute: () => AdminRoute
});
var AdminPagesRoute = Route$92.update({
	id: "/pages",
	path: "/pages",
	getParentRoute: () => AdminRoute
});
var AdminSettingsRoute = Route$93.update({
	id: "/settings",
	path: "/settings",
	getParentRoute: () => AdminRoute
});
var AdminStaffRoute = Route$94.update({
	id: "/staff",
	path: "/staff",
	getParentRoute: () => AdminRoute
});
var AdminStoriesRoute = Route$95.update({
	id: "/stories",
	path: "/stories",
	getParentRoute: () => AdminRoute
});
var AdminTrainingRoute = Route$96.update({
	id: "/training",
	path: "/training",
	getParentRoute: () => AdminRoute
});
var AdminTranslationsRoute = Route$97.update({
	id: "/translations",
	path: "/translations",
	getParentRoute: () => AdminRoute
});
var ArIndexRoute = Route$51.update({
	id: "/",
	path: "/",
	getParentRoute: () => ArRoute
});
var ArAboutRoute = Route$50.update({
	id: "/about",
	path: "/about",
	getParentRoute: () => ArRoute
});
var ArAchievementsRoute = Route$49.update({
	id: "/achievements",
	path: "/achievements",
	getParentRoute: () => ArRoute
});
var ArApplyRoute = Route$48.update({
	id: "/apply",
	path: "/apply",
	getParentRoute: () => ArRoute
});
var ArChecklistRoute = Route$47.update({
	id: "/checklist",
	path: "/checklist",
	getParentRoute: () => ArRoute
});
var ArContactRoute = Route$46.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => ArRoute
});
var ArCountriesRoute = Route$45.update({
	id: "/countries",
	path: "/countries",
	getParentRoute: () => ArRoute
});
var ArEthicalRecruitmentRoute = Route$44.update({
	id: "/ethical-recruitment",
	path: "/ethical-recruitment",
	getParentRoute: () => ArRoute
});
var ArForEmployersRoute = Route$43.update({
	id: "/for-employers",
	path: "/for-employers",
	getParentRoute: () => ArRoute
});
var ArGalleryRoute = Route$42.update({
	id: "/gallery",
	path: "/gallery",
	getParentRoute: () => ArRoute
});
var ArNoticesRoute = Route$41.update({
	id: "/notices",
	path: "/notices",
	getParentRoute: () => ArRoute
});
var ArPrivacyRoute = Route$40.update({
	id: "/privacy",
	path: "/privacy",
	getParentRoute: () => ArRoute
});
var ArProcessRoute = Route$39.update({
	id: "/process",
	path: "/process",
	getParentRoute: () => ArRoute
});
var ArRelatedBusinessesRoute = Route$38.update({
	id: "/related-businesses",
	path: "/related-businesses",
	getParentRoute: () => ArRoute
});
var ArRequestManpowerRoute = Route$37.update({
	id: "/request-manpower",
	path: "/request-manpower",
	getParentRoute: () => ArRoute
});
var ArServicesRoute = Route$36.update({
	id: "/services",
	path: "/services",
	getParentRoute: () => ArRoute
});
var ArStatusRoute = Route$35.update({
	id: "/status",
	path: "/status",
	getParentRoute: () => ArRoute
});
var ArSuccessStoriesRoute = Route$34.update({
	id: "/success-stories",
	path: "/success-stories",
	getParentRoute: () => ArRoute
});
var ArTeamRoute = Route$33.update({
	id: "/team",
	path: "/team",
	getParentRoute: () => ArRoute
});
var ArTrainingRoute = Route$32.update({
	id: "/training",
	path: "/training",
	getParentRoute: () => ArRoute
});
var BnIndexRoute = Route$31.update({
	id: "/",
	path: "/",
	getParentRoute: () => BnRoute
});
var BnAboutRoute = Route$30.update({
	id: "/about",
	path: "/about",
	getParentRoute: () => BnRoute
});
var BnAchievementsRoute = Route$29.update({
	id: "/achievements",
	path: "/achievements",
	getParentRoute: () => BnRoute
});
var BnApplyRoute = Route$28.update({
	id: "/apply",
	path: "/apply",
	getParentRoute: () => BnRoute
});
var BnChecklistRoute = Route$27.update({
	id: "/checklist",
	path: "/checklist",
	getParentRoute: () => BnRoute
});
var BnContactRoute = Route$26.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => BnRoute
});
var BnCountriesRoute = Route$25.update({
	id: "/countries",
	path: "/countries",
	getParentRoute: () => BnRoute
});
var BnEthicalRecruitmentRoute = Route$24.update({
	id: "/ethical-recruitment",
	path: "/ethical-recruitment",
	getParentRoute: () => BnRoute
});
var BnForEmployersRoute = Route$23.update({
	id: "/for-employers",
	path: "/for-employers",
	getParentRoute: () => BnRoute
});
var BnGalleryRoute = Route$22.update({
	id: "/gallery",
	path: "/gallery",
	getParentRoute: () => BnRoute
});
var BnNoticesRoute = Route$21.update({
	id: "/notices",
	path: "/notices",
	getParentRoute: () => BnRoute
});
var BnPrivacyRoute = Route$20.update({
	id: "/privacy",
	path: "/privacy",
	getParentRoute: () => BnRoute
});
var BnProcessRoute = Route$19.update({
	id: "/process",
	path: "/process",
	getParentRoute: () => BnRoute
});
var BnRelatedBusinessesRoute = Route$18.update({
	id: "/related-businesses",
	path: "/related-businesses",
	getParentRoute: () => BnRoute
});
var BnRequestManpowerRoute = Route$17.update({
	id: "/request-manpower",
	path: "/request-manpower",
	getParentRoute: () => BnRoute
});
var BnServicesRoute = Route$16.update({
	id: "/services",
	path: "/services",
	getParentRoute: () => BnRoute
});
var BnStatusRoute = Route$15.update({
	id: "/status",
	path: "/status",
	getParentRoute: () => BnRoute
});
var BnSuccessStoriesRoute = Route$14.update({
	id: "/success-stories",
	path: "/success-stories",
	getParentRoute: () => BnRoute
});
var BnTeamRoute = Route$13.update({
	id: "/team",
	path: "/team",
	getParentRoute: () => BnRoute
});
var BnTrainingRoute = Route$12.update({
	id: "/training",
	path: "/training",
	getParentRoute: () => BnRoute
});
var CountriesSlugRoute = Route$75.update({
	id: "/countries_/$slug",
	path: "/countries/$slug",
	getParentRoute: () => Route$54
});
var JobsIndexRoute = Route$77.update({
	id: "/jobs/",
	path: "/jobs/",
	getParentRoute: () => Route$54
});
var JobsSlugRoute = Route$76.update({
	id: "/jobs/$slug",
	path: "/jobs/$slug",
	getParentRoute: () => Route$54
});
var NoticesSlugRoute = Route$78.update({
	id: "/notices_/$slug",
	path: "/notices/$slug",
	getParentRoute: () => Route$54
});
var SuccessStoriesSlugRoute = Route$79.update({
	id: "/success-stories_/$slug",
	path: "/success-stories/$slug",
	getParentRoute: () => Route$54
});
var TrainingSlugRoute = Route$80.update({
	id: "/training_/$slug",
	path: "/training/$slug",
	getParentRoute: () => Route$54
});
var ArCountriesSlugRoute = Route$11.update({
	id: "/countries_/$slug",
	path: "/countries/$slug",
	getParentRoute: () => ArRoute
});
var ArJobsIndexRoute = Route$10.update({
	id: "/jobs/",
	path: "/jobs/",
	getParentRoute: () => ArRoute
});
var ArJobsSlugRoute = Route$9.update({
	id: "/jobs/$slug",
	path: "/jobs/$slug",
	getParentRoute: () => ArRoute
});
var ArNoticesSlugRoute = Route$8.update({
	id: "/notices_/$slug",
	path: "/notices/$slug",
	getParentRoute: () => ArRoute
});
var ArSuccessStoriesSlugRoute = Route$7.update({
	id: "/success-stories_/$slug",
	path: "/success-stories/$slug",
	getParentRoute: () => ArRoute
});
var ArTrainingSlugRoute = Route$6.update({
	id: "/training_/$slug",
	path: "/training/$slug",
	getParentRoute: () => ArRoute
});
var BnCountriesSlugRoute = Route$5.update({
	id: "/countries_/$slug",
	path: "/countries/$slug",
	getParentRoute: () => BnRoute
});
var BnJobsIndexRoute = Route$4.update({
	id: "/jobs/",
	path: "/jobs/",
	getParentRoute: () => BnRoute
});
var BnJobsSlugRoute = Route$3.update({
	id: "/jobs/$slug",
	path: "/jobs/$slug",
	getParentRoute: () => BnRoute
});
var BnNoticesSlugRoute = Route$2.update({
	id: "/notices_/$slug",
	path: "/notices/$slug",
	getParentRoute: () => BnRoute
});
var BnSuccessStoriesSlugRoute = Route$1.update({
	id: "/success-stories_/$slug",
	path: "/success-stories/$slug",
	getParentRoute: () => BnRoute
});
var BnTrainingSlugRoute = Route.update({
	id: "/training_/$slug",
	path: "/training/$slug",
	getParentRoute: () => BnRoute
});
var LocaleRouteChildren = {
	LocaleSplatRoute,
	LocaleIndexRoute
};
var LocaleRouteWithChildren = LocaleRoute._addFileChildren(LocaleRouteChildren);
var AdminRouteChildren = {
	AdminApplicationsRoute,
	AdminAuditRoute,
	AdminDestinationsRoute,
	AdminEnquiriesRoute,
	AdminJobsRoute,
	AdminLoginRoute,
	AdminMediaRoute,
	AdminNoticesRoute,
	AdminPagesRoute,
	AdminSettingsRoute,
	AdminStaffRoute,
	AdminStoriesRoute,
	AdminTrainingRoute,
	AdminTranslationsRoute,
	AdminIndexRoute
};
var AdminRouteWithChildren = AdminRoute._addFileChildren(AdminRouteChildren);
var ArRouteChildren = {
	ArAboutRoute,
	ArAchievementsRoute,
	ArApplyRoute,
	ArChecklistRoute,
	ArContactRoute,
	ArCountriesRoute,
	ArEthicalRecruitmentRoute,
	ArForEmployersRoute,
	ArGalleryRoute,
	ArNoticesRoute,
	ArPrivacyRoute,
	ArProcessRoute,
	ArRelatedBusinessesRoute,
	ArRequestManpowerRoute,
	ArServicesRoute,
	ArStatusRoute,
	ArSuccessStoriesRoute,
	ArTeamRoute,
	ArTrainingRoute,
	ArIndexRoute,
	ArCountriesSlugRoute,
	ArJobsSlugRoute,
	ArNoticesSlugRoute,
	ArSuccessStoriesSlugRoute,
	ArTrainingSlugRoute,
	ArJobsIndexRoute
};
var ArRouteWithChildren = ArRoute._addFileChildren(ArRouteChildren);
var BnRouteChildren = {
	BnAboutRoute,
	BnAchievementsRoute,
	BnApplyRoute,
	BnChecklistRoute,
	BnContactRoute,
	BnCountriesRoute,
	BnEthicalRecruitmentRoute,
	BnForEmployersRoute,
	BnGalleryRoute,
	BnNoticesRoute,
	BnPrivacyRoute,
	BnProcessRoute,
	BnRelatedBusinessesRoute,
	BnRequestManpowerRoute,
	BnServicesRoute,
	BnStatusRoute,
	BnSuccessStoriesRoute,
	BnTeamRoute,
	BnTrainingRoute,
	BnIndexRoute,
	BnCountriesSlugRoute,
	BnJobsSlugRoute,
	BnNoticesSlugRoute,
	BnSuccessStoriesSlugRoute,
	BnTrainingSlugRoute,
	BnJobsIndexRoute
};
var rootRouteChildren = {
	IndexRoute,
	LocaleRoute: LocaleRouteWithChildren,
	AboutRoute,
	AchievementsRoute,
	AdminRoute: AdminRouteWithChildren,
	ApplyRoute,
	ArRoute: ArRouteWithChildren,
	BnRoute: BnRoute._addFileChildren(BnRouteChildren),
	ChecklistRoute,
	ContactRoute,
	CountriesRoute,
	EthicalRecruitmentRoute,
	ForEmployersRoute,
	GalleryRoute,
	NoticesRoute,
	PrivacyRoute,
	ProcessRoute,
	RelatedBusinessesRoute,
	RequestManpowerRoute,
	ServicesRoute,
	StatusRoute,
	SuccessStoriesRoute,
	TeamRoute,
	TrainingRoute,
	CountriesSlugRoute,
	JobsSlugRoute,
	NoticesSlugRoute,
	SuccessStoriesSlugRoute,
	TrainingSlugRoute,
	JobsIndexRoute
};
var routeTree = Route$54._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
