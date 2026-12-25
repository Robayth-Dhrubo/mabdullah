import { NOTICE_VERSION, type JobStatus } from "./domain";
import type { SettingsInput } from "./schemas";

export function publicStatus(
  status: JobStatus,
  deadline?: string | null,
  now = new Date(),
): JobStatus {
  if (status === "draft" || status === "closed" || !deadline) return status;
  // A date on the circular is inclusive, in the Dhaka office's time zone.
  const end = Date.parse(deadline + "T23:59:59.999+06:00");
  if (!Number.isFinite(end) || now.getTime() > end) return "closed";
  return end - now.getTime() < 72 * 3600000 ? "closing-soon" : status;
}
export function officeDate(iso: string | null, end = false) {
  if (!iso) return "";
  const at = Date.parse(iso) + (end ? -1 : 0) + 6 * 3600000;
  return Number.isFinite(at) ? new Date(at).toISOString().slice(0, 10) : "";
}
export function publicationTime(day: string, end = false) {
  const at = Date.parse(day + "T00:00:00+06:00");
  if (!Number.isFinite(at) || officeDate(new Date(at).toISOString()) !== day)
    throw new Error("Choose a valid calendar date.");
  return new Date(at + (end ? 86400000 : 0)).toISOString();
}
export function intakeApproved(settings: SettingsInput) {
  return (
    settings.intakeApproved === true && Boolean(settings.retention?.trim())
  );
}

/**
 * What a candidate agreed to, stored with each submission.
 *
 * The office sets the retention terms in the dashboard, so a fixed version
 * would go stale the moment they change. The suffix identifies the exact terms
 * shown; the audit history keeps the matching wording.
 */
export function consentVersion(settings: SettingsInput) {
  if (!intakeApproved(settings)) return NOTICE_VERSION + "-draft";
  let hash = 0x811c9dc5;
  for (const char of settings.retention!.trim())
    hash = Math.imul(hash ^ char.codePointAt(0)!, 0x01000193) >>> 0;
  return NOTICE_VERSION + "-" + hash.toString(16).padStart(8, "0");
}

/** True once a record is older than the review period. One day until it is set. */
export function dueForReview(
  receivedAt: string,
  retentionDays = 1,
  now = Date.now(),
) {
  return now - Date.parse(receivedAt) >= retentionDays * 86400000;
}

export function isPublicDestination(country: {
  active: boolean;
  isTarget?: boolean;
}) {
  return country.active && !country.isTarget;
}
