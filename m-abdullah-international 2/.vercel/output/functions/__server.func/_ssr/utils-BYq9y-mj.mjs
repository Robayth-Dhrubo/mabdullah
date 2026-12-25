import { n as clsx } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/utils-BYq9y-mj.js
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
/** URL-safe key for a name: "United Arab Emirates" -> "united-arab-emirates". */
function slugify(value) {
	return value.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
//#endregion
export { slugify as n, cn as t };
