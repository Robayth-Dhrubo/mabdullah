import { i as __toESM } from "../_runtime.mjs";
import { s as localePath } from "./language-GJ7Ijbtb.mjs";
import { D as startSession, E as sourceLanguage, h as keepsFacts, j as translatePhrase, n as canTranslate, t as availability } from "./site-nav-K9KHstmZ.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/i18n-C_OfvFpK.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var idle = { status: "idle" };
function useDeviceTranslation(locale, enabled) {
	const [copy, setCopy] = (0, import_react.useState)({});
	const [status, setStatus] = (0, import_react.useState)("idle");
	const queue = (0, import_react.useMemo)(() => {
		const seen = /* @__PURE__ */ new Set();
		const cacheKey = "mai.public.v1." + locale;
		let cache = /* @__PURE__ */ new Map();
		function restore() {
			try {
				cache = new Map(JSON.parse(sessionStorage.getItem(cacheKey) ?? "[]"));
			} catch {
				cache = /* @__PURE__ */ new Map();
			}
		}
		function remember(additions) {
			for (const [source, result] of Object.entries(additions)) cache.set(source, result);
			while (cache.size > 1e3) cache.delete(cache.keys().next().value);
			try {
				sessionStorage.setItem(cacheKey, JSON.stringify([...cache]));
			} catch {}
		}
		const waiting = /* @__PURE__ */ new Map();
		const sessions = /* @__PURE__ */ new Map();
		const running = /* @__PURE__ */ new Set();
		const needsPack = /* @__PURE__ */ new Set();
		const retry = /* @__PURE__ */ new Set();
		let active = false, failed = false;
		function update() {
			if (active) setStatus(needsPack.size ? "pack" : retry.size ? "retry" : running.size ? "working" : failed ? "fallback" : "translated");
		}
		async function drain(from, gesture = false) {
			const items = waiting.get(from);
			if (!items?.length || !active || running.has(from) || !gesture && (needsPack.has(from) || retry.has(from))) return;
			running.add(from);
			needsPack.delete(from);
			retry.delete(from);
			update();
			try {
				const cached = {};
				const uncached = [];
				for (const source of items) {
					const match = cache.get(source);
					if (typeof match === "string" && match && keepsFacts(source, match)) cached[source] = match;
					else uncached.push(source);
				}
				if (Object.keys(cached).length) {
					items.splice(0, items.length, ...uncached);
					setCopy((previous) => ({
						...previous,
						...cached
					}));
					if (!items.length) return;
				}
				let session = sessions.get(from);
				if (!session) {
					if (!gesture) {
						const state = await availability(from, locale);
						if (!active) return;
						if (state === "unavailable") throw new Error("Unsupported language pair");
						if (state !== "available") {
							needsPack.add(from);
							return;
						}
					}
					try {
						session = await startSession(from, locale);
					} catch {
						if (active) retry.add(from);
						return;
					}
					if (!active) {
						session.destroy();
						return;
					}
					sessions.set(from, session);
				}
				let batch = {};
				while (active && items.length) {
					const source = items.shift();
					try {
						batch[source] = await translatePhrase(source, session);
					} catch {
						failed = true;
					}
					if (active && (Object.keys(batch).length >= 12 || !items.length)) {
						const additions = batch;
						remember(additions);
						setCopy((previous) => ({
							...previous,
							...additions
						}));
						batch = {};
					}
				}
			} catch {
				failed = true;
				items.length = 0;
			} finally {
				running.delete(from);
				update();
			}
		}
		return {
			start() {
				active = true;
				if (enabled) restore();
				for (const from of waiting.keys()) drain(from);
			},
			close() {
				active = false;
				for (const session of sessions.values()) session.destroy();
				sessions.clear();
			},
			request(text) {
				if (!enabled || seen.has(text) || !canTranslate(text, locale)) return;
				seen.add(text);
				const from = sourceLanguage(text);
				if (!waiting.has(from)) waiting.set(from, []);
				waiting.get(from).push(text);
				if (active) drain(from);
			},
			download() {
				const from = needsPack.values().next().value ?? retry.values().next().value;
				if (from) drain(from, true);
			}
		};
	}, [enabled, locale]);
	(0, import_react.useEffect)(() => {
		queue.start();
		return queue.close;
	}, [queue]);
	return {
		copy,
		device: (0, import_react.useMemo)(() => enabled ? {
			request: queue.request,
			download: queue.download,
			status
		} : idle, [
			queue,
			enabled,
			status
		])
	};
}
function useMissing(request) {
	const pending = (0, import_react.useMemo)(() => /* @__PURE__ */ new Set(), []);
	(0, import_react.useEffect)(() => {
		if (request) pending.forEach(request);
		pending.clear();
	});
	return (0, import_react.useCallback)((text) => {
		if (request) pending.add(text);
	}, [request, pending]);
}
var LocaleContext = (0, import_react.createContext)({
	locale: "en",
	device: { status: "idle" },
	changes: {},
	dictionary: {}
});
function localizedCopy(dictionary, changes) {
	const out = { ...dictionary };
	for (const [source, value] of Object.entries(changes)) out[source] = Object.hasOwn(dictionary, value) ? dictionary[value] || value : value;
	return out;
}
function LocaleProvider({ locale, dictionary, children, automatic = locale !== "en" }) {
	const parent = (0, import_react.useContext)(LocaleContext);
	const { copy, device } = useDeviceTranslation(locale, automatic);
	const changes = (0, import_react.useMemo)(() => locale === "en" ? Object.fromEntries(Object.entries(dictionary).filter(([source]) => sourceLanguage(source) === "en")) : {}, [locale, dictionary]);
	const effective = (0, import_react.useMemo)(() => locale === "en" ? localizedCopy({
		...copy,
		...dictionary
	}, changes) : localizedCopy({
		...copy,
		...dictionary
	}, parent.changes), [
		locale,
		dictionary,
		parent.changes,
		copy,
		changes
	]);
	const { request } = device;
	(0, import_react.useEffect)(() => {
		if (!request) return;
		for (const source of Object.values(locale === "en" ? changes : parent.changes)) if (!Object.hasOwn(dictionary, source)) request(source);
	}, [
		request,
		parent.changes,
		dictionary,
		locale,
		changes
	]);
	const value = (0, import_react.useMemo)(() => ({
		locale,
		device,
		changes,
		dictionary: {
			...Object.fromEntries(Object.values(effective).map((v) => [v, v])),
			...Object.fromEntries(Object.entries(effective).map(([k, v]) => [k.toLowerCase(), v])),
			...effective
		}
	}), [
		locale,
		effective,
		device,
		changes
	]);
	return (0, import_react.createElement)(LocaleContext.Provider, { value }, children);
}
function useDeviceStatus() {
	return (0, import_react.useContext)(LocaleContext).device;
}
function useLocale() {
	return (0, import_react.useContext)(LocaleContext).locale;
}
/**
* Looks a string up in the dictionary, falling back to the English it was
* given. A missing entry is a page that reads in English, never a blank or a
* raw key — which is why the fallback is the source text itself.
*/
function useT() {
	const { dictionary, device } = (0, import_react.useContext)(LocaleContext);
	const missing = useMissing(device.request);
	return (0, import_react.useCallback)((text) => lookup(dictionary, text, missing), [dictionary, missing]);
}
/**
* Deep-translates a plain data structure — the content modules are objects and
* arrays of strings, so a page can localise its whole data set in one call
* rather than wrapping every field.
*/
function useLocalized(value) {
	const { dictionary, device } = (0, import_react.useContext)(LocaleContext);
	const missing = useMissing(device.request);
	return (0, import_react.useMemo)(() => translateDeep(value, dictionary, missing), [
		value,
		dictionary,
		missing
	]);
}
function translateDeep(value, dictionary, missing) {
	if (typeof value === "string") return lookup(dictionary, value, missing);
	if (Array.isArray(value)) return value.map((item) => translateDeep(item, dictionary, missing));
	if (value && typeof value === "object") {
		const out = {};
		for (const [key, item] of Object.entries(value)) out[key] = PASSTHROUGH_KEYS.has(key) ? item : translateDeep(item, dictionary, missing);
		return out;
	}
	return value;
}
/**
* Fields that are addresses, identifiers or images, not prose.
*
* `name` is in here deliberately: a country's name is also how the flag is
* looked up and how the forms derive their option values, so translating it
* would break both. Country and trade names stay in English; their
* descriptions, trades and roles translate.
*/
var PASSTHROUGH_KEYS = /* @__PURE__ */ new Set([
	"id",
	"kind",
	"note",
	"value",
	"reference",
	"salary",
	"deadline",
	"publishedOn",
	"createdAt",
	"updatedAt",
	"employer",
	"passport",
	"status",
	"name",
	"slug",
	"countrySlug",
	"href",
	"to",
	"url",
	"img",
	"image",
	"imageUrl",
	"mediaUrl",
	"posterUrl",
	"videoUrl",
	"attachmentUrl",
	"code",
	"email",
	"address",
	"number",
	"phone",
	"licence"
]);
function lookup(dictionary, source, missing) {
	if (!source || typeof source !== "string") return source;
	if (Object.hasOwn(dictionary, source)) return dictionary[source] || source;
	const lower = source.toLowerCase();
	if (Object.hasOwn(dictionary, lower)) return dictionary[lower] || source;
	if (source.startsWith("Home / ")) return source.split(" / ").map((item) => lookup(dictionary, item, missing)).join(" / ");
	missing?.(source);
	return source;
}
function useLocalPath() {
	const locale = useLocale();
	return (0, import_react.useCallback)((path) => localePath(path, locale), [locale]);
}
//#endregion
export { useLocalized as a, useLocale as i, useDeviceStatus as n, useT as o, useLocalPath as r, LocaleProvider as t };
