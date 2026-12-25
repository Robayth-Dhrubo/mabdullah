import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { C as useRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { h as Plus, s as Trash2, y as Pencil } from "../_libs/lucide-react.mjs";
import { n as slugify } from "./utils-BYq9y-mj.mjs";
import { a as destinationRegions, i as countryHub, o as mapCountryNames, t as Flag } from "./flag-DSV2rX0V.mjs";
import { i as Panel, r as EmptyState, t as AdminPage } from "./shell-BIHQY1L1.mjs";
import { E as adminSaveDestination, M as adminSaveTradeGroup, o as adminDeleteDestination } from "./admin-Kg4HPn2H.mjs";
import { t as Route } from "./admin.destinations-FoWpJ-S5.mjs";
import { n as toPayload, t as Editor } from "./to-payload-B6lZteNq.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.destinations-C1lj6psk.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var destinationFields = [
	{
		kind: "text",
		name: "name",
		label: "Country name",
		required: true,
		suggestions: mapCountryNames,
		hint: "Choose a country from the list to draw its route from Dhaka automatically. For a custom name, use the two-letter country code as the key."
	},
	{
		kind: "text",
		name: "slug",
		label: "Key",
		required: true,
		hint: "Lowercase and hyphens, matching what the forms submit. Changing it orphans existing applications."
	},
	{
		kind: "select",
		name: "region",
		label: "Region",
		required: true,
		options: destinationRegions.map((label) => ({
			value: label,
			label
		}))
	},
	{
		kind: "lines",
		name: "trades",
		label: "Trades recruited for",
		hint: "One per line. Shown on the destination card."
	},
	{
		kind: "checkbox",
		name: "active",
		label: "We currently recruit for this destination"
	},
	{
		kind: "checkbox",
		name: "isTarget",
		label: "Planning only",
		hint: "Keeps it out of the active list. Never present an ambition as an opening."
	}
];
var tradeFields = [
	{
		kind: "text",
		name: "name",
		label: "Trade group",
		required: true
	},
	{
		kind: "text",
		name: "slug",
		label: "Key",
		required: true
	},
	{
		kind: "lines",
		name: "roles",
		label: "Roles",
		hint: "One per line."
	}
];
function DestinationsAdminPage() {
	const { destinations, trades } = Route.useLoaderData();
	const router = useRouter();
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [editingTrade, setEditingTrade] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	const [fieldErrors, setFieldErrors] = (0, import_react.useState)({});
	const [busy, setBusy] = (0, import_react.useState)(false);
	const done = (result) => {
		if (result.ok) {
			setEditing(null);
			setEditingTrade(null);
			router.invalidate();
		} else {
			setError(result.message ?? "That could not be saved.");
			setFieldErrors(result.fieldErrors ?? {});
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AdminPage, {
		title: "Destinations and trades",
		intro: "The countries and trade groups the job circulars and application forms choose from.",
		action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => setEditing("new"),
			className: "inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 font-semibold text-primary-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), " New destination"]
		}),
		children: [
			destinations.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				title: "No destinations",
				body: "Run docs/backend/seed.sql to load the countries from the company profile, or add them here one at a time."
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "divide-y",
				children: destinations.map((destination) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex flex-wrap items-center justify-between gap-4 px-6 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, {
							country: destination.name,
							size: 26,
							className: "!ring-border"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-base font-semibold text-ink",
								children: destination.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted-foreground",
								children: [
									destination.region,
									" · ",
									destination.trades.length,
									" trades"
								]
							}),
							destination.active && !destination.isTarget && !countryHub(destination.name, destination.slug) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-amber-800",
								children: "No map location found. Check the country name."
							})
						] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3",
						children: [
							destination.isTarget ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-full bg-gold/20 px-3 py-1 text-xs font-semibold text-ink",
								children: "Planning only"
							}) : destination.active ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-full bg-brand/15 px-3 py-1 text-xs font-semibold text-ink",
								children: "Active"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-muted-foreground",
								children: "Paused"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => setEditing(destination),
								"aria-label": `Edit ${destination.name}`,
								className: "rounded-full p-2 text-muted-foreground hover:bg-secondary",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-4 w-4" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									if (!confirm(`Remove ${destination.name}? Circulars already pointing at it keep working, but no new one can choose it.`)) return;
									adminDeleteDestination({ data: { id: destination.id } }).then(() => router.invalidate());
								},
								"aria-label": `Delete ${destination.name}`,
								className: "rounded-full p-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "h-4 w-4" })
							})
						]
					})]
				}, destination.id))
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-12 flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-xl font-semibold text-ink",
					children: "Trade groups"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => setEditingTrade("new"),
					className: "inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-semibold text-ink",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "h-4 w-4" }), " New trade group"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
				children: trades.map((trade) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-2xl border bg-card p-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-base font-semibold text-ink",
							children: trade.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setEditingTrade(trade),
							"aria-label": `Edit ${trade.name}`,
							className: "rounded-full p-1.5 text-muted-foreground hover:bg-secondary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "h-3.5 w-3.5" })
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm text-muted-foreground",
						children: [trade.roles.slice(0, 4).join(", "), trade.roles.length > 4 ? "…" : ""]
					})]
				}, trade.id))
			}),
			editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Editor, {
				title: editing === "new" ? "New destination" : "Edit destination",
				fields: editing !== "new" ? destinationFields : destinationFields.map((field) => field.name === "slug" ? {
					...field,
					required: false,
					hint: "Leave blank to create a key from the country name, or enter a unique lowercase key."
				} : field),
				initial: editing === "new" ? {
					region: "Gulf",
					active: true,
					isTarget: false
				} : {
					name: editing.name,
					slug: editing.slug,
					region: editing.region,
					trades: editing.trades,
					active: editing.active,
					isTarget: editing.isTarget
				},
				error,
				fieldErrors,
				busy,
				onSubmit: (values) => {
					const name = String(values["name"] ?? "").trim();
					const slug = String(values["slug"] ?? "").trim() || (editing === "new" ? slugify(name) : "");
					if (values["active"] && !values["isTarget"] && !countryHub(name, slug)) {
						setFieldErrors({ name: "Choose a recognized country or supply its ISO code as the key to show an active route." });
						setError(null);
						return;
					}
					setBusy(true);
					setError(null);
					adminSaveDestination({ data: {
						...editing !== "new" ? { id: editing.id } : {},
						values: {
							...toPayload(values, ["trades"]),
							slug,
							active: values["active"] === true,
							isTarget: values["isTarget"] === true
						}
					} }).then(done).finally(() => setBusy(false));
				},
				onClose: () => setEditing(null)
			}) : null,
			editingTrade ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Editor, {
				title: editingTrade === "new" ? "New trade group" : "Edit trade group",
				fields: tradeFields,
				initial: editingTrade === "new" ? {} : {
					name: editingTrade.name,
					slug: editingTrade.slug,
					roles: editingTrade.roles
				},
				error,
				fieldErrors,
				busy,
				onSubmit: (values) => {
					setBusy(true);
					setError(null);
					adminSaveTradeGroup({ data: {
						...editingTrade !== "new" ? { id: editingTrade.id } : {},
						values: toPayload(values, ["roles"])
					} }).then(done).finally(() => setBusy(false));
				},
				onClose: () => setEditingTrade(null)
			}) : null
		]
	});
}
//#endregion
export { DestinationsAdminPage as component };
