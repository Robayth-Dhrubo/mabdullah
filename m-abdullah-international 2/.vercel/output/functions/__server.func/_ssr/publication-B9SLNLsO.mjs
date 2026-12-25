import { t as NOTICE_VERSION } from "./domain-94hlOmFx.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/publication-B9SLNLsO.js
function publicStatus(status, deadline, now = /* @__PURE__ */ new Date()) {
	if (status === "draft" || status === "closed" || !deadline) return status;
	const end = Date.parse(deadline + "T23:59:59.999+06:00");
	if (!Number.isFinite(end) || now.getTime() > end) return "closed";
	return end - now.getTime() < 2592e5 ? "closing-soon" : status;
}
function officeDate(iso, end = false) {
	if (!iso) return "";
	const at = Date.parse(iso) + (end ? -1 : 0) + 216e5;
	return Number.isFinite(at) ? new Date(at).toISOString().slice(0, 10) : "";
}
function publicationTime(day, end = false) {
	const at = Date.parse(day + "T00:00:00+06:00");
	if (!Number.isFinite(at) || officeDate(new Date(at).toISOString()) !== day) throw new Error("Choose a valid calendar date.");
	return new Date(at + (end ? 864e5 : 0)).toISOString();
}
function intakeApproved(settings) {
	return settings.intakeApproved === true && Boolean(settings.retention?.trim());
}
/**
* What a candidate agreed to, stored with each submission.
*
* The office sets the retention terms in the dashboard, so a fixed version
* would go stale the moment they change. The suffix identifies the exact terms
* shown; the audit history keeps the matching wording.
*/
function consentVersion(settings) {
	if (!intakeApproved(settings)) return NOTICE_VERSION + "-draft";
	let hash = 2166136261;
	for (const char of settings.retention.trim()) hash = Math.imul(hash ^ char.codePointAt(0), 16777619) >>> 0;
	return NOTICE_VERSION + "-" + hash.toString(16).padStart(8, "0");
}
/** True once a record is older than the review period. One day until it is set. */
function dueForReview(receivedAt, retentionDays = 1, now = Date.now()) {
	return now - Date.parse(receivedAt) >= retentionDays * 864e5;
}
function isPublicDestination(country) {
	return country.active && !country.isTarget;
}
//#endregion
export { officeDate as a, isPublicDestination as i, dueForReview as n, publicStatus as o, intakeApproved as r, publicationTime as s, consentVersion as t };
