import { i as isLocale } from "./language-GJ7Ijbtb.mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createSsrRpc } from "./createSsrRpc-FthdrIgz.mjs";
import { c as objectType, i as custom, l as stringType, t as arrayType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/i18n-yliNoH-j.js
/**
* Translation server functions.
*
* The dictionary is public (it is the words on the page). Filling it and
* correcting it belong to the translation reviewer.
*/
var language = custom(isLocale);
var getDictionary = createServerFn({ method: "GET" }).validator((input) => objectType({ locale: language }).parse(input)).handler(createSsrRpc("179345a979794de09953115f36425b8e23f8cf6021976a5f405aeeb759c793f9"));
var getTranslationStatus = createServerFn({ method: "GET" }).validator((input) => objectType({ locale: language }).parse(input)).handler(createSsrRpc("0303129b03d07ca1a830b13a47c015b1d660ea8a03f74bc564cdd8e63677e5c8"));
var publishTranslations = createServerFn({ method: "POST" }).validator((input) => objectType({
	locale: language,
	entries: arrayType(objectType({
		source: stringType().min(1).max(8e3),
		corrected: stringType().trim().min(1).max(12e3)
	})).min(1).max(20)
}).parse(input)).handler(createSsrRpc("739e30545433dc2242139ebe8334b86620eeef755a91d599a964d02d0c3bd6d8"));
//#endregion
export { getTranslationStatus as n, publishTranslations as r, getDictionary as t };
