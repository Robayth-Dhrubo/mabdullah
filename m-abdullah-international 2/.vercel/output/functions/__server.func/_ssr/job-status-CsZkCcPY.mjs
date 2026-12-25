import { o as useT } from "./i18n-C_OfvFpK.mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { n as country_saudi_default, r as country_uae_default, t as country_qatar_default } from "./country-uae-RzVEqLAx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/job-status-CsZkCcPY.js
var import_jsx_runtime = require_jsx_runtime();
/**
* Example circulars for development and tests. Production reads jobs from the
* database and never falls back to these.
*/
var jobs = [
	{
		slug: "construction-mason-carpenter-saudi-arabia",
		title: "Masons and carpenters — building project",
		country: "Saudi Arabia",
		category: "Construction",
		status: "open",
		vacancies: 40,
		salary: "Stated in the circular once the employer approves publication",
		benefits: [
			"Accommodation provided by the employer",
			"Transport to and from site",
			"Overtime paid at the contractual rate",
			"Annual leave and return ticket per contract"
		],
		qualifications: ["Trade certificate or demonstrable trade skill", "Able to read basic measurements and drawings"],
		experience: "Two years or more in the trade",
		age: "22 to 45 years",
		hours: "8 hours a day, 6 days a week, overtime as offered",
		contract: "2 years, renewable by agreement",
		documents: [
			"Valid passport",
			"Trade certificate, where held",
			"Medical fitness certificate",
			"Passport-size photographs"
		],
		interview: "Trade test and interview at the Dhaka office",
		deadline: "Stated on the live circular",
		publishedOn: "1 December 2026",
		summary: "Masonry and shuttering carpentry on a building project. Trade test before selection.",
		img: country_saudi_default
	},
	{
		slug: "heavy-vehicle-drivers-uae",
		title: "Heavy vehicle and trailer drivers",
		country: "United Arab Emirates",
		category: "Transport and cleaning",
		status: "closing-soon",
		vacancies: 15,
		salary: "Stated in the circular once the employer approves publication",
		benefits: [
			"Accommodation provided",
			"Company transport",
			"Medical insurance per UAE law"
		],
		qualifications: [
			"Valid heavy vehicle licence",
			"Clean driving record",
			"Basic English or Arabic for road signage"
		],
		experience: "Three years driving heavy vehicles or trailers",
		age: "25 to 45 years",
		hours: "As scheduled by the employer, within UAE labour law",
		contract: "2 years, renewable",
		documents: [
			"Valid passport",
			"Heavy vehicle driving licence",
			"Medical fitness certificate",
			"Previous employment record, where held"
		],
		interview: "Driving test and interview, Dhaka",
		deadline: "Stated on the live circular",
		publishedOn: "1 December 2026",
		summary: "Long-haul and site delivery driving for a transport contractor. Licence verified before selection.",
		img: country_uae_default
	},
	{
		slug: "hotel-housekeeping-qatar",
		title: "Hotel housekeeping and laundry staff",
		country: "Qatar",
		category: "Hospitality",
		status: "closed",
		vacancies: 25,
		benefits: [
			"Accommodation and meals provided",
			"Uniform provided",
			"Shift allowance per contract"
		],
		qualifications: ["Hotel or facility housekeeping background", "Basic spoken English"],
		experience: "One year or more in hospitality",
		age: "21 to 40 years",
		hours: "Shift work, 8 hours a day, 6 days a week",
		contract: "2 years",
		documents: [
			"Valid passport",
			"Experience letter, where held",
			"Medical fitness certificate"
		],
		interview: "Employer interview, completed",
		deadline: "Closed",
		publishedOn: "1 December 2026",
		summary: "Room attendants and laundry staff for a hotel group.",
		img: country_qatar_default
	}
];
var statusLabel = {
	draft: "Draft",
	open: "Open",
	"closing-soon": "Closing soon",
	closed: "Closed"
};
jobs.filter((job) => job.status !== "closed");
jobs.filter((job) => job.status === "closed");
[...new Set(jobs.map((job) => job.country))].sort();
[...new Set(jobs.map((job) => job.category))].sort();
var tone = {
	draft: "bg-muted text-muted-foreground",
	open: "bg-brand/15 text-ink",
	"closing-soon": "bg-gold/20 text-ink",
	closed: "bg-muted text-muted-foreground"
};
var dot = {
	draft: "bg-muted-foreground/40",
	open: "bg-brand",
	"closing-soon": "bg-gold",
	closed: "bg-muted-foreground/60"
};
/** Open / Closing soon / Closed, shown the same way everywhere. */
function JobStatusBadge({ status }) {
	const tr = useT();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: `inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${tone[status]}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `h-2 w-2 rounded-full ${dot[status]}` }), tr(statusLabel[status])]
	});
}
//#endregion
export { JobStatusBadge as t };
