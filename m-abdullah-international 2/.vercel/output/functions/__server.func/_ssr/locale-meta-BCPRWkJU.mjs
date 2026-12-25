import { s as localePath } from "./language-GJ7Ijbtb.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/locale-meta-BCPRWkJU.js
var names = {
	"": "Work abroad,",
	jobs: "Job circulars",
	countries: "Countries",
	training: "Training",
	contact: "Contact",
	about: "About us",
	team: "Our team",
	achievements: "Achievements",
	services: "Recruitment services",
	notices: "Notices",
	"success-stories": "Success stories",
	gallery: "Gallery",
	"related-businesses": "Related businesses",
	apply: "Submit your CV",
	status: "Application status",
	process: "Recruitment process",
	checklist: "Pre-departure checklist",
	"for-employers": "For employers",
	"request-manpower": "Request manpower",
	"ethical-recruitment": "Ethical recruitment",
	privacy: "Privacy policy"
};
function localizedHead(locale, pathname, copy = {}, unreviewed = false) {
	const [, section = "", slug] = localePath(pathname, "en").split("/");
	const label = names[section] ?? "";
	const localized = Object.fromEntries(Object.entries(copy).map(([k, v]) => [k.toLowerCase(), v]));
	const title = section === "countries" && slug ? localized[slug.replace(/-/g, " ")] : section ? localized[label.toLowerCase()] : [copy[label], copy["the verified way."]].filter(Boolean).join(" ");
	return { meta: [
		{
			httpEquiv: "content-language",
			content: locale
		},
		{ title: (title || label || "Home") + " — M Abdullah International" },
		...unreviewed ? [{
			name: "robots",
			content: "noindex, follow"
		}] : []
	] };
}
//#endregion
export { localizedHead as t };
