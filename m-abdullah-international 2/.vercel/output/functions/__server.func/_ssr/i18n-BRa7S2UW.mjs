import { i as isLocale } from "./language-GJ7Ijbtb.mjs";
import { h as keepsFacts } from "./site-nav-K9KHstmZ.mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { c as objectType, i as custom, l as stringType, t as arrayType } from "../_libs/zod.mjs";
import { a as listEntries, c as reviewSources, i as dictionaryFor, l as saveReviewed, r as createServerRpc, t as baseCopy } from "./translate-Nul50GFX.mjs";
import { a as requireStaff } from "./auth-BpGJVMwc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/i18n-BRa7S2UW.js
/**
* Translation server functions.
*
* The dictionary is public (it is the words on the page). Filling it and
* correcting it belong to the translation reviewer.
*/
var language = custom(isLocale);
var getDictionary_createServerFn_handler = createServerRpc({
	id: "179345a979794de09953115f36425b8e23f8cf6021976a5f405aeeb759c793f9",
	name: "getDictionary",
	filename: "src/api/i18n.ts"
}, (opts) => getDictionary.__executeServer(opts));
var getDictionary = createServerFn({ method: "GET" }).validator((input) => objectType({ locale: language }).parse(input)).handler(getDictionary_createServerFn_handler, async ({ data }) => dictionaryFor(data.locale));
var getTranslationStatus_createServerFn_handler = createServerRpc({
	id: "0303129b03d07ca1a830b13a47c015b1d660ea8a03f74bc564cdd8e63677e5c8",
	name: "getTranslationStatus",
	filename: "src/api/i18n.ts"
}, (opts) => getTranslationStatus.__executeServer(opts));
var getTranslationStatus = createServerFn({ method: "GET" }).validator((input) => objectType({ locale: language }).parse(input)).handler(getTranslationStatus_createServerFn_handler, async ({ data }) => {
	await requireStaff("translations");
	const [sources, saved] = await Promise.all([reviewSources(data.locale), listEntries(data.locale)]);
	const known = new Map(saved.map((entry) => [entry.source, entry]));
	const defaults = baseCopy(data.locale);
	const entries = sources.map((source) => known.get(source) ?? {
		source,
		translated: defaults[source] ?? "",
		reviewed: false
	});
	return {
		entries,
		total: entries.length,
		translated: entries.filter((entry) => entry.translated).length,
		reviewed: entries.filter((entry) => entry.reviewed).length
	};
});
var publishTranslations_createServerFn_handler = createServerRpc({
	id: "739e30545433dc2242139ebe8334b86620eeef755a91d599a964d02d0c3bd6d8",
	name: "publishTranslations",
	filename: "src/api/i18n.ts"
}, (opts) => publishTranslations.__executeServer(opts));
var publishTranslations = createServerFn({ method: "POST" }).validator((input) => objectType({
	locale: language,
	entries: arrayType(objectType({
		source: stringType().min(1).max(8e3),
		corrected: stringType().trim().min(1).max(12e3)
	})).min(1).max(20)
}).parse(input)).handler(publishTranslations_createServerFn_handler, async ({ data }) => {
	try {
		await requireStaff("translations");
		const published = new Set(await reviewSources(data.locale));
		for (const entry of data.entries) {
			if (!published.has(entry.source)) return {
				ok: false,
				message: "The source has changed. Refresh before publishing."
			};
			if (!keepsFacts(entry.source, entry.corrected)) return {
				ok: false,
				message: "Keep all amounts, identifiers, contact details and placeholders exactly as in the source."
			};
		}
		await saveReviewed(data.locale, data.entries);
		return {
			ok: true,
			message: "Reviewed translations published."
		};
	} catch {
		return {
			ok: false,
			message: "Could not publish. Check your reviewer access and try again."
		};
	}
});
//#endregion
export { getDictionary_createServerFn_handler, getTranslationStatus_createServerFn_handler, publishTranslations_createServerFn_handler };
