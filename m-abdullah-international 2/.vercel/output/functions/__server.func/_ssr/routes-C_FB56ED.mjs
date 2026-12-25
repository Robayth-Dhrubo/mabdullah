import { i as __toESM } from "../_runtime.mjs";
import { s as localePath } from "./language-GJ7Ijbtb.mjs";
import { A as tradeAreas, O as steps, S as phones, d as emails, r as centre } from "./site-nav-K9KHstmZ.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { i as useLocale, o as useT } from "./i18n-C_OfvFpK.mjs";
import { y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { B as ChevronDown, C as Mail, G as BadgeCheck, H as CalendarClock, I as Clock3, K as ArrowUpRight, L as ClipboardList, M as FileCheckCorner, O as GraduationCap, R as CircleCheck, U as Building2, V as Check, _ as Phone, a as Upload, c as ShieldCheck, d as Search, g as Plane, i as UserCheck, j as FileSearch, k as Globe, n as Users, p as ReceiptText, q as ArrowRight, r as UserRound, v as PhoneCall } from "../_libs/lucide-react.mjs";
import { r as indexLoader } from "./page-loaders-C89xkStj.mjs";
import { t as hero_workforce_v2_default } from "./hero-workforce-v2-BvRg9jrZ.mjs";
import { t as training_workshop_default } from "./training-workshop-BNly3F_s.mjs";
import { n as whatsappLink, t as useSiteSettings } from "./use-settings-B-1yVTnV.mjs";
import { i as mabdullah_logo_default, n as SiteHeader, t as SiteFooter } from "./site-header-DbUrehRL.mjs";
import { t as usePageData } from "./page-data-BVfwJpHo.mjs";
import { c as routeTo, n as MAP_VIEW, r as countryDots, s as routeLayout, t as Flag } from "./flag-DSV2rX0V.mjs";
import { r as workerCategories } from "./services-B16O8BxD.mjs";
import { t as JobStatusBadge } from "./job-status-CsZkCcPY.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/departure-hall-C4ZkbvA1.js
var departure_hall_default = "/assets/departure-hall-GqTzGqa7.jpg";
//#endregion
//#region node_modules/.nitro/vite/services/ssr/assets/routes-C_FB56ED.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var recruitment_consultation_default = "/assets/recruitment-consultation-Da2RTyn1.jpg";
var route_map_land_default = "/assets/route-map-land-CaoP_9id.svg";
var Route = createFileRoute("/")({
	loader: indexLoader,
	head: () => ({ meta: [
		{ title: "M Abdullah International — Overseas Employment from Bangladesh" },
		{
			name: "description",
			content: "Established in 2016, M Abdullah International (RL No. 2205) connects Bangladeshi workers with verified overseas jobs across the Gulf, Europe and Asia."
		},
		{
			property: "og:title",
			content: "M Abdullah International — Work abroad the verified way"
		},
		{
			property: "og:description",
			content: "Licensed recruitment agency (RL No. 2205). Verified circulars, in-house trade training and a clear route abroad."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: Index
});
var ESTABLISHED = 2016;
function useNumber() {
	const locale = useLocale();
	const regular = new Intl.NumberFormat(locale);
	const padded = new Intl.NumberFormat(locale, { minimumIntegerDigits: 2 });
	return (n, digits = 1) => (digits === 2 ? padded : regular).format(n);
}
function Index() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "recruitment-home relative min-h-screen bg-[#f7f6f2]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, { variant: "overlay" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Credentials, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Introduction, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PublicUpdates, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlobalReach, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VerifyFirst, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Journey, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Training, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Closing, {})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
function useMotionInView(enabled = true) {
	const target = (0, import_react.useRef)(null);
	const [inView, setInView] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!target.current || !enabled) return;
		const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
		let visible = typeof IntersectionObserver === "undefined";
		const sync = () => setInView(visible && !preference.matches);
		const observer = visible ? null : new IntersectionObserver(([entry]) => {
			visible = !!entry?.isIntersecting;
			sync();
		});
		observer?.observe(target.current);
		preference.addEventListener("change", sync);
		sync();
		return () => {
			observer?.disconnect();
			preference.removeEventListener("change", sync);
		};
	}, [enabled]);
	return {
		target,
		inView: enabled && inView
	};
}
function Hero() {
	const tr = useT();
	const locale = useLocale();
	const number = useNumber();
	const { destinations } = useSiteSettings();
	const { jobs } = usePageData();
	const live = destinations.filter((d) => d.active && !d.isTarget);
	const featured = jobs.find((j) => j.status === "open" || j.status === "closing-soon");
	const { target, inView } = useMotionInView();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		ref: target,
		"data-running": inView,
		className: "home-hero relative isolate flex min-h-[min(100svh,58rem)] items-center overflow-hidden bg-ink text-ink-foreground",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: hero_workforce_v2_default,
				alt: tr("Bangladeshi skilled workers on a Gulf construction site at sunset"),
				fetchPriority: "high",
				width: 1920,
				height: 1088,
				className: "absolute inset-0 -z-20 h-full w-full -scale-x-100 object-cover object-[30%_center] rtl:scale-x-100 lg:object-center"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/80 to-ink/40 md:bg-linear-to-r md:from-ink md:via-ink/85 md:to-ink/10 rtl:md:bg-linear-to-l" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "hero-atmosphere pointer-events-none absolute inset-0 -z-20 overflow-hidden rtl:-scale-x-100",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-x-0 top-0 -z-10 h-44 bg-linear-to-b from-ink/90 via-ink/35 to-transparent" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-x grid items-end gap-12 pb-10 pt-44 sm:pb-16 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-16 lg:pt-48",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 max-w-2xl animate-rise",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-3.5 py-1.5 text-[0.8125rem] font-semibold text-cyan",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-4" }), tr("For candidates")]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "mt-7 [overflow-wrap:anywhere] text-[clamp(2.6rem,7vw,6rem)] font-normal leading-[0.98] tracking-[-0.03em] !text-white",
							children: [
								tr("Work abroad,"),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
									className: "block text-cyan",
									children: tr("the verified way.")
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 max-w-lg text-lg leading-relaxed text-white/90",
							children: tr("Every job we recruit for is published under our licence. Check it, then apply directly — no brokers in between.")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-9 flex flex-wrap items-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: localePath("/jobs", locale),
								className: "group inline-flex min-h-13 items-center gap-2.5 rounded-full bg-white px-7 font-semibold text-ink shadow-lift transition-transform hover:-translate-y-0.5",
								children: [tr("Browse job circulars"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4 transition-transform group-hover:translate-x-1" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: localePath("/status", locale),
								className: "inline-flex min-h-13 items-center gap-2.5 rounded-full border border-white/25 px-6 font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "size-4" }),
									" ",
									tr("Track your application")
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-10 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-white/20 pt-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "#destinations",
									className: "group flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex -space-x-2.5 rtl:space-x-reverse",
										children: live.slice(0, 5).map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "grid size-9 place-items-center overflow-hidden rounded-full bg-white ring-2 ring-ink",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, {
												country: d.name,
												size: 48,
												className: "max-w-none rounded-none"
											})
										}, d.slug))
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm leading-snug text-white/80",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block font-semibold text-white group-hover:underline group-hover:underline-offset-4",
											children: tr("{count} destinations").replace("{count}", number(live.length))
										}), live.some((d) => d.region.includes("America") || d.region === "Oceania") ? tr("International network") : tr("Gulf, Europe and Asia")]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm leading-snug text-white/80",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block font-semibold text-white",
										children: tr("Since 2016")
									}), tr("Licensed recruitment")]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: localePath("/request-manpower", locale),
									className: "group text-sm leading-snug text-white/80 hover:text-white",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "block font-semibold text-white",
										children: tr("Hiring workers?")
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1",
										children: [tr("Request manpower"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-3.5 transition-transform group-hover:translate-x-0.5" })]
									})]
								})
							]
						})
					]
				}), featured && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative hidden lg:block",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"aria-hidden": "true",
						className: "absolute inset-x-6 -top-4 bottom-4 rounded-2xl border border-white/10 bg-white/10"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: localePath("/jobs/" + encodeURIComponent(featured.slug), locale),
						className: "group relative block rounded-2xl bg-white p-5 text-ink shadow-lift",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[11px] font-semibold uppercase tracking-[0.14em] text-primary",
									children: tr("Now recruiting")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(JobStatusBadge, { status: featured.status })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-4 overflow-hidden rounded-xl",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: featured.img,
									alt: "",
									width: 800,
									height: 450,
									className: "aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-105"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-4 flex items-center gap-2 text-sm text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, {
										country: featured.country,
										size: 20
									}),
									" ",
									tr(featured.country)
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1.5 font-display text-xl leading-snug",
								children: tr(featured.title)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-4 flex items-center justify-between border-t border-ink/10 pt-4 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1.5 text-muted-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-4" }),
										" ",
										featured.vacancies === 1 ? tr("1 position") : tr("{count} positions").replace("{count}", number(featured.vacancies))
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1 font-semibold text-primary",
									children: [
										tr("View circular"),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-4" })
									]
								})]
							})
						]
					})]
				})]
			})
		]
	});
}
function PublicUpdates() {
	const { notices = [] } = usePageData();
	const tr = useT();
	const locale = useLocale();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "container-x pb-14 md:pb-20",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-5 border-t border-ink/15 pt-7 md:grid-cols-2 md:gap-14",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow mb-2 text-primary",
				children: tr("Explore")
			}), [
				["/services", "Recruitment services"],
				["/related-businesses", "Related businesses"],
				["/success-stories", "Success stories"]
			].map(([href, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				className: "flex min-h-12 items-center justify-between gap-2 border-b border-ink/10 font-semibold hover:text-primary",
				href: localePath(href, locale),
				children: [tr(label), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-4 shrink-0" })]
			}, href))] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
				href: localePath("/notices", locale),
				className: "eyebrow mb-2 inline-flex items-center gap-2 text-primary hover:underline",
				children: [
					tr("Notices"),
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-4" })
				]
			}), notices.length ? notices.map((notice) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				className: "flex min-h-12 items-center border-b border-ink/10 py-2 text-sm font-medium hover:text-primary",
				href: localePath("/notices/" + encodeURIComponent(notice.id), locale),
				children: tr(notice.title)
			}, notice.id)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "py-3 text-muted-foreground",
				children: tr("No current notices.")
			})] })]
		})
	});
}
function Credentials() {
	const tr = useT();
	const items = [
		{
			icon: Building2,
			label: "Recruitment offices",
			value: "Motijheel and Purana Paltan"
		},
		{
			icon: BadgeCheck,
			label: "Industry association",
			value: "BAIRA member"
		},
		{
			icon: GraduationCap,
			label: "In-house preparation",
			value: "Raabed Technical Training Center"
		},
		{
			icon: Globe,
			label: "Regional presence",
			value: "Representative in the GCC"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		"aria-label": tr("Credentials"),
		className: "border-b border-ink/10 bg-white",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "container-x grid gap-x-10 gap-y-6 py-8 sm:grid-cols-2 lg:grid-cols-4",
			children: items.map(({ icon: Icon, label, value }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "grid size-11 shrink-0 place-items-center rounded-full bg-primary/10 text-primary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
						className: "size-5",
						strokeWidth: 1.6
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: tr(label)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-0.5 font-semibold text-ink",
						children: tr(value)
					})]
				})]
			}, label))
		})
	});
}
function Introduction() {
	const tr = useT();
	const locale = useLocale();
	const { trades } = useSiteSettings();
	const sectors = trades ?? workerCategories;
	const roles = sectors.reduce((sum, c) => sum + c.roles.length, 0);
	const number = useNumber();
	const stats = [
		{
			value: number((/* @__PURE__ */ new Date()).getUTCFullYear() - ESTABLISHED),
			label: "Years of licensed recruitment"
		},
		{
			value: number(tradeAreas.length),
			label: "Training programmes"
		},
		{
			value: number(sectors.length),
			label: "Trade sectors"
		},
		{
			value: number(roles),
			label: "Job roles recruited"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "about",
		className: "py-20 sm:py-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-x grid items-center gap-16 md:grid-cols-2 md:gap-12 lg:gap-20",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow text-primary",
					children: tr("Who we are")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-5 text-balance text-[clamp(2.1rem,4vw,3.5rem)] font-normal leading-[1.06]",
					children: tr("M Abdullah International — Your Trusted Partner for Overseas Employment")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-lg leading-relaxed text-muted-foreground",
					children: tr("Based in Bangladesh, we connect skilled, semi-skilled and non-skilled workers with overseas employers. We source and screen candidates, arrange interviews and guide applicants through the recruitment process.")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8 grid grid-cols-2 gap-x-6 border-b border-ink/15",
					children: stats.map(({ value, label }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border-t border-ink/15 py-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-4xl leading-none tracking-[-0.03em] text-primary sm:text-5xl",
							children: value
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-snug text-muted-foreground",
							children: tr(label)
						})]
					}, label))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: localePath("/about", locale),
					className: "group mt-8 inline-flex items-center gap-2 font-semibold text-primary",
					children: [tr("Read the company profile"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4 transition-transform group-hover:translate-x-1" })]
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative mx-auto w-full max-w-[34rem]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"aria-hidden": "true",
						className: "absolute -end-4 -top-4 h-2/3 w-2/3 rounded-[2rem] bg-primary/10"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: recruitment_consultation_default,
						alt: tr("A recruitment officer reviewing a candidate's documents"),
						loading: "lazy",
						decoding: "async",
						width: 1024,
						height: 1280,
						className: "relative aspect-[5/4] w-full rounded-[1.75rem] bg-secondary object-cover shadow-lift md:aspect-[4/5]"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute -bottom-6 start-4 flex items-center gap-3 rounded-2xl bg-white p-3.5 pe-5 shadow-lift sm:-start-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: mabdullah_logo_default,
							alt: "",
							width: 44,
							height: 44,
							className: "size-11"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold text-ink",
							children: "M Abdullah International"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: tr("Licensed recruitment")
						})] })]
					})
				]
			})]
		})
	});
}
/** Permanent map labels; Gulf and European states share a callout instead. */
var placements = {
	Libya: "bottom",
	Jordan: "top",
	Kyrgyzstan: "top",
	Malaysia: "right"
};
var placementClass = {
	right: "translate-x-3 -translate-y-1/2",
	left: "-translate-x-[calc(100%+0.75rem)] -translate-y-1/2",
	top: "-translate-x-1/2 -translate-y-[calc(100%+0.75rem)]",
	bottom: "-translate-x-1/2 translate-y-3"
};
var regionFilters = [
	{
		id: "all",
		label: "All destinations",
		regions: []
	},
	{
		id: "gulf",
		label: "The Gulf",
		regions: ["Gulf"]
	},
	{
		id: "europe",
		label: "Europe",
		regions: ["Europe"]
	},
	{
		id: "mena",
		label: "Middle East & Africa",
		regions: [
			"Middle East",
			"North Africa",
			"Africa"
		]
	},
	{
		id: "asia",
		label: "Asia",
		regions: [
			"Central Asia",
			"Southeast Asia",
			"South Asia",
			"East Asia",
			"Asia"
		]
	},
	{
		id: "americas",
		label: "Americas",
		regions: [
			"North America",
			"South America",
			"Americas"
		]
	},
	{
		id: "oceania",
		label: "Oceania",
		regions: ["Oceania"]
	}
];
function at([x, y]) {
	return {
		left: `${x / MAP_VIEW.width * 100}%`,
		top: `${y / MAP_VIEW.height * 100}%`
	};
}
/** A feathered band of light travels along the route, fading at both ends. */
function RouteArc({ slug, origin, point, index, count, running, highlighted, dimmed }) {
	const id = "arc-" + slug;
	const dx = point[0] - origin[0];
	const dy = point[1] - origin[1];
	const start = -.36 * dx + " " + -.36 * dy;
	const end = dx + " " + dy;
	const phase = (index * .381966 + .15) % 1;
	const period = highlighted ? 8 : Math.max(8, count * 1.2);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
		"aria-hidden": "true",
		pointerEvents: "none",
		opacity: dimmed ? .15 : 1,
		className: "transition-opacity duration-300",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				id,
				d: routeTo(origin, point),
				vectorEffect: "non-scaling-stroke"
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("use", {
				href: "#" + id,
				fill: "none",
				stroke: "url(#route-" + slug + ")",
				strokeLinecap: "round",
				className: "route-track",
				strokeWidth: highlighted ? 2 : 1.25,
				opacity: highlighted || dimmed ? .8 : .45
			}),
			running && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
				className: "route-flow",
				fill: "none",
				stroke: "url(#fiber-" + slug + ")",
				strokeLinecap: "round",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("linearGradient", {
						id: "fiber-" + slug,
						href: "#fiber-stops",
						gradientUnits: "userSpaceOnUse",
						x1: origin[0],
						y1: origin[1],
						x2: point[0],
						y2: point[1],
						gradientTransform: "translate(" + start + ")",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("animateTransform", {
							attributeName: "gradientTransform",
							type: "translate",
							values: start + ";" + end + ";" + end,
							keyTimes: "0;" + (7.65 / period).toFixed(5) + ";1",
							dur: period + "s",
							begin: (-phase * period).toFixed(3) + "s",
							repeatCount: "indefinite"
						})
					}) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("use", {
						href: "#" + id,
						className: "fiber-halo",
						strokeWidth: "13",
						opacity: ".08"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("use", {
						href: "#" + id,
						className: "fiber-glow",
						strokeWidth: "7",
						opacity: ".16"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("use", {
						href: "#" + id,
						className: "fiber-edge",
						strokeWidth: "4",
						opacity: ".26"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("use", {
						href: "#" + id,
						className: "fiber-core",
						strokeWidth: "2.25",
						opacity: ".94"
					})
				]
			})
		]
	});
}
function GlobalReach() {
	const tr = useT();
	const locale = useLocale();
	const number = useNumber();
	const { destinations } = useSiteSettings();
	const { jobs } = usePageData();
	const [active, setActive] = (0, import_react.useState)(null);
	const [filter, setFilter] = (0, import_react.useState)("all");
	const [expanded, setExpanded] = (0, import_react.useState)(false);
	const directory = (0, import_react.useRef)(null);
	const live = destinations.filter((d) => d.active && !d.isTarget);
	const { plotted, project, scale, world, dotTransform, origin } = routeLayout(destinations);
	const { target, inView } = useMotionInView(plotted.length > 0);
	function selectRegion(id) {
		setFilter(id);
		setExpanded(false);
		setActive(null);
	}
	const liveNames = new Map(plotted.map((d) => [d.canonical, d.name]));
	const groups = [{
		id: "gulf",
		region: "Gulf",
		label: "The Gulf",
		center: project([51.5, 25.8]),
		radius: 92 * scale,
		card: project([57, 13]),
		cardClass: "-translate-x-1/2",
		from: [0, 1]
	}, {
		id: "europe",
		region: "Europe",
		label: "Europe",
		center: project([19.5, 47]),
		radius: 118 * scale,
		card: project([-17.5, 66.5]),
		cardClass: "",
		from: [-.71, -.71]
	}].flatMap((c) => {
		const places = plotted.filter((d) => d.region === c.region);
		if (!places.length) return [];
		const cardPositions = c.id === "europe" ? [
			c.card,
			[25, 15],
			[25, 560]
		] : [
			c.card,
			[770, 560],
			[1280, 560]
		];
		const cardHeight = places.length > 6 ? 245 : 210;
		const card = cardPositions.find(([left, top]) => {
			const x = c.id === "gulf" ? left - 185 : left;
			return x >= 0 && x + 370 <= 1500 && top + cardHeight <= 820 && !plotted.some(({ point: [px, py] }) => px > x - 14 && px < x + 384 && py > top - 14 && py < top + cardHeight);
		});
		if (!card) return [];
		const lineTo = c.id === "europe" ? [card[0] + 175, card[1] + 80] : card;
		return [{
			...c,
			card,
			lineTo,
			places
		}];
	});
	const isOn = (name) => active === name || groups.some((c) => c.id === active && c.places.some((d) => d.name === name));
	const continents = new Set(live.map((d) => {
		if (d.region.includes("Africa")) return "Africa";
		if (d.region.includes("Asia") || d.region === "Gulf" || d.region === "Middle East") return "Asia";
		return d.region;
	}));
	const reachTitle = live.length === 1 ? "From Dhaka to one country." : continents.size === 3 ? "From Dhaka to {count} countries across three continents." : "From Dhaka to {count} countries.";
	const hasWorldwideRoutes = Array.from(continents).some((c) => ![
		"Africa",
		"Asia",
		"Europe"
	].includes(c));
	const postings = live.map((d) => {
		const job = jobs.find((j) => j.country === d.name && j.status !== "closed" && j.status !== "draft");
		const base = {
			country: d.name,
			slug: d.slug,
			region: d.region,
			img: d.img
		};
		if (job) return {
			...base,
			title: job.title,
			trade: job.category,
			positions: job.vacancies,
			contract: job.contract,
			jobSlug: job.slug,
			status: job.status
		};
		return {
			...base,
			trade: "Destination guide",
			title: d.trades[0] || d.name
		};
	});
	if (!live.length) return null;
	const filters = regionFilters.map(({ id, label, regions }) => ({
		id,
		label,
		items: regions.length ? postings.filter((p) => regions.includes(p.region)) : postings
	})).filter((f) => f.items.length);
	const chosen = filters.find((f) => f.id === filter) ?? filters[0];
	const visible = [...chosen.items].sort((a, b) => Number(Boolean(b.jobSlug)) - Number(Boolean(a.jobSlug)));
	const hasPostings = visible.some((item) => item.jobSlug);
	function toggleDirectory() {
		setExpanded(!expanded);
		if (expanded) {
			directory.current?.scrollIntoView({ block: "start" });
			directory.current?.focus({ preventScroll: true });
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "destinations",
		className: "relative bg-ink py-20 text-ink-foreground sm:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			id: "countries",
			className: "container-x",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-8 md:grid-cols-12 md:items-end",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "md:col-span-7",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow text-cyan",
							children: tr("Global reach")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-5 text-balance text-[clamp(2.25rem,4.6vw,4rem)] font-normal leading-[1.04] !text-white",
							children: tr(reachTitle).replace("{count}", number(live.length))
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-lg leading-relaxed text-white/80 md:col-span-5",
						children: tr(hasWorldwideRoutes ? "Our Dhaka offices connect candidates in Bangladesh with overseas employers. Select a destination to see its recruitment details." : "Our network runs from two offices in Dhaka to employers across the Gulf, Europe and Asia, with a representative on the ground in the GCC.")
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-12 overflow-hidden rounded-[1.75rem] border border-white/10 bg-[radial-gradient(ellipse_at_70%_45%,rgba(84,190,200,0.12),transparent_60%)] p-3 sm:p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						ref: target,
						className: "route-map relative aspect-[1500/820] w-full",
						"data-running": inView,
						dir: "ltr",
						onMouseLeave: () => setActive(null),
						children: [
							!world && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: "/assets/route-map-land-CaoP_9id.svg",
								alt: "",
								"aria-hidden": "true",
								loading: "lazy",
								width: "1500",
								height: "820",
								draggable: false,
								className: "absolute inset-0 h-full w-full select-none"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
								viewBox: `0 0 ${MAP_VIEW.width} ${MAP_VIEW.height}`,
								className: "absolute inset-0 h-full w-full",
								role: "group",
								"aria-label": tr("Map of recruitment routes from Dhaka to each destination"),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
											id: "fiber-stops",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
													offset: "0",
													stopColor: "#1bc6b8",
													stopOpacity: "0"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
													offset: ".05",
													stopColor: "#1bc6b8",
													stopOpacity: ".12"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
													offset: ".105",
													stopColor: "#29ead0",
													stopOpacity: ".55"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
													offset: ".15",
													stopColor: "#53f8d9",
													stopOpacity: ".92"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
													offset: ".18",
													stopColor: "#9bffe8"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
													offset: ".21",
													stopColor: "#53f8d9",
													stopOpacity: ".92"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
													offset: ".255",
													stopColor: "#29ead0",
													stopOpacity: ".55"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
													offset: ".31",
													stopColor: "#1bc6b8",
													stopOpacity: ".12"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
													offset: ".36",
													stopColor: "#1bc6b8",
													stopOpacity: "0"
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("radialGradient", {
											id: "dhaka-glow",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
												offset: "0",
												style: {
													stopColor: "var(--brand)",
													stopOpacity: .16
												}
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
												offset: "1",
												style: {
													stopColor: "var(--brand)",
													stopOpacity: 0
												}
											})]
										}),
										plotted.map(({ slug, point }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
											id: `route-${slug}`,
											gradientUnits: "userSpaceOnUse",
											x1: origin[0],
											y1: origin[1],
											x2: point[0],
											y2: point[1],
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
												offset: "0",
												style: { stopColor: "var(--brand)" }
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
												offset: "1",
												style: { stopColor: "var(--cyan)" }
											})]
										}, slug))
									] }),
									world && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("image", {
										href: "/assets/route-map-world-1ILzLdWo.svg",
										...world,
										"aria-hidden": "true",
										pointerEvents: "none"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
										stroke: "white",
										strokeOpacity: "0.06",
										strokeDasharray: "2 8",
										children: [[
											0,
											20,
											40,
											60,
											80,
											100,
											120
										].map((lon) => {
											const [x] = project([lon, 0]);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
												x1: x,
												y1: 0,
												x2: x,
												y2: MAP_VIEW.height
											}, `lon-${lon}`);
										}), [
											0,
											20,
											40,
											60
										].map((lat) => {
											const [, y] = project([0, lat]);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
												x1: 0,
												y1: y,
												x2: MAP_VIEW.width,
												y2: y
											}, `lat-${lat}`);
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {
										className: "max-md:hidden",
										fill: "white",
										fillOpacity: "0.28",
										fontSize: "13",
										letterSpacing: "1",
										children: [
											0,
											20,
											40,
											60
										].map((lat) => {
											const [, y] = project([0, lat]);
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
												x: 10,
												y: y - 6,
												children: lat === 0 ? "0°" : `${lat}°N`
											}, `latlabel-${lat}`);
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
										fill: "white",
										fillOpacity: "0.22",
										fontSize: "22",
										fontWeight: "600",
										letterSpacing: "9",
										className: "max-sm:hidden",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
												x: project([14, 8])[0],
												y: project([14, 8])[1],
												children: tr("AFRICA")
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
												x: project([96, 52])[0],
												y: project([96, 52])[1],
												children: tr("ASIA")
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
												x: project([76, -9])[0],
												y: project([76, -9])[1],
												fontStyle: "italic",
												fontWeight: "400",
												letterSpacing: "4",
												fontSize: "18",
												children: tr("INDIAN OCEAN")
											})
										]
									}),
									Object.entries(countryDots).filter(([name]) => name === "Bangladesh" || liveNames.has(name)).map(([name, d]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										transform: dotTransform,
										d,
										fill: "none",
										strokeWidth: "5.6",
										strokeLinecap: "round",
										style: {
											stroke: name === "Bangladesh" ? "var(--brand)" : "var(--cyan)",
											opacity: name === "Bangladesh" ? .75 : active ? isOn(liveNames.get(name) ?? name) ? 1 : .3 : .55,
											transition: "opacity 300ms"
										}
									}, name)),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx: origin[0],
										cy: origin[1],
										r: "110",
										fill: "url(#dhaka-glow)"
									}),
									groups.map(({ id, center: [cx, cy], radius, lineTo, from }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										cx,
										cy,
										r: radius,
										fill: "white",
										fillOpacity: active === id ? .08 : .03,
										stroke: "white",
										strokeOpacity: "0.4",
										strokeDasharray: "4 6"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
										className: "max-md:hidden",
										x1: cx + from[0] * radius,
										y1: cy + from[1] * radius,
										x2: lineTo[0],
										y2: lineTo[1],
										stroke: "white",
										strokeOpacity: "0.4"
									})] }, `ring-${id}`)),
									plotted.map(({ name, slug, point }, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RouteArc, {
										slug,
										origin,
										point,
										index,
										count: plotted.length,
										running: inView,
										highlighted: isOn(name),
										dimmed: !!active && !isOn(name)
									}, slug)),
									plotted.map(({ name, slug, point: [x, y] }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: localePath("/countries/" + slug, locale),
										"aria-label": tr(name),
										onMouseEnter: () => setActive(name),
										onMouseLeave: () => setActive(null),
										onFocus: () => setActive(name),
										onBlur: () => setActive(null),
										className: "cursor-pointer",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", { children: tr(name) }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
												cx: x,
												cy: y,
												r: isOn(name) ? 17 : 12,
												fill: "white",
												fillOpacity: isOn(name) ? .22 : .1
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
												cx: x,
												cy: y,
												r: "5",
												style: { fill: isOn(name) ? "var(--cyan)" : "#b6d4d4" },
												stroke: "var(--ink)",
												strokeWidth: "1.5"
											})
										]
									}, slug)),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
										className: "route-origin",
										cx: origin[0],
										cy: origin[1],
										r: "9",
										style: { fill: "var(--brand)" },
										stroke: "#bbddce",
										strokeWidth: "2"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "pointer-events-none absolute inset-0 hidden md:block",
								children: [
									plotted.map(({ name, slug, point, canonical }) => {
										const [x, y] = point;
										const preferred = placements[canonical];
										const nearby = plotted.some((other) => other.slug !== slug && Math.abs(other.point[0] - x) < 195 && Math.abs(other.point[1] - y) < 105);
										const reveal = active === name || !nearby && !Object.hasOwn(countryDots, canonical);
										const placement = (nearby && preferred === "right" ? void 0 : preferred) ?? (reveal ? x < 180 ? "right" : x > 1320 ? "left" : y < 110 ? "bottom" : "top" : void 0);
										if (!placement) return null;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: localePath("/countries/" + slug, locale),
											tabIndex: -1,
											style: at(point),
											onMouseEnter: () => setActive(name),
											onMouseLeave: () => setActive(null),
											className: `pointer-events-auto absolute flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-semibold shadow-lg transition-colors ${placementClass[placement]} ${isOn(name) ? "z-10 border-cyan bg-cyan text-ink" : "border-white/15 bg-ink/90 text-white"}`,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, {
												country: canonical,
												size: 16
											}), tr(name)]
										}, `label-${slug}`);
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										style: at(origin),
										className: "absolute flex items-center gap-2 whitespace-nowrap rounded-full border border-[#448977] bg-[#17483e] px-3 py-1.5 text-xs font-bold text-[#c3e8d8] shadow-lg " + (origin[0] > 1120 || plotted.some(({ point: [x, y] }) => x > origin[0] && x - origin[0] < 365 && Math.abs(y - origin[1]) < 48) ? "-translate-x-1/2 translate-y-5" : "translate-x-5 -translate-y-1/2"),
										children: [
											tr("Dhaka"),
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-medium opacity-75",
												children: ["· ", tr("Head office")]
											})
										]
									}),
									groups.map(({ id, label, card, cardClass, places }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => {
											selectRegion(id);
											document.getElementById("job-circulars")?.scrollIntoView({ block: "start" });
										},
										onFocus: () => setActive(id),
										onBlur: () => setActive(null),
										style: at(card),
										onMouseEnter: () => setActive(id),
										onMouseLeave: () => setActive(null),
										className: `pointer-events-auto absolute w-40 cursor-pointer rounded-xl text-start border p-3 shadow-xl transition-colors ${cardClass} ${active === id ? "border-cyan bg-ink" : "border-white/15 bg-ink/95"}`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "block text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan",
												children: tr(label)
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "mt-0.5 block text-sm font-semibold text-white",
												children: tr("{count} destinations").replace("{count}", number(places.length))
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "mt-2 flex flex-wrap gap-1",
												children: [places.slice(0, 6).map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, {
													country: d.canonical,
													size: 18
												}, d.slug)), places.length > 6 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "text-[10px]",
													children: ["+", number(places.length - 6)]
												})]
											})
										]
									}, `card-${id}`))
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 px-1 text-xs text-white/80 sm:mt-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2.5 rounded-full bg-brand" }),
									" ",
									tr("Dhaka head office")
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2.5 rounded-full bg-cyan" }),
									" ",
									tr("Destination country")
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-0.5 w-6 rounded-full bg-linear-to-r from-brand to-cyan" }),
									" ",
									tr("Recruitment route")
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "ms-auto hidden md:inline",
								children: tr("Hover a destination to trace its route")
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					id: "job-circulars",
					ref: directory,
					tabIndex: -1,
					className: "mt-16 flex scroll-mt-6 flex-wrap items-end justify-between gap-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "max-w-xl",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow text-cyan",
								children: tr(!hasPostings ? "Destination guide" : "Opportunities by destination")
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "mt-4 text-balance font-display text-[clamp(1.9rem,3.4vw,2.75rem)] font-normal leading-[1.08] !text-white",
								children: tr(hasPostings ? "Explore jobs by destination." : "Countries we work in")
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "relative flex w-full items-center sm:hidden",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "sr-only",
									children: tr("Filter by region")
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Globe, {
									className: "pointer-events-none absolute start-4 size-5 text-cyan",
									"aria-hidden": true
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									className: "h-12 w-full appearance-none truncate rounded-xl border border-white/30 bg-ink px-12 text-base font-semibold text-white",
									value: chosen.id,
									onChange: (event) => selectRegion(event.currentTarget.value),
									"aria-controls": "destination-postings",
									children: filters.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: f.id,
										children: [
											tr(f.label),
											" (",
											number(f.items.length),
											")"
										]
									}, f.id))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
									className: "pointer-events-none absolute end-4 size-5",
									"aria-hidden": true
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "hidden flex-wrap gap-2 sm:flex",
							role: "group",
							"aria-label": tr("Filter by region"),
							children: filters.map((f) => {
								const count = f.items.length;
								const selected = chosen.id === f.id;
								return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									"aria-controls": "destination-postings",
									type: "button",
									"aria-pressed": selected,
									onClick: () => selectRegion(f.id),
									className: `inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors ${selected ? "border-white bg-white text-ink" : "border-white/15 text-white/75 hover:border-white/40 hover:text-white"}`,
									children: [
										tr(f.label),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: selected ? "text-ink/70" : "text-white/70",
											children: number(count)
										})
									]
								}, f.id);
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					id: "destination-postings",
					className: "mt-6 grid gap-5 sm:mt-9 sm:grid-cols-2 lg:grid-cols-3" + (expanded ? "" : " compact-postings"),
					children: visible.map((posting) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostingCard, {
						posting,
						onActive: setActive
					}, posting.slug))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-12 flex flex-wrap justify-center gap-4",
					children: [visible.length > 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						"aria-expanded": expanded,
						"aria-controls": "destination-postings",
						onClick: toggleDirectory,
						className: "inline-flex min-h-12 items-center gap-2 rounded-full border border-white/40 px-6 font-semibold text-white hover:border-white " + (visible.length <= 4 ? "sm:hidden" : visible.length <= 6 ? "lg:hidden" : ""),
						children: [
							tr(expanded ? "Show fewer" : "Show all destinations"),
							!expanded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-cyan",
								children: [
									"(",
									number(visible.length),
									")"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
								"aria-hidden": true,
								className: expanded ? "size-4 rotate-180" : "size-4"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: localePath("/jobs", locale),
						className: "group inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-7 font-semibold text-ink transition-transform hover:-translate-y-0.5",
						children: [tr("View all job circulars"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4 transition-transform group-hover:translate-x-1" })]
					})]
				})
			]
		})
	});
}
function PostingCard({ posting, onActive }) {
	const tr = useT();
	const locale = useLocale();
	const number = useNumber();
	const handlers = {
		onMouseEnter: () => onActive(posting.country),
		onMouseLeave: () => onActive(null),
		onFocus: () => onActive(posting.country),
		onBlur: () => onActive(null)
	};
	const className = "group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] transition-colors hover:border-cyan/50 hover:bg-white/[0.07]";
	const content = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative aspect-[16/8] overflow-hidden bg-white/5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: posting.img,
				alt: "",
				loading: "lazy",
				decoding: "async",
				width: 800,
				height: 500,
				className: "h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-linear-to-t from-ink via-ink/25 to-transparent" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "absolute start-4 top-4",
				children: posting.status && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "rounded-full bg-white",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(JobStatusBadge, { status: posting.status })
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-x-4 bottom-4 flex items-center gap-2.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, {
					country: posting.country,
					size: 28
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-semibold leading-tight text-white",
						children: tr(posting.country)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-white/65",
						children: tr(posting.region)
					})]
				})]
			})
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-1 flex-col p-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-semibold uppercase tracking-[0.14em] text-cyan",
				children: tr(posting.trade)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
				className: "mt-2 font-display text-xl leading-snug text-white",
				children: tr(posting.title)
			}),
			posting.positions !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-white/60",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-1.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, { className: "size-4 text-white/40" }),
						" ",
						posting.positions === 1 ? tr("1 position") : tr("{count} positions").replace("{count}", number(posting.positions))
					]
				}), posting.contract && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-1.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarClock, { className: "size-4 text-white/40" }),
						" ",
						tr(posting.contract)
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-white transition-colors group-hover:text-cyan",
				children: [tr(posting.jobSlug ? "View circular" : "Explore destination"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4 transition-transform group-hover:translate-x-1" })]
			})
		]
	})] });
	return posting.jobSlug ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href: localePath("/jobs/" + encodeURIComponent(posting.jobSlug), locale),
		className,
		...handlers,
		children: content
	}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href: localePath(`/countries/${posting.slug}`, locale),
		className,
		...handlers,
		children: content
	});
}
function CircularMock() {
	const tr = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative w-full max-w-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"aria-hidden": "true",
			className: "absolute inset-x-6 -bottom-4 top-6 rounded-[1.5rem] bg-white/10"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative rounded-[1.5rem] bg-white p-6 text-ink shadow-lift sm:p-7",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex items-center justify-between gap-4 border-b border-ink/10 pb-5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: mabdullah_logo_default,
							alt: "",
							width: 40,
							height: 40,
							className: "size-10"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold text-ink",
							children: "M Abdullah International"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: tr("Job circular")
						})] })]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
					className: "divide-y divide-ink/5",
					children: [
						{
							label: "Destination",
							value: "Saudi Arabia",
							flag: "Saudi Arabia"
						},
						{
							label: "Position",
							value: "Masons and carpenters"
						},
						{
							label: "Recruiting licence",
							value: "RL No. 2205",
							ok: true
						},
						{
							label: "Listed on our website",
							value: "Yes",
							ok: true
						},
						{
							label: "Costs stated in writing",
							value: "Yes",
							ok: true
						}
					].map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-4 py-3 text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-muted-foreground",
							children: tr(row.label)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
							className: "flex items-center gap-2 text-end font-semibold text-ink",
							children: [
								row.flag && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, {
									country: row.flag,
									size: 18
								}),
								tr(row.value),
								row.ok && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-4 shrink-0 text-primary" })
							]
						})]
					}, row.label))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 flex items-center gap-2 rounded-xl bg-primary/10 px-4 py-3 text-sm font-semibold text-primary",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-5" }),
						" ",
						tr("Three checks to complete")
					]
				})
			]
		})]
	});
}
function VerifyFirst() {
	const number = useNumber();
	const tr = useT();
	const locale = useLocale();
	const phone = phones[0];
	const checks = [
		{
			icon: FileSearch,
			title: "Is the circular on this website?",
			body: "If a job offered in our name is not listed on our circulars page, we are not recruiting for it.",
			link: {
				label: "Open the circulars",
				href: "/jobs"
			}
		},
		{
			icon: BadgeCheck,
			title: "Is it under RL No. 2205?",
			body: "Our recruitment licence is issued by the Government of Bangladesh. Ask to see it, and match the number.",
			link: {
				label: "See our licence",
				href: "/achievements"
			}
		},
		{
			icon: ReceiptText,
			title: "Did you receive a written receipt?",
			body: "Costs are stated in writing before you commit. Never pay anyone who will not give you a receipt.",
			link: {
				label: "Our ethical commitments",
				href: "/ethical-recruitment"
			}
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "py-24 sm:py-32",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-x",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-8 md:grid-cols-12 md:items-end",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "md:col-span-7",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow text-primary",
							children: tr("Protect yourself")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-5 text-balance text-[clamp(2.1rem,4vw,3.5rem)] font-normal leading-[1.06]",
							children: tr("Before you pay anyone, check three things.")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground",
							children: tr("Compare the offer with the published circular. If anything differs, call our office before paying.")
						})
					]
				}), phone && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: `tel:${phone.number.replace(/[^\d+]/g, "")}`,
					className: "group flex items-center gap-4 rounded-2xl border border-ink/10 bg-white p-4 pe-6 shadow-soft transition-colors hover:border-primary/40 md:col-span-5 md:justify-self-end",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid size-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-5" })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "block text-xs text-muted-foreground",
						children: tr("Unsure about an offer? Call to verify")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "mt-0.5 block font-display text-xl text-ink",
						children: phone.number
					})] })]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "offer-checks mt-12 grid gap-5 md:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative isolate flex min-h-[30rem] items-center justify-center overflow-hidden rounded-[1.75rem] bg-ink px-6 py-16 sm:px-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: route_map_land_default,
							loading: "lazy",
							alt: "",
							"aria-hidden": "true",
							className: "absolute inset-0 -z-10 h-full w-full object-cover opacity-60"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_45%,rgba(84,190,200,0.25),transparent_62%)]" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "absolute start-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock3, { className: "size-3.5 text-cyan" }),
								" ",
								tr("Example checklist")
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularMock, {})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "grid gap-4",
					children: checks.map(({ icon: Icon, title, body, link }, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex gap-5 rounded-[1.5rem] border border-ink/10 bg-white p-6 transition-colors hover:border-primary/30 sm:p-7",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-12 shrink-0 place-items-center rounded-2xl bg-primary/10 font-display text-lg text-primary",
							children: number(i + 1, 2)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start justify-between gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-display text-xl font-normal leading-snug",
										children: tr(title)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
										className: "mt-1 size-5 shrink-0 text-primary/70",
										strokeWidth: 1.6
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 leading-relaxed text-muted-foreground",
									children: tr(body)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: localePath(link.href, locale),
									className: "group mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary",
									children: [tr(link.label), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-3.5 transition-transform group-hover:translate-x-0.5" })]
								})
							]
						})]
					}, title))
				})]
			})]
		})
	});
}
var stepIcons = [
	Search,
	ClipboardList,
	PhoneCall,
	Upload,
	UserCheck,
	FileCheckCorner,
	Plane
];
/** A practical pointer per step, drawn from the step descriptions. */
var stepTips = [
	"Filter circulars by your trade and destination.",
	"Check qualifications, contract length and working hours.",
	"Use only the numbers listed on our contact page.",
	"Have your CV, passport details and certificates ready.",
	"Some trades are tested at Raabed Technical Training Center.",
	"Medical, contract and BMET clearance are handled here.",
	"You travel only when every document is in order."
];
var phases = [
	{
		label: "Find and check",
		from: 0,
		to: 2,
		tone: "ocean"
	},
	{
		label: "Apply and assess",
		from: 3,
		to: 4,
		tone: "amber"
	},
	{
		label: "Prepare and travel",
		from: 5,
		to: 6,
		tone: "jade"
	}
];
function phaseOf(index) {
	return phases.find((p) => index >= p.from && index <= p.to) ?? phases[0];
}
function revealStep(id) {
	if (!/^process-step-\d+$/.test(id)) return;
	const panel = document.getElementById(id)?.querySelector("details");
	if (panel) panel.open = true;
}
function Journey() {
	const number = useNumber();
	const tr = useT();
	const locale = useLocale();
	(0, import_react.useEffect)(() => {
		const reveal = () => revealStep(window.location.hash.slice(1));
		reveal();
		window.addEventListener("hashchange", reveal);
		return () => window.removeEventListener("hashchange", reveal);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "process",
		className: "bg-white py-20 sm:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-x grid items-start gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] lg:gap-x-16 xl:gap-x-24",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "journey-intro lg:sticky lg:top-10 lg:row-span-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow text-primary",
							children: tr("The route abroad")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-5 text-balance text-[clamp(2.1rem,4vw,3.5rem)] font-normal leading-[1.06]",
							children: tr("Seven clear steps, from circular to departure.")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground",
							children: tr("You travel only once every document is in order. This is exactly what happens in between.")
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "mt-7 grid gap-2 sm:grid-cols-3 lg:grid-cols-1",
						children: phases.map((phase) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							"data-phase": phase.tone,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								className: "phase-link group flex h-full items-center gap-3 rounded-xl border px-4 py-3 sm:flex-wrap sm:gap-y-1 lg:flex-nowrap",
								href: "#process-step-" + (phase.from + 1),
								onClick: () => revealStep("process-step-" + (phase.from + 1)),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex flex-1 flex-wrap items-center justify-between gap-x-3 gap-y-1",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-bold",
										children: tr(phase.label)
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-sm text-ink/75",
										children: [
											tr("Steps"),
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("bdi", {
												dir: "ltr",
												children: [
													number(phase.from + 1, 2),
													"–",
													number(phase.to + 1, 2)
												]
											})
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
									className: "size-4 shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-y-0.5",
									"aria-hidden": true
								})]
							})
						}, phase.label))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "journey-track relative",
					children: steps.map((step, i) => {
						const Icon = stepIcons[i] ?? Check;
						const phase = phaseOf(i);
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
							id: "process-step-" + (i + 1),
							"data-phase": phase.tone,
							className: "relative scroll-mt-8 pb-3 last:pb-0",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
								className: "ms-12 rounded-2xl border sm:ms-16",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
									open: i === 0,
									className: "group",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
										className: "flex cursor-pointer list-none items-center justify-between gap-3 rounded-2xl p-4 sm:px-6 sm:py-5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "phase-pin absolute start-0 top-5 grid size-9 place-items-center rounded-full text-white sm:size-11",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
													className: "size-5",
													strokeWidth: 1.75,
													"aria-hidden": true
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "phase-caption block text-xs font-bold uppercase tracking-[0.12em]",
												children: [
													tr("Step"),
													" ",
													number(i + 1, 2)
												]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "mt-1 block font-display text-xl leading-snug text-ink sm:text-2xl",
												children: tr(step.title)
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
												className: "size-5 shrink-0 motion-safe:transition-transform group-open:rotate-180",
												"aria-hidden": true
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "px-4 pb-5 sm:px-6 sm:pb-6",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "leading-relaxed text-ink/85",
											children: tr(step.body)
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "phase-tip mt-4 flex items-start gap-2 border-t pt-4 text-sm font-semibold",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
												className: "mt-0.5 size-4 shrink-0",
												"aria-hidden": true
											}), tr(stepTips[i] ?? "")]
										})]
									})]
								})
							})
						}, step.title);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-3 lg:col-start-2 lg:ms-16",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: localePath("/jobs", locale),
						className: "group inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 font-semibold text-ink-foreground transition-transform hover:-translate-y-0.5",
						children: [tr("Browse job circulars"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4 transition-transform group-hover:translate-x-1" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: localePath("/process", locale),
						className: "inline-flex min-h-12 items-center gap-2 rounded-full border border-ink/15 px-6 font-semibold text-ink transition-colors hover:border-ink",
						children: tr("Process and FAQs")
					})]
				})
			]
		})
	});
}
function Training() {
	const tr = useT();
	const locale = useLocale();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "training",
		className: "py-24 sm:py-32",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-x grid items-center gap-14 md:grid-cols-2 md:gap-12 lg:gap-20",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: training_workshop_default,
					alt: tr("Trainees learning welding and electrical work at Raabed Technical Training Center"),
					loading: "lazy",
					decoding: "async",
					width: 1600,
					height: 1104,
					className: "aspect-[4/3] w-full rounded-[1.75rem] object-cover shadow-lift"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute bottom-5 start-5 flex items-center gap-3 rounded-full bg-white py-2 pe-5 ps-2 shadow-soft",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid size-9 place-items-center rounded-full bg-ink text-cyan",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, {
							className: "size-5",
							strokeWidth: 1.6
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-sm font-semibold text-ink",
						children: tr("Trade-tested before selection")
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow text-primary",
					children: tr(centre.name)
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-5 text-balance text-[clamp(2.1rem,4vw,3.5rem)] font-normal leading-[1.06]",
					children: tr("Skilled before they fly.")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-lg leading-relaxed text-muted-foreground",
					children: tr("Practical trade and language training that prepares candidates for the standards employers expect on day one.")
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-9 grid gap-x-6 gap-y-4 sm:grid-cols-2",
					children: tradeAreas.slice(0, 6).map((area) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center gap-3 font-medium text-ink",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "grid size-6 shrink-0 place-items-center rounded-full bg-primary/10 text-primary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
								className: "size-3.5",
								strokeWidth: 2.5
							})
						}), tr(area.name)]
					}, area.name))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: localePath("/training", locale),
					className: "group mt-10 inline-flex items-center gap-2 font-semibold text-primary",
					children: [tr("Explore training programmes"), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4 transition-transform group-hover:translate-x-1" })]
				})
			] })]
		})
	});
}
function Closing() {
	const tr = useT();
	const locale = useLocale();
	const settings = useSiteSettings();
	const whatsapp = whatsappLink(settings);
	const phone = phones[0];
	const email = emails[0];
	const paths = [{
		icon: UserRound,
		eyebrow: "For candidates",
		title: "Start your application",
		action: "Submit your CV",
		href: "/apply"
	}, {
		icon: Building2,
		eyebrow: "For employers",
		title: "Build your workforce",
		action: "Request manpower",
		href: "/request-manpower"
	}];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "contact",
		className: "pb-24 sm:pb-32",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "container-x",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative isolate overflow-hidden rounded-[2rem] bg-ink px-6 py-14 text-ink-foreground sm:px-12 sm:py-20 lg:px-16",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: departure_hall_default,
						alt: "",
						"aria-hidden": "true",
						loading: "lazy",
						decoding: "async",
						width: 1536,
						height: 864,
						className: "absolute inset-0 -z-20 h-full w-full object-cover object-[70%_center]"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 -z-10 bg-linear-to-r from-ink via-ink/85 to-ink/35 rtl:bg-linear-to-l" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-2xl",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow text-cyan",
							children: tr("Take the first step")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-5 text-balance text-[clamp(2.25rem,4.6vw,4rem)] font-normal leading-[1.04] !text-white",
							children: tr("Your next chapter starts with a verified first step.")
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-12 grid gap-4 md:grid-cols-2",
						children: paths.map(({ icon: Icon, eyebrow, title, action, href }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: localePath(href, locale),
							className: "group flex items-center gap-5 rounded-2xl border border-white/15 bg-ink/60 p-6 transition-colors hover:border-cyan/50 hover:bg-ink/80 sm:p-7",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "grid size-12 shrink-0 place-items-center rounded-full bg-white text-ink",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
										className: "size-5",
										strokeWidth: 1.75
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "min-w-0 flex-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "block text-xs font-semibold uppercase tracking-[0.14em] text-cyan",
											children: tr(eyebrow)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mt-1 block font-display text-2xl text-white",
											children: tr(title)
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mt-1 block text-sm text-white/60",
											children: tr(action)
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-6 shrink-0 text-white/50 transition-colors group-hover:text-cyan" })
							]
						}, href))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-white/75 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-10",
						children: [
							phone && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: `tel:${phone.number.replace(/[^\d+]/g, "")}`,
								className: "inline-flex items-center gap-2 hover:text-white",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-4 text-cyan" }),
									" ",
									phone.number
								]
							}),
							email && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: `mailto:${email.address}`,
								className: "inline-flex items-center gap-2 hover:text-white",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "size-4 text-cyan" }),
									" ",
									email.address
								]
							}),
							whatsapp && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "underline underline-offset-4 hover:text-white",
								rel: "noopener noreferrer",
								target: "_blank",
								href: whatsapp,
								children: tr("WhatsApp us")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: localePath("/contact", locale),
								className: "underline underline-offset-4 hover:text-white",
								children: tr("Speak with our Dhaka office. We reply to every genuine enquiry.")
							})
						]
					})
				]
			})
		})
	});
}
//#endregion
export { Route as n, Index as t };
