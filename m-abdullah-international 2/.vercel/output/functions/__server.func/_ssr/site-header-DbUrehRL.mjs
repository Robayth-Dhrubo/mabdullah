import { i as __toESM } from "../_runtime.mjs";
import { c as locales, d as saveLanguage, o as localeNames, r as direction, s as localePath } from "./language-GJ7Ijbtb.mjs";
import { S as phones, _ as mainLinks, d as emails, o as company, p as footerColumns, v as menuColumns } from "./site-nav-K9KHstmZ.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { i as useLocale, o as useT } from "./i18n-C_OfvFpK.mjs";
import { m as useRouterState, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { B as ChevronDown, K as ArrowUpRight, b as MessageCircle, t as X, x as Menu } from "../_libs/lucide-react.mjs";
import { t as LanguagePicker } from "./language-picker-j4PQV0qS.mjs";
import { t as cn } from "./utils-BYq9y-mj.mjs";
import { n as whatsappLink, t as useSiteSettings } from "./use-settings-B-1yVTnV.mjs";
import { t as useFormReady } from "./use-form-ready-DHUFYCrU.mjs";
import { i as Trigger, n as Portal, r as Root2, t as Content2 } from "../_libs/@radix-ui/react-popover+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/site-header-DbUrehRL.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var mabdullah_logo_default = "/assets/mabdullah-logo-Ba6PvrGg.png";
/**
* Wordmark and mark, light on dark headers, dark on light surfaces.
*
* The mark is bundled from src/assets, so it is hashed and served with the
* rest of the build. It used to be read from src/assets/*.asset.json, which is
* only a pointer to Lovable's asset host and 404s on any other host — that was
* the broken logo on Vercel. The unused pointer file is left in place because
* Lovable maintains it.
*/
function Logo({ light = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: localePath("/", useLocale()),
		dir: "ltr",
		lang: "en",
		translate: "no",
		className: `@container block w-[22rem] min-w-0 max-w-full ${light ? "text-ink-foreground drop-shadow-sm" : "text-ink"}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "grid grid-cols-[auto_1fr] items-center gap-x-2.5 gap-y-1 @min-[21.75rem]:gap-y-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: mabdullah_logo_default,
					alt: "",
					className: "size-10 @min-[21.75rem]:row-span-2 @min-[21.75rem]:size-11",
					width: 44,
					height: 44
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "font-display text-lg font-semibold leading-tight @min-[21.75rem]:text-xl",
					children: [
						"M Abdullah",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "@max-[21.75rem]:block @max-[21.75rem]:font-sans @max-[21.75rem]:text-[0.6875rem] @max-[21.75rem]:font-bold @max-[21.75rem]:uppercase @max-[21.75rem]:tracking-[0.16em]",
							children: "International"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "col-span-2 font-sans text-xs font-semibold leading-snug @min-[18rem]:text-[0.8125rem] @min-[21.75rem]:col-span-1",
					children: [
						"Govt. Approved Recruiting Agent",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "whitespace-nowrap",
							children: "(RL No-2205)"
						})
					]
				})
			]
		})
	});
}
/**
* A navigation link driven by data rather than a literal route.
*
* The router types `to` against the generated route tree, which a value read
* from `site-nav.ts` cannot satisfy, so the path is cast to one known literal.
* Routing still resolves the real value at runtime. A link whose `to` is null
* is a page that is designed but not built yet, and renders as plain text.
*/
function SiteLink({ to, className, children }) {
	const locale = useLocale();
	if (!to) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className,
		"aria-disabled": "true",
		title: "Not published yet",
		children
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: localePath(to, locale),
		className,
		children
	});
}
function NavGroup({ group, shortcuts = [] }) {
	const t = useT();
	const id = (0, import_react.useId)();
	const [expanded, setExpanded] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-w-0 border-t sm:border-0",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				"aria-controls": id,
				"aria-expanded": expanded,
				onClick: () => setExpanded(!expanded),
				className: "flex min-h-12 w-full items-center justify-between gap-2 text-start font-semibold text-ink sm:hidden",
				children: [t(group.heading), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: expanded ? "size-4 rotate-180" : "size-4" })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow mb-2 hidden text-primary sm:block",
				children: t(group.heading)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				id,
				className: expanded ? "pb-3 sm:pb-0" : "hidden sm:block",
				children: group.links.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
					className: link.to && shortcuts.includes(link.to) ? "hidden sm:block" : void 0,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteLink, {
						to: link.to,
						className: "flex min-h-11 items-center text-[0.95rem] font-medium leading-snug text-ink hover:text-primary hover:underline sm:min-h-8 sm:py-1",
						children: t(link.label)
					})
				}, link.label))
			})
		]
	});
}
/** Shared footer. Link columns come from `site-nav.ts`, same as the menu. */
function SiteFooter() {
	const tr = useT();
	const settings = useSiteSettings();
	const social = [
		{
			label: "Facebook",
			href: settings.facebook
		},
		{
			label: "LinkedIn",
			href: settings.linkedin
		},
		{
			label: "YouTube",
			href: settings.youtube
		}
	].filter((a) => Boolean(a.href));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "border-t bg-card",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-x grid grid-cols-1 py-6 sm:grid-cols-3 sm:gap-6 sm:py-12 lg:grid-cols-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-6 sm:col-span-3 sm:mb-0 lg:col-span-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground",
						children: tr("Licensed overseas manpower recruitment from Bangladesh.")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "my-4 flex flex-col items-start gap-1 text-sm text-primary",
						translate: "no",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							dir: "ltr",
							className: "hover:underline",
							href: "tel:" + phones[0].number.replace(/\s/g, ""),
							children: phones[0].number
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							dir: "ltr",
							className: "hover:underline",
							href: "mailto:" + emails[0].address,
							children: emails[0].address
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LanguagePicker, {})
				]
			}), footerColumns.map((column) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavGroup, { group: column }, column.heading))]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "border-t",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-x flex flex-col justify-between gap-2 py-5 text-[0.8125rem] text-muted-foreground sm:flex-row sm:items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" ",
					tr("M Abdullah International. All rights reserved.")
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-4",
					children: [social.map((account) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: account.href,
						target: "_blank",
						rel: "noreferrer noopener",
						className: "hover:text-primary",
						children: account.label
					}, account.label)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tr(company.city) })]
				})]
			})
		})]
	});
}
var Popover = Root2;
var PopoverTrigger = Trigger;
var PopoverContent = import_react.forwardRef(({ className, align = "center", sideOffset = 4, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2, {
	ref,
	align,
	sideOffset,
	className: cn("z-50 w-72 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-popover-content-transform-origin)", className),
	...props
}) }));
PopoverContent.displayName = Content2.displayName;
var shortcuts = [
	{
		to: "/jobs",
		label: "Job circulars"
	},
	{
		to: "/status",
		label: "Check Application Status"
	},
	{
		to: "/apply",
		label: "Submit your CV"
	},
	{
		to: "/request-manpower",
		label: "Hire workers"
	},
	{
		to: "/contact",
		label: "Contact us"
	}
];
var shortcutPaths = shortcuts.map(({ to }) => to);
function SiteHeader({ variant = "solid" }) {
	const settings = useSiteSettings();
	const whatsapp = whatsappLink(settings);
	const locale = useLocale();
	const t = useT();
	const ready = useFormReady();
	const pathname = useRouterState({ select: (state) => state.location.pathname + state.location.searchStr });
	const [open, setOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: variant === "overlay" ? "absolute inset-x-0 top-0 z-30 bg-linear-to-b from-ink/75 to-transparent" : "relative z-30 bg-ink",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "border-b border-ink-foreground/10 bg-ink/40 backdrop-blur-sm",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-x flex min-h-11 items-center justify-between gap-1 text-[0.8125rem] text-ink-foreground sm:gap-4 sm:text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "min-w-0 text-balance py-1 leading-tight",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteLink, {
						to: "/status",
						className: "hover:underline",
						children: t("Check your status")
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex shrink-0 items-center gap-3 sm:gap-7",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLink, {
							to: "/for-employers",
							className: "hidden min-h-11 items-center gap-1 hover:underline sm:inline-flex",
							children: [
								t("For employers"),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "h-3 w-3" })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hidden items-center gap-0.5 sm:flex sm:gap-2",
							children: locales.map((code) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: localePath(pathname, code),
								hrefLang: code,
								lang: code,
								onClick: (e) => {
									saveLanguage(code);
									e.currentTarget.hash = location.hash;
								},
								"aria-current": code === locale ? "true" : void 0,
								className: "inline-flex min-h-11 min-w-11 items-center justify-center px-1 font-medium hover:underline aria-current:font-bold aria-current:underline aria-current:decoration-cyan aria-current:decoration-2 aria-current:underline-offset-[6px]",
								children: localeNames[code]
							}, code))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LanguagePicker, { compact: true })
					]
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-x flex min-h-20 items-center justify-between gap-2 py-3 sm:gap-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, { light: true }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "hidden min-w-0 flex-wrap items-center justify-end gap-x-6 gap-y-1 lg:flex",
					children: mainLinks.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteLink, {
						to: link.to,
						className: "inline-flex min-h-11 items-center text-sm font-semibold text-ink-foreground decoration-2 underline-offset-[7px] hover:underline hover:decoration-cyan/75 aria-[current=page]:text-cyan aria-[current=page]:underline",
						children: t(link.label)
					}, link.to))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, {
					open,
					onOpenChange: setOpen,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
						asChild: true,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							disabled: !ready,
							"aria-label": t(open ? "Close menu" : "Open menu"),
							"aria-expanded": open,
							className: "inline-flex h-11 min-w-11 shrink-0 items-center justify-center gap-2.5 rounded-full bg-card min-[420px]:px-5 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5",
							children: [open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden min-[420px]:inline",
								children: t("Menu")
							})]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverContent, {
						align: direction(locale) === "rtl" ? "start" : "end",
						dir: direction(locale),
						"aria-label": t("Menu"),
						collisionPadding: 12,
						sideOffset: 26,
						className: "w-[min(42rem,calc(100vw-2rem))] max-h-[var(--radix-popover-content-available-height)] overflow-y-auto overscroll-contain rounded-2xl p-0",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							onClick: (event) => {
								if (event.target instanceof Element && event.target.closest("a")) setOpen(false);
							},
							className: "px-5 py-2 sm:p-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "pb-2 sm:hidden",
									children: shortcuts.map(({ to, label }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteLink, {
										to,
										className: "flex min-h-11 items-center justify-between gap-2 font-semibold text-primary aria-[current=page]:underline aria-[current=page]:underline-offset-4",
										children: [t(label), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-4" })]
									}, to))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "sm:grid sm:grid-cols-2 sm:gap-x-6",
									children: menuColumns.map((column) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "sm:space-y-5",
										children: column.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NavGroup, {
											group,
											shortcuts: shortcutPaths
										}, group.heading))
									}, column[0]?.heading))
								}),
								whatsapp && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: whatsapp,
									target: "_blank",
									rel: "noreferrer noopener",
									className: "mt-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-secondary px-5 font-semibold text-primary",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-4" }),
										" ",
										t("WhatsApp us")
									]
								})
							]
						})
					})]
				})
			]
		})]
	});
}
//#endregion
export { mabdullah_logo_default as i, SiteHeader as n, SiteLink as r, SiteFooter as t };
