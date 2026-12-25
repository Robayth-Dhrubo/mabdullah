import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { i as isPublicDestination, r as intakeApproved } from "./publication-B9SLNLsO.mjs";
import { n as RESEND_API_KEY, t as OFFICE_NOTIFY_EMAIL } from "./supabase-DpMUKd9S.mjs";
import { n as countryImage } from "./countries-BesM0qr1.mjs";
import { r as withoutStarter, t as repository } from "./ssr.mjs";
import { i as dictionaryFor, r as createServerRpc } from "./translate-Nul50GFX.mjs";
import { f as rateLimit, h as statusLookupSchema, l as manpowerRequestSchema, n as TooManyRequests, o as enquirySchema, r as applicationSchema, t as CV_MIME_TYPES, v as validUpload } from "./schemas-CFX8wqBX.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/public-Bap-rgsJ.js
/**
* Tells the office that something arrived.
*
* Deliberately minimal: the notification says a submission exists and gives
* its reference. It never carries the CV or the candidate's details, because
* email is not a safe place for either.
*/
async function notifyOffice(subject, body) {
	if (!RESEND_API_KEY || !OFFICE_NOTIFY_EMAIL) return;
	try {
		const response = await fetch("https://api.resend.com/emails", {
			method: "POST",
			headers: {
				Authorization: `Bearer ${RESEND_API_KEY}`,
				"Content-Type": "application/json"
			},
			body: JSON.stringify({
				from: "M Abdullah International <noreply@mabdint.com>",
				to: OFFICE_NOTIFY_EMAIL,
				subject,
				text: body
			})
		});
		if (!response.ok) console.error("Office notification was refused:", response.status);
	} catch (error) {
		console.error("Office notification failed:", error);
	}
}
/**
* Server functions the public pages call.
*
* Everything here is reachable by anyone, so every one of them validates its
* input with the shared schema, and the three that write are rate-limited.
*/
function fieldErrors(error) {
	const issues = error.issues;
	if (!issues) return {};
	const out = {};
	for (const issue of issues) {
		const key = issue.path.join(".");
		if (key && !out[key]) out[key] = issue.message;
	}
	return out;
}
function failed(error) {
	if (error instanceof TooManyRequests) return {
		ok: false,
		message: error.message
	};
	if (error && typeof error === "object" && "issues" in error) return {
		ok: false,
		message: "Please check the highlighted fields.",
		fieldErrors: fieldErrors(error)
	};
	return {
		ok: false,
		message: "Something went wrong saving this. Please try again, or call the office."
	};
}
/** Pulls plain fields out of a FormData submission. */
function formValues(form) {
	const out = {};
	for (const [key, value] of form.entries()) if (typeof value === "string") out[key] = value;
	out["consent"] = form.get("consent") === "on" || form.get("consent") === "true";
	return out;
}
var getHomeUpdates_createServerFn_handler = createServerRpc({
	id: "91d8b6662d843724bf5b9dad1a215c8b4a7665c81f0a3a0f7348bfba94dba503",
	name: "getHomeUpdates",
	filename: "src/api/public.ts"
}, (opts) => getHomeUpdates.__executeServer(opts));
var getHomeUpdates = createServerFn({ method: "GET" }).handler(getHomeUpdates_createServerFn_handler, async () => {
	const [jobs, notices] = await Promise.all([repository().listJobs({ includeClosed: false }).then((rows) => withoutStarter(rows)), repository().listNotices().then((rows) => withoutStarter(rows))]);
	const seen = /* @__PURE__ */ new Set();
	return {
		jobs: jobs.flatMap(({ country, slug, title, category, status, vacancies, contract, img }) => {
			if (seen.has(country)) return [];
			seen.add(country);
			return [{
				country,
				slug,
				title,
				category,
				status,
				vacancies,
				contract,
				img
			}];
		}),
		notices: notices.slice(0, 3).map(({ id, title, kind }) => ({
			id,
			title,
			kind
		}))
	};
});
var getJobs_createServerFn_handler = createServerRpc({
	id: "8200c05e229d24de5bfa23cd753d66b151660b0a05d2aaf33d326bb923ebf23d",
	name: "getJobs",
	filename: "src/api/public.ts"
}, (opts) => getJobs.__executeServer(opts));
var getJobs = createServerFn({ method: "GET" }).validator((input) => input ?? {}).handler(getJobs_createServerFn_handler, async ({ data }) => withoutStarter(await repository().listJobs({ includeClosed: data.includeClosed ?? true })));
var getJobBySlug_createServerFn_handler = createServerRpc({
	id: "64e5d330c35ffc83c5741392ca1dff9174a86fa35761f7407f234e087d7a486b",
	name: "getJobBySlug",
	filename: "src/api/public.ts"
}, (opts) => getJobBySlug.__executeServer(opts));
var getJobBySlug = createServerFn({ method: "GET" }).validator((input) => input).handler(getJobBySlug_createServerFn_handler, async ({ data }) => {
	const job = await repository().getJob(data.slug);
	return job && ((await withoutStarter([job]))[0] ?? null);
});
var getNotices_createServerFn_handler = createServerRpc({
	id: "84e965271dabb61756bd05f575351e1ad212790060464a81125b1dc9e164781b",
	name: "getNotices",
	filename: "src/api/public.ts"
}, (opts) => getNotices.__executeServer(opts));
var getNotices = createServerFn({ method: "GET" }).handler(getNotices_createServerFn_handler, async () => withoutStarter(await repository().listNotices()));
var getCourses_createServerFn_handler = createServerRpc({
	id: "2440916c7b9667d60d481d90ecca75f101b123df114d051001ffe39f2eb43026",
	name: "getCourses",
	filename: "src/api/public.ts"
}, (opts) => getCourses.__executeServer(opts));
var getCourses = createServerFn({ method: "GET" }).handler(getCourses_createServerFn_handler, async () => withoutStarter(await repository().listCourses()));
var getStories_createServerFn_handler = createServerRpc({
	id: "18939f5ddd61b4909f0204609b5112d96d2176fac070c2103fc0f5fc00f8bb19",
	name: "getStories",
	filename: "src/api/public.ts"
}, (opts) => getStories.__executeServer(opts));
var getStories = createServerFn({ method: "GET" }).handler(getStories_createServerFn_handler, async () => repository().listStories());
var getGallery_createServerFn_handler = createServerRpc({
	id: "f5a93a8b500aa61782782d253c049fd6af77cb60a77277d5b1ef30120cc1dd5e",
	name: "getGallery",
	filename: "src/api/public.ts"
}, (opts) => getGallery.__executeServer(opts));
var getGallery = createServerFn({ method: "GET" }).handler(getGallery_createServerFn_handler, async () => repository().listMedia());
async function publicDestinations() {
	return (await repository().adminListDestinations()).filter(isPublicDestination).map((c) => ({
		...c,
		region: c.region === "Target market" ? "" : c.region,
		img: countryImage(c.slug)
	}));
}
var getDestinations_createServerFn_handler = createServerRpc({
	id: "8b0e3bcba4074e57fcfb9b52d75c98259542baeef50d6c62c29185277cc7fea1",
	name: "getDestinations",
	filename: "src/api/public.ts"
}, (opts) => getDestinations.__executeServer(opts));
var getDestinations = createServerFn({ method: "GET" }).handler(getDestinations_createServerFn_handler, () => publicDestinations());
var getSiteSettings_createServerFn_handler = createServerRpc({
	id: "c819f55012faf4e2cc434e453344c512c26537b22de425225e2b1085fe3f76d1",
	name: "getSiteSettings",
	filename: "src/api/public.ts"
}, (opts) => getSiteSettings.__executeServer(opts));
var getSiteSettings = createServerFn({ method: "GET" }).handler(getSiteSettings_createServerFn_handler, async () => {
	const [settings, destinations, trades, copy] = await Promise.all([
		repository().getSettings(),
		publicDestinations(),
		repository().adminListTradeGroups(),
		dictionaryFor("en")
	]);
	return {
		...settings,
		copy,
		destinations,
		trades,
		intakeEnabled: await intakeAvailable(settings)
	};
});
async function intakeAvailable(settings) {
	if (!repository().persistent) return false;
	return intakeApproved(settings ?? await repository().getSettings());
}
var intakeUnavailable = {
	ok: false,
	message: "Online submissions are temporarily unavailable. Please call the office."
};
var submitApplication_createServerFn_handler = createServerRpc({
	id: "f50eceeee3f1d1f196f4c6bf9e48d98caba525abe237f5d9210b7576123d4c23",
	name: "submitApplication",
	filename: "src/api/public.ts"
}, (opts) => submitApplication.__executeServer(opts));
var submitApplication = createServerFn({ method: "POST" }).validator((form) => form).handler(submitApplication_createServerFn_handler, async ({ data: form }) => {
	try {
		if (!await intakeAvailable()) return intakeUnavailable;
		await rateLimit("application", 5, 60);
		const input = applicationSchema.parse(formValues(form));
		if (input.jobSlug) {
			const job = await repository().getJob(input.jobSlug);
			if (!job || job.status !== "open" && job.status !== "closing-soon") return {
				ok: false,
				message: "That circular is no longer accepting applications. Select an open circular or register generally.",
				fieldErrors: { jobSlug: "Select an open circular" }
			};
		}
		const file = form.get("cv");
		let cv = null;
		if (!(file instanceof File) || !file.size) return {
			ok: false,
			message: "Select a CV to upload.",
			fieldErrors: { cv: "A document is required" }
		};
		if (file instanceof File && file.size > 0) {
			if (file.size > 4194304) return {
				ok: false,
				message: "That CV is larger than 4 MB. Please send a smaller file.",
				fieldErrors: { cv: "Up to 4 MB" }
			};
			if (!CV_MIME_TYPES.includes(file.type)) return {
				ok: false,
				message: "Please upload your CV as a PDF or a Word document.",
				fieldErrors: { cv: "PDF or Word only" }
			};
			cv = {
				name: file.name,
				type: file.type,
				size: file.size,
				bytes: new Uint8Array(await file.arrayBuffer())
			};
		}
		if (cv && !validUpload(cv, "cv")) return {
			ok: false,
			message: "The document does not match its file type. Export a new PDF or Word file.",
			fieldErrors: { cv: "Invalid document" }
		};
		const { reference } = await repository().createApplication(input, cv);
		await notifyOffice(`New application ${reference}`, `A candidate has applied. Reference ${reference}. Open the dashboard to review it — this message deliberately carries no personal details.`);
		return {
			ok: true,
			reference
		};
	} catch (error) {
		return failed(error);
	}
});
var submitEnquiry_createServerFn_handler = createServerRpc({
	id: "32b9ae1f4a4725e0fcb6192abe9fcfa3ea3822e8d0d631716eeecd219c870e5d",
	name: "submitEnquiry",
	filename: "src/api/public.ts"
}, (opts) => submitEnquiry.__executeServer(opts));
var submitEnquiry = createServerFn({ method: "POST" }).validator((input) => input).handler(submitEnquiry_createServerFn_handler, async ({ data }) => {
	try {
		if (!await intakeAvailable()) return intakeUnavailable;
		await rateLimit("enquiry", 8, 60);
		const input = enquirySchema.parse(data);
		await repository().createEnquiry("candidate", input);
		await notifyOffice("New website enquiry", "An enquiry arrived through the contact form. Open the dashboard to read it.");
		return { ok: true };
	} catch (error) {
		return failed(error);
	}
});
var submitManpowerRequest_createServerFn_handler = createServerRpc({
	id: "20d35c846d125ef03081c2586e22f6619222730582056cf8ab6b96a2636fe709",
	name: "submitManpowerRequest",
	filename: "src/api/public.ts"
}, (opts) => submitManpowerRequest.__executeServer(opts));
var submitManpowerRequest = createServerFn({ method: "POST" }).validator((input) => input).handler(submitManpowerRequest_createServerFn_handler, async ({ data }) => {
	try {
		if (!await intakeAvailable()) return intakeUnavailable;
		await rateLimit("manpower", 8, 60);
		const input = manpowerRequestSchema.parse(data);
		await repository().createEnquiry("employer", input);
		await notifyOffice(`Manpower requirement from ${input.company}`, "An employer has sent a requirement. Open the dashboard to read it.");
		return { ok: true };
	} catch (error) {
		return failed(error);
	}
});
var lookupStatus_createServerFn_handler = createServerRpc({
	id: "4f448ba3a0da3f89870ffca3728b9c4bc2077fe021fbc471b8f5d0a67086a4e3",
	name: "lookupStatus",
	filename: "src/api/public.ts"
}, (opts) => lookupStatus.__executeServer(opts));
var lookupStatus = createServerFn({ method: "POST" }).validator((input) => input).handler(lookupStatus_createServerFn_handler, async ({ data }) => {
	try {
		await rateLimit("status", 10, 15);
		const { reference } = statusLookupSchema.parse(data);
		const result = await repository().lookupApplication(reference);
		if (!result) return {
			found: false,
			message: "We could not find that reference number. Check it against the confirmation you were given, or call the office."
		};
		return {
			found: true,
			...result
		};
	} catch (error) {
		if (error instanceof TooManyRequests) return {
			found: false,
			message: error.message
		};
		return {
			found: false,
			message: "Enter the reference number exactly as it was given to you."
		};
	}
});
//#endregion
export { getCourses_createServerFn_handler, getDestinations_createServerFn_handler, getGallery_createServerFn_handler, getHomeUpdates_createServerFn_handler, getJobBySlug_createServerFn_handler, getJobs_createServerFn_handler, getNotices_createServerFn_handler, getSiteSettings_createServerFn_handler, getStories_createServerFn_handler, lookupStatus_createServerFn_handler, submitApplication_createServerFn_handler, submitEnquiry_createServerFn_handler, submitManpowerRequest_createServerFn_handler };
