import { n as __exportAll } from "../_runtime.mjs";
import { a as isPublicEntry, c as locales, f as siteUrl, l as preferredLanguage, n as changeFrequency, s as localePath, u as publicPaths } from "./language-GJ7Ijbtb.mjs";
import { a as officeDate, i as isPublicDestination, o as publicStatus, r as intakeApproved, s as publicationTime, t as consentVersion } from "./publication-B9SLNLsO.mjs";
import { r as workerCategories, t as categorySlug } from "./services-B16O8BxD.mjs";
import { c as serviceClient, s as hasDatabase } from "./supabase-DpMUKd9S.mjs";
import { t as renderErrorPage } from "./error-page-DPAiK6Uh.mjs";
import { n as countryImage, r as countrySlug, t as countries } from "./countries-BesM0qr1.mjs";
import { r as getRequest } from "./request-response-CVNQYC0A.mjs";
//#region node_modules/.nitro/vite/services/ssr/index.js
var ssr_exports = /* @__PURE__ */ __exportAll({
	default: () => server_default,
	n: () => repository,
	t: () => withoutStarter,
	withSecurityHeaders: () => withSecurityHeaders
});
/**
* Addresses from the previous WordPress site at mabdint.com.
*
* Search results, Facebook posts and saved links still point at them, so each
* one leads to the closest page here instead of a "not found".
*/
var pages = {
	"about-us": "/about",
	"work-process": "/process",
	timeline: "/about",
	faq: "/process",
	"our-team-grid-1": "/team",
	"our-team-grid-2": "/team",
	"country-list": "/countries",
	"our-services": "/services",
	"services-pricing": "/services",
	"visa-list": "/services",
	"case-studies-list": "/about",
	"case-studies-list-2": "/about",
	"careers-grid": "/jobs",
	"blog-grid": "/notices",
	"contact-us": "/contact",
	"contact-us-2": "/contact",
	"make-appointment": "/contact",
	"privacy-policy": "/privacy"
};
function oldSiteRedirect(pathname) {
	const [first = "", second] = pathname.split("/").filter(Boolean);
	if (first === "Country" || first === "country") return second === "saudi-arabia" ? "/countries/saudi-arabia" : "/countries";
	if (first === "service") return "/services";
	return !second && Object.hasOwn(pages, first) ? pages[first] : null;
}
var lastCapturedError;
var TTL_MS = 5e3;
function record(error) {
	lastCapturedError = {
		error,
		at: Date.now()
	};
}
var CAUSE_DEPTH_LIMIT = 5;
var DESCRIPTION_LENGTH_LIMIT = 8e3;
function describeError(error) {
	const parts = [];
	let current = error;
	for (let depth = 0; depth < CAUSE_DEPTH_LIMIT && current != null; depth++) {
		if (!(current instanceof Error)) {
			parts.push(typeof current === "string" ? current : safeStringify(current));
			break;
		}
		const label = depth === 0 ? "" : "caused by: ";
		const status = describeStatus(current);
		parts.push(`${label}${current.stack ?? `${current.name}: ${current.message}`}${status}`);
		current = current.cause;
	}
	return parts.join("\n").slice(0, DESCRIPTION_LENGTH_LIMIT);
}
function describeStatus(error) {
	const { status, statusCode } = error;
	const value = status ?? statusCode;
	return typeof value === "number" ? ` (status ${value})` : "";
}
function safeStringify(value) {
	try {
		return JSON.stringify(value) ?? String(value);
	} catch {
		return String(value);
	}
}
function isErrorLike(value) {
	return value instanceof Error;
}
var originalConsoleError = console.error.bind(console);
console.error = (...args) => {
	originalConsoleError(...args.map((arg) => {
		if (!isErrorLike(arg)) return arg;
		record(arg);
		return describeError(arg);
	}));
};
if (typeof globalThis.addEventListener === "function") {
	globalThis.addEventListener("error", (event) => record(event.error ?? event));
	globalThis.addEventListener("unhandledrejection", (event) => record(event.reason));
}
function consumeLastCapturedError() {
	if (!lastCapturedError) return void 0;
	if (Date.now() - lastCapturedError.at > TTL_MS) {
		lastCapturedError = void 0;
		return;
	}
	const { error } = lastCapturedError;
	lastCapturedError = void 0;
	return error;
}
/**
* Reference numbers a candidate can read over the phone: MAI-YYYY-XXXXX.
* No ambiguous characters, because these get dictated and written on paper.
*/
var ALPHABET = "ACDEFGHJKLMNPQRTUVWXY349";
function newReference(now = /* @__PURE__ */ new Date()) {
	let tail = "";
	const bytes = /* @__PURE__ */ new Uint8Array(12);
	crypto.getRandomValues(bytes);
	for (const byte of bytes) tail += ALPHABET[byte % 24];
	return `MAI-${now.getFullYear()}-${tail}`;
}
/** Shapes an employer requirement into the enquiry record's extra fields. */
function manpowerExtra(input) {
	return {
		headcount: String(input.headcount),
		timeline: input.timeline,
		roles: input.roles,
		terms: input.terms
	};
}
function isManpower(input) {
	return "company" in input;
}
var id = 0;
var nextId = () => `mem-${++id}`;
var nowIso = () => (/* @__PURE__ */ new Date()).toISOString();
var MemoryRepository = class {
	persistent = false;
	jobs = [];
	notices = [];
	courses = [];
	stories = [];
	media = [];
	applications = [];
	enquiries = [];
	settings = {};
	staff = [{
		id: "dev-super-admin",
		fullName: "Development administrator",
		email: "dev@example.invalid",
		role: "super_admin",
		active: true
	}];
	async listJobs(filter = {}) {
		return this.jobs.filter((job) => {
			if (job.status === "draft") return false;
			if (!filter.includeClosed && job.status === "closed") return false;
			if (filter.countrySlug && job.countrySlug !== filter.countrySlug) return false;
			if (filter.categorySlug && categorySlug(job.category) !== filter.categorySlug) return false;
			return true;
		});
	}
	async getJob(slug) {
		return this.jobs.find((job) => job.slug === slug && job.status !== "draft") ?? null;
	}
	async listNotices() {
		return [...this.notices];
	}
	async listCourses() {
		return [...this.courses];
	}
	async listStories() {
		return this.stories.filter((story) => story.published && story.consentRecorded).map(({ published: _p, consentRecorded: _c, ...story }) => story);
	}
	async listMedia() {
		return [...this.media];
	}
	async getSettings() {
		return { ...this.settings };
	}
	async createApplication(input, cv) {
		const reference = newReference();
		const job = input.jobSlug ? this.jobs.find((candidate) => candidate.slug === input.jobSlug) : void 0;
		this.applications.unshift({
			id: nextId(),
			reference,
			fullName: input.fullName,
			phone: input.phone,
			...input.whatsapp ? { whatsapp: input.whatsapp } : {},
			...input.email ? { email: input.email } : {},
			presentAddress: input.presentAddress,
			...input.countrySlug ? { country: input.countrySlug } : {},
			...input.categorySlug ? { category: input.categorySlug } : {},
			...job ? { job: {
				title: job.title,
				slug: job.slug
			} } : {},
			education: input.education,
			experience: input.experience,
			...input.languages ? { languages: input.languages } : {},
			passportStatus: input.passportStatus,
			hasCv: cv !== null,
			stage: "received",
			submittedAt: nowIso(),
			cv
		});
		return { reference };
	}
	async createEnquiry(kind, input) {
		const common = {
			id: nextId(),
			kind,
			handled: false,
			receivedAt: nowIso()
		};
		if (isManpower(input)) {
			this.enquiries.unshift({
				...common,
				name: input.contactName,
				email: input.email,
				phone: input.phone,
				company: input.company,
				...input.position ? { position: input.position } : {},
				...input.countrySlug ? { country: input.countrySlug } : {},
				category: input.categorySlug,
				message: input.message ?? "",
				extra: manpowerExtra(input)
			});
			return;
		}
		this.enquiries.unshift({
			...common,
			name: input.name,
			...input.email ? { email: input.email } : {},
			phone: input.phone,
			...input.countrySlug ? { country: input.countrySlug } : {},
			...input.categorySlug ? { category: input.categorySlug } : {},
			message: input.message,
			extra: {}
		});
	}
	async lookupApplication(reference) {
		const match = this.applications.find((application) => application.reference === reference);
		if (!match) return null;
		return {
			reference: match.reference,
			stage: match.stage,
			submittedAt: match.submittedAt,
			...match.job ? { jobTitle: match.job.title } : {}
		};
	}
	async adminListJobs() {
		return [...this.jobs];
	}
	async saveJob(_actor, input, jobId) {
		const row = {
			id: jobId ?? nextId(),
			slug: input.slug,
			...input.posterUrl ? { posterUrl: input.posterUrl } : {},
			title: input.title,
			country: input.countrySlug,
			countrySlug: input.countrySlug,
			category: input.categorySlug,
			status: input.status,
			vacancies: input.vacancies,
			summary: input.summary,
			...input.employer && input.employerPublished ? { employer: input.employer } : {},
			...input.salary ? { salary: input.salary } : {},
			benefits: input.benefits,
			qualifications: input.qualifications,
			experience: input.experience,
			...input.age ? { age: input.age } : {},
			hours: input.hours,
			contract: input.contract,
			documents: input.documents,
			interview: input.interview,
			deadline: input.deadline ?? "Stated on the live circular",
			publishedOn: nowIso(),
			img: countryImage(input.countrySlug)
		};
		const index = this.jobs.findIndex((job) => job.id === jobId);
		if (index >= 0) this.jobs[index] = row;
		else this.jobs.unshift(row);
		return row;
	}
	async deleteJob(_actor, jobId) {
		this.jobs = this.jobs.filter((job) => job.id !== jobId);
	}
	async adminListNotices() {
		return [...this.notices];
	}
	async saveNotice(_actor, input, noticeId) {
		const job = input.jobSlug ? this.jobs.find((candidate) => candidate.slug === input.jobSlug) : void 0;
		const row = {
			id: noticeId ?? nextId(),
			kind: input.kind,
			...input.attachmentUrl ? { attachmentUrl: input.attachmentUrl } : {},
			title: input.title,
			body: input.body,
			publishedOn: nowIso(),
			...input.countrySlug ? { country: input.countrySlug } : {},
			...job ? { relatedJob: {
				label: job.title,
				slug: job.slug
			} } : {}
		};
		const index = this.notices.findIndex((notice) => notice.id === noticeId);
		if (index >= 0) this.notices[index] = row;
		else this.notices.unshift(row);
		return row;
	}
	async deleteNotice(_actor, noticeId) {
		this.notices = this.notices.filter((notice) => notice.id !== noticeId);
	}
	async listApplications(stage) {
		return this.applications.filter((application) => !stage || application.stage === stage).map(({ cv: _cv, ...application }) => application);
	}
	async getApplication(applicationId) {
		const match = this.applications.find((application) => application.id === applicationId);
		if (!match) return null;
		const { cv: _cv, ...application } = match;
		return application;
	}
	async setApplicationStage(_actor, applicationId, stage, notes) {
		const match = this.applications.find((application) => application.id === applicationId);
		if (!match) return;
		match.stage = stage;
		if (notes !== void 0) match.internalNotes = notes;
	}
	async deleteApplication(_actor, applicationId) {
		this.applications = this.applications.filter((application) => application.id !== applicationId);
	}
	async cvDownloadUrl() {
		return null;
	}
	async listEnquiries(handled) {
		return this.enquiries.filter((enquiry) => handled === void 0 || enquiry.handled === handled);
	}
	async setEnquiryHandled(_actor, enquiryId, handled) {
		const match = this.enquiries.find((enquiry) => enquiry.id === enquiryId);
		if (match) match.handled = handled;
	}
	async deleteEnquiry(_actor, enquiryId) {
		this.enquiries = this.enquiries.filter((enquiry) => enquiry.id !== enquiryId);
	}
	async adminListCourses() {
		return [...this.courses];
	}
	async saveCourse(_actor, input, courseId) {
		const row = {
			id: courseId ?? nextId(),
			slug: input.slug,
			title: input.title,
			description: input.description,
			skills: input.skills,
			...input.eligibility ? { eligibility: input.eligibility } : {},
			...input.duration ? { duration: input.duration } : {},
			...input.location ? { location: input.location } : {},
			...input.schedule ? { schedule: input.schedule } : {},
			...input.nextIntake ? { nextIntake: input.nextIntake } : {},
			...input.fees ? { fees: input.fees } : {},
			...input.certificate ? { certificate: input.certificate } : {},
			...input.registration ? { registration: input.registration } : {}
		};
		const index = this.courses.findIndex((course) => course.id === courseId);
		if (index >= 0) this.courses[index] = row;
		else this.courses.push(row);
		return row;
	}
	async deleteCourse(_actor, courseId) {
		this.courses = this.courses.filter((course) => course.id !== courseId);
	}
	async adminListStories() {
		return [...this.stories];
	}
	async saveStory(_actor, input, storyId) {
		const row = {
			id: storyId ?? nextId(),
			name: input.displayName,
			...input.mediaUrl ? { mediaUrl: input.mediaUrl } : {},
			country: input.countrySlug ?? "",
			occupation: input.occupation,
			story: input.story,
			published: input.published,
			consentRecorded: input.consentRecorded
		};
		const index = this.stories.findIndex((story) => story.id === storyId);
		if (index >= 0) this.stories[index] = row;
		else this.stories.push(row);
	}
	async deleteStory(_actor, storyId) {
		this.stories = this.stories.filter((story) => story.id !== storyId);
	}
	async saveSettings(_actor, input) {
		this.settings = {
			...this.settings,
			...input
		};
	}
	async adminListMedia() {
		return this.media.map((asset) => ({
			...asset,
			published: true
		}));
	}
	async saveMedia(_actor, meta, file, mediaId) {
		const row = {
			id: mediaId ?? nextId(),
			category: meta.category,
			...meta.videoUrl ? { videoUrl: meta.videoUrl } : {},
			url: file ? "" : "",
			alt: meta.alt,
			...meta.caption ? { caption: meta.caption } : {}
		};
		const index = this.media.findIndex((asset) => asset.id === mediaId);
		if (index >= 0) this.media[index] = row;
		else this.media.push(row);
	}
	async deleteMedia(_actor, mediaId) {
		this.media = this.media.filter((asset) => asset.id !== mediaId);
	}
	async adminListDestinations() {
		return countries.map((country, index) => ({
			id: `country-${index}`,
			name: country.name,
			slug: countrySlug(country.name),
			region: country.region,
			isTarget: Boolean(country.target),
			active: !country.target,
			trades: country.trades
		}));
	}
	async saveDestination() {}
	async deleteDestination() {}
	async adminListTradeGroups() {
		return workerCategories.map((category, index) => ({
			id: `trade-${index}`,
			name: category.name,
			slug: categorySlug(category.name),
			roles: category.roles
		}));
	}
	async saveTradeGroup() {}
	async deleteTradeGroup() {}
	async listStaff() {
		return [...this.staff];
	}
	async getStaff(userId) {
		return this.staff.find((member) => member.id === userId) ?? null;
	}
	async setStaffRole(_actor, staffId, role, active) {
		const match = this.staff.find((member) => member.id === staffId);
		if (match) {
			match.role = role;
			match.active = active;
		}
	}
	async stats() {
		return {
			openJobs: this.jobs.filter((job) => job.status === "open").length,
			closingSoon: this.jobs.filter((job) => job.status === "closing-soon").length,
			newApplications: this.applications.filter((application) => application.stage === "received").length,
			unhandledEnquiries: this.enquiries.filter((enquiry) => !enquiry.handled).length,
			liveNotices: this.notices.length,
			unpublishedStories: this.stories.filter((story) => !story.published).length
		};
	}
};
var STATUS_IN = {
	draft: "draft",
	open: "open",
	"closing-soon": "closing_soon",
	closed: "closed"
};
var STATUS_OUT = {
	draft: "draft",
	open: "open",
	closing_soon: "closing-soon",
	closed: "closed"
};
var NOTICE_IN = {
	Interview: "interview",
	"Recruitment update": "recruitment_update",
	Deadline: "deadline",
	Training: "training",
	Office: "office",
	"Candidate instruction": "candidate_instruction",
	"Procedure change": "procedure_change"
};
var NOTICE_OUT = Object.fromEntries(Object.entries(NOTICE_IN).map(([label, key]) => [key, label]));
var JOB_FIELDS = "*, countries(name, slug, image_path, active, is_target), job_categories(name, slug)";
function dateOnly(iso) {
	if (!iso) return "Not published";
	return new Date(iso).toLocaleDateString("en-GB", {
		day: "numeric",
		month: "long",
		year: "numeric",
		timeZone: "Asia/Dhaka"
	});
}
/** No author means the row came from the starter content, not from staff. */
function isStarter(row) {
	return !row.created_by && !row.updated_by;
}
function toJob(row) {
	const countryName = row.countries?.name ?? "";
	const slug = row.countries?.slug ?? "";
	return {
		id: row.id,
		...isStarter(row) ? { starter: true } : {},
		slug: row.slug,
		title: row.title,
		country: countryName,
		countrySlug: slug,
		category: row.job_categories?.name ?? "",
		status: publicStatus(STATUS_OUT[row.status] ?? "draft", row.deadline),
		deadlineDate: row.deadline ?? "",
		categorySlug: row.job_categories?.slug ?? "",
		vacancies: row.vacancies ?? 0,
		summary: row.summary ?? "",
		...row.employer_published && row.employer_name ? { employer: row.employer_name } : {},
		...row.salary_text ? { salary: row.salary_text } : {},
		benefits: row.benefits ?? [],
		qualifications: row.qualifications ?? [],
		experience: row.experience ?? "",
		...row.age_range ? { age: row.age_range } : {},
		hours: row.hours ?? "",
		contract: row.contract ?? "",
		documents: row.documents ?? [],
		interview: row.interview_details ?? "",
		deadline: row.deadline ? dateOnly(row.deadline) : "Stated on the live circular",
		publishedOn: dateOnly(row.published_at),
		...row.poster_path ? { posterUrl: row.poster_path } : {},
		img: row.countries?.image_path || countryImage(slug || countryName)
	};
}
function toNotice(row) {
	return {
		id: row.id,
		...isStarter(row) ? { starter: true } : {},
		publishOn: officeDate(row.published_at),
		expiresAt: officeDate(row.expires_at, true),
		countrySlug: row.countries?.slug ?? "",
		kind: NOTICE_OUT[row.kind] ?? "Recruitment update",
		title: row.title,
		body: row.body,
		publishedOn: dateOnly(row.published_at),
		...row.countries?.name ? { country: row.countries.name } : {},
		...row.jobs?.slug && (isStarter(row) || !isStarter(row.jobs)) && row.jobs.status !== "draft" && row.jobs.published_at && Date.parse(row.jobs.published_at) <= Date.now() ? { relatedJob: {
			label: row.jobs.title,
			slug: row.jobs.slug
		} } : {},
		...row.attachment_path ? { attachmentUrl: row.attachment_path } : {}
	};
}
function toCourse(row) {
	return {
		id: row.id,
		...isStarter(row) ? { starter: true } : {},
		slug: row.slug,
		title: row.title,
		description: row.description ?? "",
		skills: row.skills ?? [],
		...row.eligibility ? { eligibility: row.eligibility } : {},
		...row.duration ? { duration: row.duration } : {},
		...row.location ? { location: row.location } : {},
		...row.schedule ? { schedule: row.schedule } : {},
		...row.next_intake ? { nextIntake: row.next_intake } : {},
		...row.fees_text ? { fees: row.fees_text } : {},
		...row.certificate ? { certificate: row.certificate } : {},
		...row.registration ? { registration: row.registration } : {}
	};
}
function toStory(row) {
	return {
		id: row.id,
		name: row.display_name,
		country: row.countries?.name ?? "",
		occupation: row.occupation ?? "",
		story: row.story,
		...row.media_path ? { mediaUrl: row.media_path } : {}
	};
}
function toApplication(row) {
	return {
		id: row.id,
		reference: row.reference,
		fullName: row.full_name,
		phone: row.phone,
		...row.whatsapp ? { whatsapp: row.whatsapp } : {},
		...row.email ? { email: row.email } : {},
		presentAddress: row.present_address ?? "",
		...row.countries?.name ? { country: row.countries.name } : {},
		...row.job_categories?.name ? { category: row.job_categories.name } : {},
		...row.jobs?.slug ? { job: {
			title: row.jobs.title,
			slug: row.jobs.slug
		} } : {},
		education: row.education ?? "",
		experience: row.experience ?? "",
		...row.languages ? { languages: row.languages } : {},
		passportStatus: row.passport_status ?? "",
		hasCv: Boolean(row.cv_path),
		stage: row.stage ?? "received",
		...row.internal_notes ? { internalNotes: row.internal_notes } : {},
		submittedAt: row.created_at
	};
}
function toEnquiry(row) {
	return {
		id: row.id,
		kind: row.kind,
		name: row.name,
		...row.email ? { email: row.email } : {},
		...row.phone ? { phone: row.phone } : {},
		...row.company ? { company: row.company } : {},
		...row.position ? { position: row.position } : {},
		...row.countries?.name ? { country: row.countries.name } : {},
		...row.job_categories?.name ? { category: row.job_categories.name } : {},
		message: row.message ?? "",
		extra: row.payload ?? {},
		handled: Boolean(row.handled),
		receivedAt: row.created_at
	};
}
var SupabaseRepository = class {
	persistent = true;
	get db() {
		return serviceClient();
	}
	async idForSlug(table, slug) {
		if (!slug) return null;
		const { data } = await this.db.from(table).select("id").eq("slug", slug).maybeSingle();
		if (!data?.id) throw new Error("That selection is no longer available. Refresh and select again.");
		return data.id;
	}
	async audit(actor, action, entity, entityId, detail = {}) {
		await this.db.from("audit_log").insert({
			actor: actor?.id ?? null,
			action,
			entity,
			entity_id: entityId,
			detail
		});
	}
	async listJobs(filter = {}) {
		let query = this.db.from("jobs").select(JOB_FIELDS).lte("published_at", (/* @__PURE__ */ new Date()).toISOString()).order("published_at", { ascending: false });
		query = filter.includeClosed ? query.in("status", [
			"open",
			"closing_soon",
			"closed"
		]) : query.in("status", ["open", "closing_soon"]);
		const { data, error } = await query;
		if (error) throw error;
		let rows = (data ?? []).filter((row) => row.countries?.active && !row.countries?.is_target).map(toJob);
		if (!filter.includeClosed) rows = rows.filter((job) => job.status !== "closed");
		if (filter.countrySlug) rows = rows.filter((job) => job.countrySlug === filter.countrySlug);
		if (filter.categorySlug) {
			const { data: category } = await this.db.from("job_categories").select("name").eq("slug", filter.categorySlug).maybeSingle();
			if (category?.name) rows = rows.filter((job) => job.category === category.name);
		}
		return rows;
	}
	async getJob(slug) {
		const { data, error } = await this.db.from("jobs").select(JOB_FIELDS).eq("slug", slug).lte("published_at", (/* @__PURE__ */ new Date()).toISOString()).neq("status", "draft").maybeSingle();
		if (error) throw error;
		return data?.countries?.active && !data.countries.is_target ? toJob(data) : null;
	}
	async listNotices() {
		const nowIso = (/* @__PURE__ */ new Date()).toISOString();
		const { data, error } = await this.db.from("notices").select("*, countries(name,slug), jobs(slug, title, status, published_at, created_by, updated_by)").not("published_at", "is", null).lte("published_at", nowIso).or(`expires_at.is.null,expires_at.gt.${nowIso}`).order("published_at", { ascending: false });
		if (error) throw error;
		return (data ?? []).map(toNotice);
	}
	async listCourses() {
		const { data, error } = await this.db.from("training_courses").select("*").eq("published", true).order("display_order");
		if (error) throw error;
		return (data ?? []).map(toCourse);
	}
	async listStories() {
		const { data, error } = await this.db.from("success_stories").select("*, countries(name,slug)").eq("published", true).eq("consent_recorded", true).order("display_order");
		if (error) throw error;
		return (data ?? []).map(toStory);
	}
	async listMedia() {
		const { data, error } = await this.db.from("media_assets").select("*").eq("published", true).order("created_at", { ascending: false });
		if (error) throw error;
		return (data ?? []).map((row) => ({
			id: row.id,
			category: row.category,
			url: row.file_path,
			...row.video_url?.startsWith("https://") ? { videoUrl: row.video_url } : {},
			alt: row.alt_text ?? "",
			...row.caption ? { caption: row.caption } : {}
		}));
	}
	async getSettings() {
		const { data, error } = await this.db.from("site_settings").select("value").eq("key", "contact").maybeSingle();
		if (error) throw error;
		return data?.value ?? {};
	}
	async createApplication(input, cv) {
		const reference = newReference();
		const consent = consentVersion(await this.getSettings());
		const [countryId, categoryId, jobId] = await Promise.all([
			this.idForSlug("countries", input.countrySlug),
			this.idForSlug("job_categories", input.categorySlug),
			this.idForSlug("jobs", input.jobSlug)
		]);
		let cvPath = null;
		if (cv) {
			cvPath = `applications/${reference}/${crypto.randomUUID() + "." + cv.name.split(".").pop().toLowerCase()}`;
			const { error } = await this.db.storage.from("cvs").upload(cvPath, cv.bytes, {
				contentType: cv.type,
				upsert: false
			});
			if (error) throw error;
		}
		const { error } = await this.db.from("applications").insert({
			reference,
			full_name: input.fullName,
			phone: input.phone,
			whatsapp: input.whatsapp || null,
			email: input.email || null,
			present_address: input.presentAddress,
			country_id: countryId,
			category_id: categoryId,
			job_id: jobId,
			education: input.education,
			experience: input.experience,
			languages: input.languages || null,
			passport_status: input.passportStatus,
			cv_path: cvPath,
			cv_size: cv?.size ?? null,
			cv_mime: cv?.type ?? null,
			consent_version: consent,
			stage: "received"
		});
		if (error) {
			if (cvPath && error.code) await this.db.storage.from("cvs").remove([cvPath]);
			throw error;
		}
		return { reference };
	}
	async createEnquiry(kind, input) {
		const consent = consentVersion(await this.getSettings());
		const base = {
			kind,
			country_id: await this.idForSlug("countries", input.countrySlug)
		};
		const row = isManpower(input) ? {
			...base,
			name: input.contactName,
			email: input.email,
			phone: input.phone,
			company: input.company,
			position: input.position || null,
			category_id: await this.idForSlug("job_categories", input.categorySlug),
			message: input.message || "",
			payload: {
				...manpowerExtra(input),
				consentVersion: consent
			}
		} : {
			...base,
			name: input.name,
			email: input.email || null,
			phone: input.phone,
			category_id: await this.idForSlug("job_categories", input.categorySlug),
			message: input.message,
			payload: { consentVersion: consent }
		};
		const { error } = await this.db.from("enquiries").insert(row);
		if (error) throw error;
	}
	async lookupApplication(reference) {
		const { data, error } = await this.db.from("applications").select("reference, stage, created_at, jobs(title)").eq("reference", reference).maybeSingle();
		if (error) throw error;
		if (!data) return null;
		const job = data.jobs;
		return {
			reference: data.reference,
			stage: data.stage,
			submittedAt: data.created_at,
			...job?.title ? { jobTitle: job.title } : {}
		};
	}
	async adminListJobs() {
		const { data, error } = await this.db.from("jobs").select(JOB_FIELDS).order("created_at", { ascending: false });
		if (error) throw error;
		return (data ?? []).map((row) => ({
			...toJob(row),
			status: STATUS_OUT[row.status] ?? "draft",
			employer: row.employer_name ?? "",
			employerPublished: Boolean(row.employer_published)
		}));
	}
	async saveJob(actor, input, id) {
		const row = {
			slug: input.slug,
			title: input.title,
			country_id: await this.idForSlug("countries", input.countrySlug),
			category_id: await this.idForSlug("job_categories", input.categorySlug),
			status: STATUS_IN[input.status],
			vacancies: input.vacancies,
			summary: input.summary,
			employer_name: input.employer || null,
			employer_published: input.employerPublished,
			salary_text: input.salary || null,
			benefits: input.benefits,
			qualifications: input.qualifications,
			experience: input.experience,
			age_range: input.age || null,
			hours: input.hours,
			contract: input.contract,
			documents: input.documents,
			interview_details: input.interview,
			deadline: input.deadline || null,
			poster_path: input.posterUrl || null,
			published_at: input.status === "draft" ? null : (/* @__PURE__ */ new Date()).toISOString(),
			updated_by: actor?.id ?? null
		};
		const { data, error } = await (id ? this.db.from("jobs").update(row).eq("id", id) : this.db.from("jobs").insert({
			...row,
			created_by: actor?.id ?? null
		})).select(JOB_FIELDS).single();
		if (error) throw error;
		await this.audit(actor, id ? "job.update" : "job.create", "jobs", data.id, { status: input.status });
		return toJob(data);
	}
	async deleteJob(actor, id) {
		const { error } = await this.db.from("jobs").delete().eq("id", id);
		if (error) throw error;
		await this.audit(actor, "job.delete", "jobs", id);
	}
	async adminListNotices() {
		const { data, error } = await this.db.from("notices").select("*, countries(name,slug), jobs(slug, title, status, published_at, created_by, updated_by)").order("created_at", { ascending: false });
		if (error) throw error;
		return (data ?? []).map(toNotice);
	}
	async saveNotice(actor, input, id) {
		const row = {
			kind: NOTICE_IN[input.kind],
			attachment_path: input.attachmentUrl || null,
			title: input.title,
			body: input.body,
			country_id: await this.idForSlug("countries", input.countrySlug),
			job_id: await this.idForSlug("jobs", input.jobSlug),
			published_at: input.publish ? input.publishOn ? publicationTime(input.publishOn) : (/* @__PURE__ */ new Date()).toISOString() : null,
			expires_at: input.expiresAt ? publicationTime(input.expiresAt, true) : null,
			updated_by: actor?.id ?? null
		};
		if (row.expires_at && row.published_at && row.expires_at <= row.published_at) throw new Error("Expiry must follow publication.");
		const { data, error } = await (id ? this.db.from("notices").update(row).eq("id", id) : this.db.from("notices").insert({
			...row,
			created_by: actor?.id ?? null
		})).select("*, countries(name,slug), jobs(slug, title, status, published_at, created_by, updated_by)").single();
		if (error) throw error;
		await this.audit(actor, id ? "notice.update" : "notice.create", "notices", data.id);
		return toNotice(data);
	}
	async deleteNotice(actor, id) {
		const { error } = await this.db.from("notices").delete().eq("id", id);
		if (error) throw error;
		await this.audit(actor, "notice.delete", "notices", id);
	}
	async listApplications(stage) {
		let query = this.db.from("applications").select("*, countries(name), job_categories(name), jobs(slug, title)").order("created_at", { ascending: false });
		if (stage) query = query.eq("stage", stage);
		const { data, error } = await query;
		if (error) throw error;
		return (data ?? []).map(toApplication);
	}
	async getApplication(id) {
		const { data, error } = await this.db.from("applications").select("*, countries(name), job_categories(name), jobs(slug, title)").eq("id", id).maybeSingle();
		if (error) throw error;
		return data ? toApplication(data) : null;
	}
	async setApplicationStage(actor, id, stage, notes) {
		const patch = { stage };
		if (notes !== void 0) patch.internal_notes = notes;
		const { error } = await this.db.from("applications").update(patch).eq("id", id);
		if (error) throw error;
		await this.audit(actor, "application.stage", "applications", id, { stage });
	}
	async deleteApplication(actor, id) {
		const { data, error } = await this.db.from("applications").select("cv_path").eq("id", id).maybeSingle();
		if (error) throw error;
		if (!data) return;
		if (data.cv_path) {
			const { error: fileError } = await this.db.storage.from("cvs").remove([data.cv_path]);
			if (fileError) throw fileError;
		}
		const { error: rowError } = await this.db.from("applications").delete().eq("id", id);
		if (rowError) throw rowError;
		await this.audit(actor, "application.delete", "applications", id);
	}
	async cvDownloadUrl(id) {
		const { data } = await this.db.from("applications").select("cv_path").eq("id", id).maybeSingle();
		if (!data?.cv_path) return null;
		const { data: signed, error } = await this.db.storage.from("cvs").createSignedUrl(data.cv_path, 300, { download: true });
		if (error) throw error;
		return signed?.signedUrl ?? null;
	}
	async listEnquiries(handled) {
		let query = this.db.from("enquiries").select("*, countries(name), job_categories(name)").order("created_at", { ascending: false });
		if (handled !== void 0) query = query.eq("handled", handled);
		const { data, error } = await query;
		if (error) throw error;
		return (data ?? []).map(toEnquiry);
	}
	async setEnquiryHandled(actor, id, handled) {
		const { error } = await this.db.from("enquiries").update({
			handled,
			handled_by: actor?.id ?? null
		}).eq("id", id);
		if (error) throw error;
		await this.audit(actor, "enquiry.handled", "enquiries", id, { handled });
	}
	async deleteEnquiry(actor, id) {
		const { error } = await this.db.from("enquiries").delete().eq("id", id);
		if (error) throw error;
		await this.audit(actor, "enquiry.delete", "enquiries", id);
	}
	async adminListCourses() {
		const { data, error } = await this.db.from("training_courses").select("*").order("display_order");
		if (error) throw error;
		return (data ?? []).map(toCourse);
	}
	async saveCourse(actor, input, id) {
		const row = {
			slug: input.slug,
			title: input.title,
			description: input.description,
			skills: input.skills,
			eligibility: input.eligibility || null,
			duration: input.duration || null,
			location: input.location || null,
			schedule: input.schedule || null,
			next_intake: input.nextIntake || null,
			fees_text: input.fees || null,
			certificate: input.certificate || null,
			registration: input.registration || null,
			published: input.published,
			updated_by: actor?.id ?? null
		};
		const { data, error } = await (id ? this.db.from("training_courses").update(row).eq("id", id) : this.db.from("training_courses").insert(row)).select("*").single();
		if (error) throw error;
		await this.audit(actor, id ? "course.update" : "course.create", "training_courses", data.id);
		return toCourse(data);
	}
	async deleteCourse(actor, id) {
		const { error } = await this.db.from("training_courses").delete().eq("id", id);
		if (error) throw error;
		await this.audit(actor, "course.delete", "training_courses", id);
	}
	async adminListStories() {
		const { data, error } = await this.db.from("success_stories").select("*, countries(name,slug)").order("display_order");
		if (error) throw error;
		return (data ?? []).map((row) => ({
			...toStory(row),
			countrySlug: row.countries?.slug ?? "",
			consentNote: row.consent_note ?? "",
			published: Boolean(row.published),
			consentRecorded: Boolean(row.consent_recorded)
		}));
	}
	async saveStory(actor, input, id) {
		const row = {
			display_name: input.displayName,
			media_path: input.mediaUrl || null,
			country_id: await this.idForSlug("countries", input.countrySlug),
			occupation: input.occupation,
			story: input.story,
			consent_recorded: input.consentRecorded,
			consent_note: input.consentNote || null,
			published: input.published,
			updated_by: actor?.id ?? null
		};
		const { error } = id ? await this.db.from("success_stories").update(row).eq("id", id) : await this.db.from("success_stories").insert(row);
		if (error) throw error;
		await this.audit(actor, id ? "story.update" : "story.create", "success_stories", id ?? null);
	}
	async deleteStory(actor, id) {
		const { error } = await this.db.from("success_stories").delete().eq("id", id);
		if (error) throw error;
		await this.audit(actor, "story.delete", "success_stories", id);
	}
	async saveSettings(actor, input) {
		const { error } = await this.db.from("site_settings").upsert({
			key: "contact",
			value: input,
			updated_by: actor?.id ?? null,
			updated_at: (/* @__PURE__ */ new Date()).toISOString()
		});
		if (error) throw error;
		await this.audit(actor, "settings.update", "site_settings", "contact", {
			intake: input.intakeApproved === true,
			...input.retention ? { retention: input.retention } : {},
			consentVersion: consentVersion(input)
		});
	}
	async adminListMedia() {
		const { data, error } = await this.db.from("media_assets").select("*").order("created_at", { ascending: false });
		if (error) throw error;
		return (data ?? []).map((row) => ({
			id: row.id,
			category: row.category,
			url: row.file_path,
			...row.video_url?.startsWith("https://") ? { videoUrl: row.video_url } : {},
			alt: row.alt_text ?? "",
			...row.caption ? { caption: row.caption } : {},
			published: Boolean(row.published)
		}));
	}
	async saveMedia(actor, meta, file, id) {
		let filePath;
		if (file) {
			const safeName = file.name.replace(/[^\w.-]+/g, "_").slice(-80);
			const key = `${meta.category}/${Date.now()}-${safeName}`;
			const { error: uploadError } = await this.db.storage.from("media").upload(key, file.bytes, {
				contentType: file.type,
				upsert: false
			});
			if (uploadError) throw uploadError;
			const { data } = this.db.storage.from("media").getPublicUrl(key);
			filePath = data.publicUrl;
		}
		const row = {
			category: meta.category,
			alt_text: meta.alt,
			caption: meta.caption || null,
			video_url: meta.videoUrl || null,
			published: meta.published,
			uploaded_by: actor?.id ?? null
		};
		if (filePath) row.file_path = filePath;
		const { error } = id ? await this.db.from("media_assets").update(row).eq("id", id) : await this.db.from("media_assets").insert({
			...row,
			file_path: filePath ?? ""
		});
		if (error) throw error;
		await this.audit(actor, id ? "media.update" : "media.create", "media_assets", id ?? null);
	}
	async deleteMedia(actor, id) {
		const { error } = await this.db.from("media_assets").delete().eq("id", id);
		if (error) throw error;
		await this.audit(actor, "media.delete", "media_assets", id);
	}
	async adminListDestinations() {
		const { data, error } = await this.db.from("countries").select("*").order("display_order");
		if (error) throw error;
		return (data ?? []).map((row) => ({
			id: row.id,
			name: row.name,
			slug: row.slug,
			region: row.region ?? "",
			isTarget: Boolean(row.is_target),
			active: Boolean(row.active),
			trades: row.trades ?? []
		}));
	}
	async saveDestination(actor, input, id) {
		const row = {
			name: input.name,
			slug: input.slug,
			region: input.region,
			is_target: input.isTarget,
			active: input.active,
			trades: input.trades
		};
		const { error } = id ? await this.db.from("countries").update(row).eq("id", id) : await this.db.from("countries").insert(row);
		if (error) throw error;
		await this.audit(actor, id ? "country.update" : "country.create", "countries", id ?? null);
	}
	async deleteDestination(actor, id) {
		const { error } = await this.db.from("countries").delete().eq("id", id);
		if (error) throw error;
		await this.audit(actor, "country.delete", "countries", id);
	}
	async adminListTradeGroups() {
		const { data, error } = await this.db.from("job_categories").select("*").order("display_order");
		if (error) throw error;
		return (data ?? []).map((row) => ({
			id: row.id,
			name: row.name,
			slug: row.slug,
			roles: row.roles ?? []
		}));
	}
	async saveTradeGroup(actor, input, id) {
		const row = {
			name: input.name,
			slug: input.slug,
			roles: input.roles
		};
		const { error } = id ? await this.db.from("job_categories").update(row).eq("id", id) : await this.db.from("job_categories").insert(row);
		if (error) throw error;
		await this.audit(actor, id ? "trade.update" : "trade.create", "job_categories", id ?? null);
	}
	async deleteTradeGroup(actor, id) {
		const { error } = await this.db.from("job_categories").delete().eq("id", id);
		if (error) throw error;
		await this.audit(actor, "trade.delete", "job_categories", id);
	}
	async listStaff() {
		const { data, error } = await this.db.from("staff").select("id, full_name, role, active").order("full_name");
		if (error) throw error;
		return (data ?? []).map((row) => ({
			id: row.id,
			fullName: row.full_name,
			role: row.role,
			active: Boolean(row.active)
		}));
	}
	async getStaff(userId) {
		const { data, error } = await this.db.from("staff").select("id, full_name, role, active").eq("id", userId).maybeSingle();
		if (error) throw error;
		if (!data) return null;
		return {
			id: data.id,
			fullName: data.full_name,
			role: data.role,
			active: Boolean(data.active)
		};
	}
	async setStaffRole(actor, id, role, active) {
		const { error } = await this.db.from("staff").update({
			role,
			active
		}).eq("id", id);
		if (error) throw error;
		await this.audit(actor, "staff.role", "staff", id, {
			role,
			active
		});
	}
	async stats() {
		const count = async (table, build) => {
			const { count: n } = await build(this.db.from(table).select("*", {
				count: "exact",
				head: true
			}));
			return n ?? 0;
		};
		const nowIso = (/* @__PURE__ */ new Date()).toISOString();
		const [jobs, newApplications, unhandledEnquiries, liveNotices, unpublishedStories] = await Promise.all([
			this.listJobs({ includeClosed: false }),
			count("applications", (q) => q.eq("stage", "received")),
			count("enquiries", (q) => q.eq("handled", false)),
			count("notices", (q) => q.lte("published_at", nowIso).or(`expires_at.is.null,expires_at.gt.${nowIso}`)),
			count("success_stories", (q) => q.eq("published", false))
		]);
		return {
			openJobs: jobs.filter((j) => j.status === "open").length,
			closingSoon: jobs.filter((j) => j.status === "closing-soon").length,
			newApplications,
			unhandledEnquiries,
			liveNotices,
			unpublishedStories
		};
	}
};
/**
* Picks the store once per process: Supabase when it is configured, the
* in-memory development store otherwise. Nothing above this file needs to know
* which one it got.
*/
var instance;
function repository() {
	instance ??= hasDatabase ? new SupabaseRepository() : new MemoryRepository();
	return instance;
}
/**
* Starter content.
*
* `docs/backend/launch-content.sql` fills a new site with invented jobs,
* notices and courses so every page can be seen working before the office has
* its own. No member of staff wrote those rows, so they carry no author, and
* saving one in the dashboard makes it the office's own.
*
* Nobody should apply for, travel for or pay for a job that does not exist, so
* a row nobody has saved is shown only on the private Vercel address, and only
* until real applications open. It never appears on the company's own domain.
*/
function starterAllowed(hostname, settings) {
	return (hostname === "localhost" || hostname.endsWith(".vercel.app")) && !intakeApproved(settings);
}
async function withoutStarter(rows, hostname = new URL(getRequest().url).hostname) {
	if (!rows.some((row) => row.starter)) return rows;
	return starterAllowed(hostname, await repository().getSettings()) ? rows : rows.filter((row) => !row.starter);
}
/**
* robots.txt and sitemap.xml, generated rather than static.
*
* The sitemap has to name every live circular, and those come and go without a
* deploy, so it is built per request and cached for an hour at the edge.
*/
function escape(value) {
	return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function entry(origin, path, frequency) {
	return locales.map((locale) => {
		const lines = [`    <loc>${escape(siteUrl(origin, localePath(path, locale)))}</loc>`];
		for (const lang of [...locales, "x-default"]) {
			const href = siteUrl(origin, lang === "x-default" ? path : localePath(path, lang));
			lines.push("    <xhtml:link rel=\"alternate\" hreflang=\"" + lang + "\" href=\"" + escape(href) + "\"/>");
		}
		if (frequency) lines.push(`    <changefreq>${frequency}</changefreq>`);
		return `  <url>\n${lines.join("\n")}\n  </url>`;
	}).join("\n");
}
async function buildSitemap(origin) {
	const urls = publicPaths.map((path) => entry(origin, path, changeFrequency[path]));
	const repo = repository();
	const destinations = await repo.adminListDestinations();
	for (const country of destinations) if (isPublicDestination(country)) urls.push(entry(origin, "/countries/" + encodeURIComponent(country.slug)));
	const published = repo.persistent;
	const { hostname } = new URL(origin);
	if (published) {
		const sections = await Promise.allSettled([
			repo.listNotices().then((rows) => withoutStarter(rows, hostname)).then((rows) => rows.map((row) => "/notices/" + encodeURIComponent(row.id))),
			repo.listCourses().then((rows) => withoutStarter(rows, hostname)).then((rows) => rows.map((row) => "/training/" + encodeURIComponent(row.slug))),
			repo.listStories().then((rows) => rows.map((row) => "/success-stories/" + encodeURIComponent(row.id)))
		]);
		for (const section of sections) if (section.status === "fulfilled") for (const path of section.value) urls.push(entry(origin, path));
	}
	try {
		const jobs = published ? await withoutStarter(await repo.listJobs({ includeClosed: false }), hostname) : [];
		for (const job of jobs) urls.push(entry(origin, `/jobs/${job.slug}`, "daily"));
	} catch {}
	return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;
}
function buildRobots(origin) {
	return `User-agent: *
Allow: /

# The staff dashboard and the submission endpoints are not for crawlers.
Disallow: /admin
Disallow: /admin/

Sitemap: ${siteUrl(origin, "/sitemap.xml")}
`;
}
var serverEntryPromise;
async function getServerEntry() {
	if (!serverEntryPromise) serverEntryPromise = import("./server-DqHphtAI.mjs").then((m) => m.default ?? m);
	return serverEntryPromise;
}
async function normalizeCatastrophicSsrResponse(response) {
	if (response.status < 500) return response;
	if (!(response.headers.get("content-type") ?? "").includes("application/json")) return response;
	const body = await response.clone().text();
	if (!isH3SwallowedErrorBody(body)) return response;
	console.error(consumeLastCapturedError() ?? /* @__PURE__ */ new Error(`h3 swallowed SSR error: ${body}`));
	return new Response(renderErrorPage(), {
		status: 500,
		headers: { "content-type": "text/html; charset=utf-8" }
	});
}
function isH3SwallowedErrorBody(body) {
	try {
		const payload = JSON.parse(body);
		return payload.unhandled === true && payload.message === "HTTPError";
	} catch {
		return false;
	}
}
/**
* Headers for every page the server renders. Framing is refused only on the
* deployed site, because the Lovable editor previews the app inside a frame.
*/
function withSecurityHeaders(response, { hostname, pathname }) {
	const { headers } = response;
	if (hostname.endsWith(".vercel.app")) headers.set("X-Robots-Tag", "noindex, nofollow");
	headers.set("X-Content-Type-Options", "nosniff");
	headers.set("Referrer-Policy", pathname.startsWith("/admin") ? "no-referrer" : "strict-origin-when-cross-origin");
	headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=()");
	if (process.env["VERCEL"]) {
		headers.set("X-Frame-Options", "DENY");
		headers.set("Content-Security-Policy", "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'");
	}
	return response;
}
var server_default = { async fetch(request, env, ctx) {
	try {
		const url = new URL(request.url);
		const moved = oldSiteRedirect(url.pathname);
		if (moved) return new Response(null, {
			status: 301,
			headers: { location: moved }
		});
		if (isPublicEntry(url.pathname) && (request.method === "GET" || request.method === "HEAD")) {
			const lang = preferredLanguage(request.headers);
			if (lang !== "en") return new Response(null, {
				status: 302,
				headers: {
					location: localePath(url.pathname + url.search, lang),
					"cache-control": "private, no-store",
					Vary: "Cookie, Accept-Language, X-Vercel-IP-Country"
				}
			});
		}
		if (url.pathname === "/sitemap.xml") return new Response(await buildSitemap(url.origin), { headers: {
			"content-type": "application/xml; charset=utf-8",
			"cache-control": "public, max-age=3600"
		} });
		if (url.pathname === "/robots.txt") return new Response(buildRobots(url.origin), { headers: {
			"content-type": "text/plain; charset=utf-8",
			"cache-control": "public, max-age=86400"
		} });
		const result = await normalizeCatastrophicSsrResponse(await (await getServerEntry()).fetch(request, env, ctx));
		if (isPublicEntry(url.pathname) || url.pathname.startsWith("/admin") || url.pathname.startsWith("/_serverFn/")) result.headers.set("cache-control", "private, no-store");
		if (isPublicEntry(url.pathname)) result.headers.append("Vary", "Cookie, Accept-Language, X-Vercel-IP-Country");
		return withSecurityHeaders(result, url);
	} catch (error) {
		console.error(error);
		return new Response(renderErrorPage(), {
			status: 500,
			headers: { "content-type": "text/html; charset=utf-8" }
		});
	}
} };
//#endregion
export { ssr_exports as n, withoutStarter as r, repository as t };
