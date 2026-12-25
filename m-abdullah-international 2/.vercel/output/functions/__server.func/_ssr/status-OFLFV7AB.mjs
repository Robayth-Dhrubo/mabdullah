import { i as __toESM } from "../_runtime.mjs";
import { S as phones } from "./site-nav-K9KHstmZ.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { o as useT, r as useLocalPath } from "./i18n-C_OfvFpK.mjs";
import { y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { d as Search } from "../_libs/lucide-react.mjs";
import { u as lookupStatus } from "./public-BDzOXN3F.mjs";
import { t as useFormReady } from "./use-form-ready-DHUFYCrU.mjs";
import { t as PageShell } from "./page-shell-DXI6ZihS.mjs";
import { n as Section, r as SectionHead, t as NoteBand } from "./section-Dm9aeojv.mjs";
import { t as Input } from "./input-BY5p6LtC.mjs";
import { t as Label } from "./label-De9MH1fh.mjs";
import { a as stageLabel, i as stageExplanation } from "./domain-94hlOmFx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/status-OFLFV7AB.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Route = createFileRoute("/status")({
	head: () => ({ meta: [{ title: "Check Application Status — M Abdullah International" }, {
		name: "description",
		content: "Look up where your application stands using the reference number issued when you submitted your CV."
	}] }),
	component: StatusPage
});
var stages = Object.entries(stageLabel).map(([stage, name]) => ({
	name,
	body: stageExplanation[stage]
}));
function StatusPage() {
	useLocalPath();
	const tr = useT();
	const [reference, setReference] = (0, import_react.useState)("");
	const [answer, setAnswer] = (0, import_react.useState)(null);
	const ready = useFormReady();
	const [busy, setBusy] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageShell, {
		breadcrumb: "Home / Application status",
		eyebrow: "Application status",
		title: "Where your application stands.",
		intro: "Enter the reference number we gave you when you submitted your CV. If you have lost it, call the office with the phone number you applied with.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-10 lg:grid-cols-[1fr_1.1fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("fieldset", {
					disabled: !ready,
					className: "min-w-0",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						method: "post",
						className: "rounded-2xl border bg-card p-8",
						onSubmit: (event) => {
							event.preventDefault();
							setBusy(true);
							lookupStatus({ data: { reference } }).then(setAnswer).catch(() => setAnswer({
								found: false,
								message: "Could not check the reference. Please try again."
							})).finally(() => setBusy(false));
						},
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "reference",
								children: tr("Reference number")
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "reference",
								disabled: busy,
								name: "reference",
								required: true,
								value: reference,
								onChange: (event) => {
									setReference(event.target.value);
									setAnswer(null);
								},
								dir: "ltr",
								placeholder: "MAI-2026-ACDEF349HJKT",
								className: "mt-2",
								autoComplete: "off"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								disabled: busy,
								className: "mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary font-semibold text-primary-foreground disabled:opacity-60",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "h-4 w-4" }), tr(busy ? "Checking…" : "Check status")]
							})
						]
					})
				}),
				answer?.found ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					role: "status",
					className: "mt-6 rounded-2xl border border-brand/40 bg-brand/10 p-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							dir: "ltr",
							className: "break-all text-xs uppercase tracking-wide text-muted-foreground",
							children: answer.reference
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 font-display text-2xl font-semibold text-ink",
							children: tr(stageLabel[answer.stage])
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-relaxed text-ink",
							children: tr(stageExplanation[answer.stage])
						}),
						answer.jobTitle ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-4 text-sm text-muted-foreground",
							children: [
								tr("Applied for:"),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("bdi", {
									translate: "no",
									children: answer.jobTitle
								})
							]
						}) : null
					]
				}) : answer ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					role: "alert",
					className: "mt-6 rounded-2xl border bg-card p-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-lg font-semibold text-ink",
							children: tr("Not found")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-sm leading-relaxed text-muted-foreground",
							children: tr(answer.message)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-5 space-y-1.5",
							children: phones.filter((phone) => phone.place !== "Saudi Arabia").map((phone) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: `tel:${phone.number.replace(/[^+\d]/g, "")}`,
								className: "font-semibold text-primary hover:underline",
								children: phone.number
							}) }, phone.number))
						})
					]
				}) : null,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(NoteBand, { children: tr("Nobody will ever ask you for a payment to release your status. Checking where your application stands is free, here and on the phone.") })
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHead, {
				eyebrow: "The stages",
				title: "What each status means."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-8 space-y-3",
				children: stages.map((stage, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex gap-5 rounded-2xl border bg-card px-6 py-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-primary",
						children: index + 1
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-base font-semibold text-ink",
						children: tr(stage.name)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm leading-relaxed text-muted-foreground",
						children: tr(stage.body)
					})] })]
				}, stage.name))
			})] })]
		}) })
	});
}
//#endregion
export { StatusPage as n, Route as t };
