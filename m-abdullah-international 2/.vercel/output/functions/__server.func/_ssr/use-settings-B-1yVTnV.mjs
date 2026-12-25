import { S as useLoaderData } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/use-settings-B-1yVTnV.js
/**
* Office details the dashboard controls. Loaded once at the root, so any
* component can read them without fetching again.
*/
function useSiteSettings() {
	return useLoaderData({ from: "__root__" });
}
/** A wa.me link, or null when no number has been confirmed yet. */
function whatsappLink(settings) {
	const digits = settings.whatsapp?.replace(/[^\d]/g, "");
	return digits && digits.length >= 8 ? `https://wa.me/${digits}` : null;
}
//#endregion
export { whatsappLink as n, useSiteSettings as t };
