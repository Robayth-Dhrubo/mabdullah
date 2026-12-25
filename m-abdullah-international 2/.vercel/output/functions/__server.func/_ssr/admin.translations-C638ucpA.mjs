import { i as __toESM } from "../_runtime.mjs";
import { o as localeNames, r as direction, t as allLocales } from "./language-GJ7Ijbtb.mjs";
import { D as startSession, E as sourceLanguage, h as keepsFacts, j as translatePhrase, n as canTranslate } from "./site-nav-K9KHstmZ.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { C as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { r as publishTranslations } from "./i18n-yliNoH-j.mjs";
import { t as Input } from "./input-BY5p6LtC.mjs";
import { i as Panel, r as EmptyState, t as AdminPage } from "./shell-BIHQY1L1.mjs";
import { t as Route } from "./admin.translations-ChVYuwxq.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.translations-C638ucpA.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function TranslationsAdminPage() {
	const status = Route.useLoaderData();
	const locale = Route.useSearch().locale ?? "bn";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Review, {
		status,
		locale
	}, locale);
}
var size = 20;
function Review({ status, locale }) {
	const router = useRouter();
	const [message, setMessage] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [filter, setFilter] = (0, import_react.useState)("");
	const [missing, setMissing] = (0, import_react.useState)(false);
	const [page, setPage] = (0, import_react.useState)(0);
	const [drafts, setDrafts] = (0, import_react.useState)({});
	const shown = (0, import_react.useMemo)(() => {
		const query = filter.trim().toLowerCase();
		return status.entries.filter((e) => (!missing || !e.translated) && (!query || e.source.toLowerCase().includes(query) || e.translated.toLowerCase().includes(query)));
	}, [
		filter,
		status,
		missing
	]);
	const current = Math.max(0, Math.min(page, Math.ceil(shown.length / size) - 1));
	const rows = shown.slice(current * size, current * size + size);
	const changes = rows.filter((e) => Object.hasOwn(drafts, e.source) && drafts[e.source] !== e.translated).map((e) => ({
		source: e.source,
		corrected: drafts[e.source].trim()
	}));
	const valid = changes.length > 0 && changes.every((e) => e.corrected && keepsFacts(e.source, e.corrected));
	const pending = rows.filter((e) => !e.translated && !Object.hasOwn(drafts, e.source) && canTranslate(e.source, locale));
	const from = sourceLanguage(pending[0]?.source ?? "");
	async function generate() {
		setBusy(true);
		setMessage("Preparing drafts on this device. The browser may need a language pack.");
		try {
			const session = await startSession(from, locale);
			let completed = 0;
			try {
				for (const { source } of pending) {
					if (sourceLanguage(source) !== from) continue;
					try {
						const draft = await translatePhrase(source, session);
						setDrafts((previous) => ({
							...previous,
							[source]: draft
						}));
						completed++;
					} catch {}
				}
			} finally {
				session.destroy();
			}
			setMessage(completed + " draft(s) ready. Review the wording and protected values before publishing.");
		} catch {
			setMessage("This browser could not translate that language pair. Use a supported browser or enter a correction below.");
		} finally {
			setBusy(false);
		}
	}
	async function publish() {
		if (!valid || busy) return;
		setBusy(true);
		try {
			const result = await publishTranslations({ data: {
				locale,
				entries: changes
			} });
			setMessage(result.message);
			if (result.ok) {
				setDrafts((previous) => {
					const next = { ...previous };
					for (const change of changes) delete next[change.source];
					return next;
				});
				await router.invalidate();
			}
		} catch {
			setMessage("Publication could not be confirmed. Refresh before retrying.");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AdminPage, {
		title: "Translations",
		intro: "Review public website text. A saved translation is available on every device and takes priority over automatic translation.",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "mb-6 block font-semibold",
				children: ["Translation language", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
					className: "ms-3 rounded-lg border p-2",
					value: locale,
					disabled: busy,
					onChange: (e) => {
						if (Object.keys(drafts).length && !window.confirm("Discard unpublished drafts and switch languages?")) return;
						location.assign("/admin/translations?locale=" + e.target.value);
					},
					children: allLocales.map((lang) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: lang,
						children: localeNames[lang]
					}, lang))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mb-5 text-sm",
				children: [
					status.total,
					" phrases · ",
					status.translated,
					" available ·",
					" ",
					status.reviewed,
					" reviewed · ",
					status.total - status.translated,
					" missing"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mb-6 rounded-xl bg-secondary p-4 text-sm",
				children: "Paid translation is off. Create drafts using this browser for up to 20 phrases at a time. Check names, deadlines, pay, job terms and consent wording. Only the changes on the current page will be published."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
				disabled: busy,
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: filter,
						onChange: (event) => {
							setFilter(event.target.value);
							setPage(0);
						},
						placeholder: "Search the phrases",
						"aria-label": "Search translations"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: missing,
							onChange: (e) => {
								setMissing(e.target.checked);
								setPage(0);
							}
						}), "Missing translations only"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "sticky top-0 z-10 flex flex-wrap items-center gap-3 border-y bg-background py-3 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: current === 0,
								className: "p-2 disabled:opacity-40",
								onClick: () => setPage(current - 1),
								children: "Previous"
							}),
							current + 1,
							" / ",
							Math.max(1, Math.ceil(shown.length / size)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: (current + 1) * size >= shown.length,
								className: "p-2 disabled:opacity-40",
								onClick: () => setPage(current + 1),
								children: "Next"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: !pending.length,
								className: "rounded-full border p-3 font-semibold disabled:opacity-40",
								onClick: () => void generate(),
								children: "Draft missing text"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								disabled: !valid,
								className: "rounded-full bg-primary p-3 font-semibold text-primary-foreground disabled:opacity-40",
								onClick: () => void publish(),
								children: [
									"Approve and publish (",
									changes.length,
									")"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								role: "status",
								className: "w-full",
								children: message
							})
						]
					}),
					!shown.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
						title: "No matching phrases",
						body: "Change the language or filter to see other phrases."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "divide-y",
						children: rows.map((entry) => {
							const edited = Object.hasOwn(drafts, entry.source);
							const value = edited ? drafts[entry.source] : entry.translated;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "grid gap-3 p-5 lg:grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs font-medium uppercase text-muted-foreground",
									children: ["Source · ", localeNames[sourceLanguage(entry.source)]]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 whitespace-pre-line text-sm",
									dir: "auto",
									children: entry.source
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "text-sm",
									children: [
										localeNames[locale],
										" ·",
										" ",
										edited ? "Draft" : entry.reviewed ? "Reviewed" : entry.translated ? "Available" : "Missing",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
											dir: direction(locale),
											lang: locale,
											rows: entry.source.length > 80 ? 5 : 3,
											maxLength: 12e3,
											className: "mt-2 block w-full rounded-lg border p-2",
											value,
											onChange: (event) => {
												const next = event.target.value;
												setDrafts((prev) => ({
													...prev,
													[entry.source]: next
												}));
											}
										}),
										edited && (!value.trim() || !keepsFacts(entry.source, value)) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-destructive",
											children: "Keep the original numbers, codes, contact details and placeholders."
										}),
										edited && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											className: "ms-2 underline",
											type: "button",
											onClick: () => setDrafts((prev) => {
												const next = { ...prev };
												delete next[entry.source];
												return next;
											}),
											children: "Undo"
										})
									]
								})]
							}, entry.source);
						})
					}) })
				]
			})
		]
	});
}
//#endregion
export { TranslationsAdminPage as component };
