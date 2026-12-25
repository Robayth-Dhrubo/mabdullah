import { a as enumType, c as objectType, l as stringType, n as booleanType, o as literalType, r as coerce, s as numberType, u as unionType } from "../_libs/zod.mjs";
import { c as serviceClient, s as hasDatabase } from "./supabase-DpMUKd9S.mjs";
import { i as getRequestIP$1 } from "./request-response-CVNQYC0A.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/schemas-CFX8wqBX.js
/** Check the container as well as the declared file type. This is not a malware scan. */
function validUpload(file, kind) {
	const { name, type, bytes } = file;
	const starts = (...signature) => signature.every((n, i) => bytes[i] === n);
	const text = (start, end) => new TextDecoder("latin1").decode(bytes.subarray(start, end));
	if (kind === "image") {
		if (type === "image/jpeg") return /\.jpe?g$/i.test(name) && starts(255, 216, 255);
		if (type === "image/png") return /\.png$/i.test(name) && starts(137, 80, 78, 71, 13, 10, 26, 10);
		return type === "image/webp" && /\.webp$/i.test(name) && text(0, 4) === "RIFF" && text(8, 12) === "WEBP";
	}
	if (type === "application/pdf") return /\.pdf$/i.test(name) && text(0, 5) === "%PDF-" && text(-1024).includes("%%EOF");
	if (type === "application/msword") return /\.doc$/i.test(name) && starts(208, 207, 17, 224, 161, 177, 26, 225);
	if (type !== "application/vnd.openxmlformats-officedocument.wordprocessingml.document" || !/\.docx$/i.test(name) || !starts(80, 75, 3, 4)) return false;
	const zip = text(0);
	return zip.includes("[Content_Types].xml") && zip.includes("word/document.xml") && !zip.includes("vbaProject.bin");
}
/**
* Spam protection for the public forms.
*
* Keyed by a hash of the submitter's address, never the address itself — there
* is no reason to keep a log of who visited. Backed by the database where one
* exists, so the limit holds across instances; by a per-instance map otherwise.
*/
var memory = /* @__PURE__ */ new Map();
async function hashed(value) {
	const bytes = new TextEncoder().encode(value);
	const digest = await crypto.subtle.digest("SHA-256", bytes);
	return [...new Uint8Array(digest)].slice(0, 12).map((b) => b.toString(16).padStart(2, "0")).join("");
}
var TooManyRequests = class extends Error {
	constructor(message) {
		super(message);
		this.name = "TooManyRequests";
	}
};
/**
* Allows `limit` submissions per `windowMinutes` for one form and one address.
* Throws TooManyRequests when the caller is over it.
*/
async function rateLimit(form, limit = 5, windowMinutes = 60) {
	let ip = "unknown";
	try {
		ip = getRequestIP$1({ xForwardedFor: true }) ?? "unknown";
	} catch {}
	const bucket = `${form}:${await hashed(ip)}`;
	const windowMs = windowMinutes * 60 * 1e3;
	const windowStart = Math.floor(Date.now() / windowMs) * windowMs;
	const message = "That is a lot of submissions in a short time. Please wait a little, or call the office.";
	if (!hasDatabase) {
		const entry = memory.get(bucket);
		if (!entry || entry.windowStart !== windowStart) {
			memory.set(bucket, {
				windowStart,
				hits: 1
			});
			return;
		}
		entry.hits += 1;
		if (entry.hits > limit) throw new TooManyRequests(message);
		return;
	}
	const db = serviceClient();
	const windowIso = new Date(windowStart).toISOString();
	const { data } = await db.from("rate_limits").select("hits").eq("bucket", bucket).eq("window_start", windowIso).maybeSingle();
	const hits = (data?.hits ?? 0) + 1;
	if (hits > limit) throw new TooManyRequests(message);
	await db.from("rate_limits").upsert({
		bucket,
		window_start: windowIso,
		hits
	}, { onConflict: "bucket,window_start" });
}
/**
* Validation, shared by the browser form and the server function behind it.
*
* One schema per operation, used in both places, so a rule can never be
* enforced in the browser and forgotten on the server.
*/
var trimmed = (max) => stringType().trim().max(max);
var requiredText = (label, max = 500) => trimmed(max).min(1, `${label} is required`);
/** Loose on purpose: candidates write numbers in several formats. */
var phone = trimmed(32).min(6, "Enter a phone number we can call").regex(/^[+\d][\d\s\-()]*$/, "Use digits, spaces, + and - only");
var optionalPhone = unionType([phone, literalType("")]).optional();
var email = trimmed(254).email("Enter a valid email address");
var optionalEmail = unionType([email, literalType("")]).optional();
/** Rejects a submission whose consent box was not ticked. */
var consent = literalType(true, { errorMap: () => ({ message: "We cannot process an application without this" }) });
var CV_MIME_TYPES = [
	"application/pdf",
	"application/msword",
	"application/vnd.openxmlformats-officedocument.wordprocessingml.document"
];
var applicationSchema = objectType({
	fullName: requiredText("Your full name", 120),
	phone,
	whatsapp: optionalPhone,
	email: optionalEmail,
	presentAddress: requiredText("Your present address", 400),
	countrySlug: trimmed(80).optional(),
	categorySlug: trimmed(80).optional(),
	/** Empty means a general registration rather than a specific circular. */
	jobSlug: trimmed(120).optional(),
	education: requiredText("Your educational qualifications", 1e3),
	experience: requiredText("Your work experience", 2e3),
	languages: trimmed(300).optional(),
	passportStatus: requiredText("Your passport status", 120),
	consent
});
var enquirySchema = objectType({
	consent,
	name: requiredText("Your name", 120),
	phone,
	email: optionalEmail,
	countrySlug: trimmed(80).optional(),
	categorySlug: trimmed(80).optional(),
	message: requiredText("A message", 2e3)
});
var manpowerRequestSchema = objectType({
	consent,
	company: requiredText("Your company name", 160),
	contactName: requiredText("A contact person", 120),
	position: trimmed(120).optional(),
	email,
	phone,
	countrySlug: trimmed(80).optional(),
	categorySlug: requiredText("A trade group", 80),
	headcount: coerce.number().int("Give a whole number").min(1, "At least one worker").max(1e4, "Call the office for a requirement this size"),
	timeline: requiredText("When you need them", 80),
	roles: requiredText("The roles and skills required", 2e3),
	terms: requiredText("Salary, benefits and contract terms", 2e3),
	message: trimmed(2e3).optional()
});
var statusLookupSchema = objectType({ reference: trimmed(40).min(6, "A reference number is at least six characters").transform((value) => value.toUpperCase()) });
var slug = trimmed(120).min(2, "A slug is required").regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Lowercase letters, numbers and hyphens");
var lines = stringType().max(4e3).transform((value) => value.split("\n").map((line) => line.trim()).filter(Boolean));
var approvedLink = unionType([literalType(""), stringType().trim().max(500).url().startsWith("https://", "Use a full https:// link.").refine((url) => {
	try {
		const parsed = new URL(url);
		return !parsed.username && !parsed.password && Boolean(parsed.hostname);
	} catch {
		return false;
	}
}, "Use a public link without login details.")]).optional();
var mediaInputSchema = objectType({
	category: enumType([
		"office",
		"management",
		"recruitment",
		"training_centre",
		"training_session",
		"events",
		"success"
	]),
	alt: requiredText("An image description", 300),
	caption: trimmed(600).optional(),
	videoUrl: approvedLink,
	published: booleanType()
});
var jobInputSchema = objectType({
	posterUrl: approvedLink,
	slug,
	title: requiredText("A job title", 200),
	countrySlug: requiredText("A destination", 80),
	categorySlug: requiredText("A trade", 80),
	status: enumType([
		"draft",
		"open",
		"closing-soon",
		"closed"
	]),
	vacancies: coerce.number().int().min(0).max(1e5),
	summary: requiredText("A short summary", 500),
	employer: trimmed(200).optional(),
	/** Unticked keeps the employer's name off the public circular. */
	employerPublished: booleanType().default(false),
	salary: trimmed(300).optional(),
	benefits: lines,
	qualifications: lines,
	experience: trimmed(500).default(""),
	age: trimmed(80).optional(),
	hours: trimmed(300).default(""),
	contract: trimmed(300).default(""),
	documents: lines,
	interview: trimmed(500).default(""),
	deadline: trimmed(40).optional()
});
var noticeInputSchema = objectType({
	attachmentUrl: approvedLink,
	kind: enumType([
		"Interview",
		"Recruitment update",
		"Deadline",
		"Training",
		"Office",
		"Candidate instruction",
		"Procedure change"
	]),
	title: requiredText("A notice title", 200),
	body: requiredText("The notice text", 4e3),
	countrySlug: trimmed(80).optional(),
	jobSlug: trimmed(120).optional(),
	publish: booleanType().default(true),
	publishOn: trimmed(10).optional(),
	expiresAt: trimmed(40).optional()
});
var courseInputSchema = objectType({
	slug,
	title: requiredText("A course title", 200),
	description: trimmed(2e3).default(""),
	skills: lines,
	eligibility: trimmed(500).optional(),
	duration: trimmed(120).optional(),
	location: trimmed(200).optional(),
	schedule: trimmed(300).optional(),
	nextIntake: trimmed(120).optional(),
	/** Left empty unless the company approved the figure for publication. */
	fees: trimmed(200).optional(),
	certificate: trimmed(200).optional(),
	registration: trimmed(500).optional(),
	published: booleanType().default(false)
});
var storyInputSchema = objectType({
	mediaUrl: approvedLink,
	displayName: requiredText("The name to display", 120),
	countrySlug: trimmed(80).optional(),
	occupation: trimmed(160).default(""),
	story: requiredText("The candidate's own words", 3e3),
	consentRecorded: booleanType().default(false),
	consentNote: trimmed(500).optional(),
	published: booleanType().default(false)
}).refine((value) => !value.published || value.consentRecorded, {
	path: ["published"],
	message: "A story cannot be published until consent is recorded"
});
var destinationInputSchema = objectType({
	name: requiredText("A country name", 120),
	slug,
	region: requiredText("A region", 80),
	isTarget: booleanType().default(false),
	active: booleanType().default(true),
	trades: lines
});
var tradeGroupInputSchema = objectType({
	name: requiredText("A trade group name", 120),
	slug,
	roles: lines
});
objectType({
	email,
	fullName: requiredText("A name", 120),
	role: enumType([
		"super_admin",
		"recruitment_officer",
		"content_editor",
		"translation_reviewer"
	]),
	active: booleanType().default(true)
});
var stageUpdateSchema = objectType({
	id: trimmed(64).min(1),
	stage: enumType([
		"received",
		"under_review",
		"shortlisted",
		"interview",
		"selected",
		"documentation",
		"ready_to_travel",
		"closed"
	]),
	internalNotes: trimmed(2e3).optional()
});
var loginSchema = objectType({
	email,
	password: stringType().min(8, "At least eight characters")
});
/** Office contact details, editable without a deploy. */
var settingsSchema = objectType({
	retention: trimmed(600).optional(),
	/** Days before the dashboard flags a record for removal. */
	retentionDays: numberType().int().min(1).max(3650).optional(),
	intakeApproved: booleanType().optional(),
	whatsapp: trimmed(32).optional(),
	openingHours: trimmed(300).optional(),
	mapsMain: approvedLink,
	mapsSecond: approvedLink,
	facebook: approvedLink,
	linkedin: approvedLink,
	youtube: approvedLink
});
//#endregion
export { tradeGroupInputSchema as _, destinationInputSchema as a, loginSchema as c, noticeInputSchema as d, rateLimit as f, storyInputSchema as g, statusLookupSchema as h, courseInputSchema as i, manpowerRequestSchema as l, stageUpdateSchema as m, TooManyRequests as n, enquirySchema as o, settingsSchema as p, applicationSchema as r, jobInputSchema as s, CV_MIME_TYPES as t, mediaInputSchema as u, validUpload as v };
