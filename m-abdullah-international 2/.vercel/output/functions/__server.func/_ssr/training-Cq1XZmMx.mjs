import { s as localePath } from "./language-GJ7Ijbtb.mjs";
import { A as tradeAreas, r as centre } from "./site-nav-K9KHstmZ.mjs";
import { a as useLocalized, i as useLocale, o as useT, r as useLocalPath } from "./i18n-C_OfvFpK.mjs";
import { y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { l as trainingLoader } from "./page-loaders-C89xkStj.mjs";
import { t as training_workshop_default } from "./training-workshop-BNly3F_s.mjs";
import { t as PageShell } from "./page-shell-DXI6ZihS.mjs";
import { n as Section, r as SectionHead } from "./section-Dm9aeojv.mjs";
import { t as usePageData } from "./page-data-BVfwJpHo.mjs";
import { t as EmptySection } from "./empty-section-C1R2ugDL.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/training-Cq1XZmMx.js
var import_jsx_runtime = require_jsx_runtime();
var Route = createFileRoute("/training")({
	loader: trainingLoader,
	head: () => ({ meta: [{ title: "Raabed Technical Training Center — M Abdullah International" }, {
		name: "description",
		content: "Our own training centre: welding, electrical, plumbing, HVAC, masonry, carpentry, scaffolding, automotive and workplace language training."
	}] }),
	component: TrainingPage
});
function TrainingPage() {
	const localPath = useLocalPath();
	const tr = useT();
	const locale = useLocale();
	const centre$1 = useLocalized(centre);
	const tradeAreas$1 = useLocalized(tradeAreas);
	const courses = usePageData();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageShell, {
		breadcrumb: "Home / Training",
		eyebrow: "Raabed Technical Training Center",
		title: "Trained here. Tested here. Then sent.",
		intro: "Our own centre, not a partner's. Candidates are taught the trade and assessed on it before an employer ever sees their name.",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid items-start gap-12 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
						eyebrow: "The centre",
						title: centre$1.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 text-lg leading-relaxed text-muted-foreground",
						children: centre$1.intro
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-8 space-y-4",
						children: centre$1.why.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-start gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-2 h-2 w-2 shrink-0 rounded-full bg-brand" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-base leading-relaxed text-ink",
								children: line
							})]
						}, line))
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: training_workshop_default,
					alt: tr("Trainees at work in the training centre workshop"),
					loading: "lazy",
					width: 1600,
					height: 1104,
					className: "aspect-[4/3] w-full rounded-2xl object-cover"
				})]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
				tone: "surface",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
					eyebrow: "What we teach",
					title: `${tradeAreas$1.length} trade and language programmes.`,
					intro: "These are the areas the centre covers. Course dates and enrolment are published below once each intake is confirmed."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
					children: tradeAreas$1.map((area) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "rounded-2xl border bg-card p-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-lg font-semibold text-ink",
							children: tr(area.name)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm leading-relaxed text-muted-foreground",
							children: area.body
						})]
					}, area.name))
				})]
			}),
			courses.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
				eyebrow: "Courses",
				title: courses.length === 1 ? "1 course taking students." : tr("{count} courses taking students.").replace("{count}", new Intl.NumberFormat(locale).format(courses.length)),
				intro: "Each one below is confirmed by the centre. Register at either office."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10 grid gap-5 md:grid-cols-2",
				children: courses.map((course) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-2xl border bg-card p-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-xl font-semibold text-ink",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								className: "hover:underline",
								href: localePath("/training/" + encodeURIComponent(course.slug), locale),
								children: tr(course.title)
							})
						}),
						course.description ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-relaxed text-muted-foreground",
							children: tr(course.description)
						}) : null,
						course.skills.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-4 space-y-2",
							children: course.skills.map((skill) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-start gap-2.5 text-sm text-muted-foreground",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" }), tr(skill)]
							}, skill))
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
							className: "mt-5 space-y-2 border-t pt-5 text-sm",
							children: [
								["Duration", course.duration],
								["Schedule", course.schedule],
								["Next intake", course.nextIntake],
								["Location", course.location],
								["Who can enrol", course.eligibility],
								["Fees", course.fees],
								["Certificate", course.certificate]
							].filter(([, value]) => Boolean(value)).map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-muted-foreground",
									children: tr(label ?? "")
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "text-right font-medium text-ink",
									children: label === "Next intake" || label === "Fees" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("bdi", {
										translate: "no",
										children: value
									}) : tr(value ?? "")
								})]
							}, label))
						}),
						course.registration ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 text-sm leading-relaxed text-ink",
							children: tr(course.registration)
						}) : null
					]
				}, course.id))
			})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptySection, {
				title: "No open training intakes",
				body: "Ask the training centre about the next intake, eligibility and fees.",
				href: localPath("/contact"),
				label: "Contact the office"
			}) }),
			" "
		]
	});
}
//#endregion
export { TrainingPage as n, Route as t };
