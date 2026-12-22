import type { JobStatus } from "./domain";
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

export function isPublicDestination(country: {
  active: boolean;
  isTarget?: boolean;
}) {
  return country.active && !country.isTarget;
}
