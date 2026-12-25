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
import { remembered } from "./fresh";

const requestHost = () => new URL(getRequest().url).hostname;

export function starterAllowed(hostname: string, settings: SettingsInput) {
  const isPrivate =
    hostname === "localhost" || hostname.endsWith(".vercel.app");
  return isPrivate && !intakeApproved(settings);
}

export async function withoutStarter<T extends { starter?: boolean }>(
  rows: T[],
  hostname = requestHost(),
): Promise<T[]> {
  if (!rows.some((row) => row.starter)) return rows;
  const settings = await remembered("settings", () =>
    repository().getSettings(),
  );
  return starterAllowed(hostname, settings)
    ? rows
    : rows.filter((row) => !row.starter);
}

/** People travel on the strength of opening hours, so invented ones stay private too. */
export function withoutStarterHours(
  { starter, ...settings }: SettingsInput & { starter?: boolean },
  hostname = requestHost(),
): SettingsInput {
  if (!starter || starterAllowed(hostname, settings)) return settings;
  const { openingHours: _unconfirmed, ...confirmed } = settings;
  return confirmed;
}
