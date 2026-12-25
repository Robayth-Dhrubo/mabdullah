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

import { getRequest } from "@tanstack/react-start/server";

import { intakeApproved } from "@/lib/publication";
import type { SettingsInput } from "@/lib/schemas";

import { repository } from "./db";

export function starterAllowed(hostname: string, settings: SettingsInput) {
  const isPrivate =
    hostname === "localhost" || hostname.endsWith(".vercel.app");
  return isPrivate && !intakeApproved(settings);
}

export async function withoutStarter<T extends { starter?: boolean }>(
  rows: T[],
  hostname = new URL(getRequest().url).hostname,
): Promise<T[]> {
  if (!rows.some((row) => row.starter)) return rows;
  return starterAllowed(hostname, await repository().getSettings())
    ? rows
    : rows.filter((row) => !row.starter);
}
