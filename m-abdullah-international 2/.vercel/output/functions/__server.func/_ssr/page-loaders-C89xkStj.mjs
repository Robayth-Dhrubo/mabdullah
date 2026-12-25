import { Q as notFound } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as getJobBySlug, i as getHomeUpdates, l as getStories, n as getDestinations, o as getJobs, r as getGallery, s as getNotices, t as getCourses } from "./public-BDzOXN3F.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/page-loaders-C89xkStj.js
/**
* Route loaders, kept out of the page files.
*
* Public pages share the same loaders across languages. Keeping the loaders
* here lets each page export just its route and component.
*/
var indexLoader = () => getHomeUpdates();
async function loadCountry({ params }) {
	const country = (await getDestinations()).find((c) => c.slug === params.slug);
	if (!country) throw notFound();
	const [jobs, notices] = await Promise.all([getJobs({ data: { includeClosed: true } }), getNotices()]);
	const localJobs = jobs.filter((job) => job.countrySlug === country.slug && job.status !== "draft");
	const archive = localJobs.filter((job) => job.status === "closed");
	return {
		country,
		notices: notices.filter((n) => n.countrySlug === country.slug || n.country === country.name),
		jobs: localJobs.filter((job) => job.status !== "closed"),
		archiveCount: archive.length,
		archiveCountry: archive[0]?.country
	};
}
var jobs_indexLoader = () => getJobs({ data: { includeClosed: true } });
var jobs_slugLoader = async ({ params }) => {
	const [job, all] = await Promise.all([getJobBySlug({ data: { slug: params.slug } }), getJobs({ data: { includeClosed: false } })]);
	if (!job) throw notFound();
	return {
		job,
		others: all
	};
};
var noticesLoader = () => getNotices();
var trainingLoader = () => getCourses();
var success_storiesLoader = () => getStories();
var galleryLoader = () => getGallery();
var applyLoader = () => getJobs({ data: { includeClosed: false } });
//#endregion
export { jobs_slugLoader as a, success_storiesLoader as c, jobs_indexLoader as i, trainingLoader as l, galleryLoader as n, loadCountry as o, indexLoader as r, noticesLoader as s, applyLoader as t };
