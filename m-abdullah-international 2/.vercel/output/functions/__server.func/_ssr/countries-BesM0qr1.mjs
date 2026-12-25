import { n as slugify } from "./utils-BYq9y-mj.mjs";
import { n as country_saudi_default, r as country_uae_default, t as country_qatar_default } from "./country-uae-RzVEqLAx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/countries-BesM0qr1.js
/**
* Destination countries, from the company profile. One list, used by both the
* homepage grid and the Countries page, so the two can never disagree.
*
* Seychelles is a target market rather than a confirmed destination and must
* stay marked as such until the company verifies operations there.
*/
var countries = [
	{
		name: "Saudi Arabia",
		region: "Gulf",
		img: country_saudi_default,
		trades: [
			"Construction",
			"Drivers",
			"Cleaning",
			"Hospitality"
		]
	},
	{
		name: "United Arab Emirates",
		region: "Gulf",
		img: country_uae_default,
		trades: [
			"Construction",
			"Drivers",
			"Maintenance",
			"Hospitality"
		]
	},
	{
		name: "Qatar",
		region: "Gulf",
		img: country_qatar_default,
		trades: [
			"Hospitality",
			"Construction",
			"Facility services"
		]
	},
	{
		name: "Kuwait",
		region: "Gulf",
		img: "/assets/country-kuwait-DSugwwuu.jpg",
		trades: [
			"Machinery operators",
			"Construction",
			"Cleaning"
		]
	},
	{
		name: "Oman",
		region: "Gulf",
		img: "/assets/country-oman-CliCpUAg.jpg",
		trades: [
			"Healthcare support",
			"Construction",
			"Agriculture"
		]
	},
	{
		name: "Bahrain",
		region: "Gulf",
		img: "/assets/country-bahrain-VH8W5JUo.jpg",
		trades: [
			"Construction",
			"Electricians",
			"Plumbers"
		]
	},
	{
		name: "Jordan",
		region: "Middle East",
		img: "/assets/country-jordan-DFtlqSkB.jpg",
		trades: [
			"Manufacturing",
			"Garments",
			"Agriculture"
		]
	},
	{
		name: "Libya",
		region: "North Africa",
		img: "/assets/country-libya-n41RHOle.jpg",
		trades: [
			"Construction",
			"Welding",
			"Masonry"
		]
	},
	{
		name: "Italy",
		region: "Europe",
		img: "/assets/country-italy-DyISIp4w.jpg",
		trades: [
			"Agriculture",
			"Hospitality",
			"Logistics"
		]
	},
	{
		name: "Romania",
		region: "Europe",
		img: "/assets/country-romania-Cafu2D2F.jpg",
		trades: [
			"Construction",
			"Manufacturing",
			"Welding"
		]
	},
	{
		name: "Serbia",
		region: "Europe",
		img: "/assets/country-serbia-DvqTStrq.jpg",
		trades: ["Construction", "Manufacturing"]
	},
	{
		name: "Lithuania",
		region: "Europe",
		img: "/assets/country-lithuania-Bh850_TE.jpg",
		trades: [
			"Logistics",
			"Manufacturing",
			"Drivers"
		]
	},
	{
		name: "Albania",
		region: "Europe",
		img: "/assets/country-albania-B8Qi1pn9.jpg",
		trades: ["Construction", "Hospitality"]
	},
	{
		name: "Kyrgyzstan",
		region: "Central Asia",
		img: "/assets/country-kyrgyzstan-BlEmsWn0.jpg",
		trades: ["Construction", "Garments"]
	},
	{
		name: "Malaysia",
		region: "Southeast Asia",
		img: "/assets/country-malaysia-DSD6axWL.jpg",
		trades: [
			"Manufacturing",
			"Plantation",
			"Construction"
		]
	},
	{
		name: "Seychelles",
		region: "Target market",
		img: "/assets/country-seychelles-CwAkpX0D.jpg",
		trades: [],
		target: true
	}
];
/** Display order of the region headings on the Countries page. */
var regionOrder = [
	"Gulf",
	"Middle East",
	"North Africa",
	"Europe",
	"Central Asia",
	"Southeast Asia"
];
countries.filter((c) => !c.target);
countries.filter((c) => c.target);
/** Stable key for a destination, matching the `slug` column in the database. */
function countrySlug(name) {
	return slugify(name);
}
function countryBySlug(slug) {
	return countries.find((c) => countrySlug(c.name) === slug);
}
function countryByName(name) {
	return countries.find((c) => c.name === name);
}
/**
* A neutral airport scene avoids showing a different country for a new route.
*/
function countryImage(slugOrName) {
	return (countryBySlug(slugOrName) ?? countryByName(slugOrName))?.img ?? "/assets/departure-hall-GqTzGqa7.jpg";
}
//#endregion
export { regionOrder as i, countryImage as n, countrySlug as r, countries as t };
