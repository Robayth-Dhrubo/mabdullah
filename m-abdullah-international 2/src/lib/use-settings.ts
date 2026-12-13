import { useLoaderData } from "@tanstack/react-router";

import type { getSiteSettings } from "@/api/public";
import type { SettingsInput } from "@/lib/schemas";

/**
 * Office details the dashboard controls. Loaded once at the root, so any
 * component can read them without fetching again.
 */
export function useSiteSettings(): Awaited<ReturnType<typeof getSiteSettings>> {
  return useLoaderData({ from: "__root__" });
}
/** A wa.me link, or null when no number has been confirmed yet. */
export function whatsappLink(settings: SettingsInput): string | null {
  const digits = settings.whatsapp?.replace(/[^\d]/g, "");
  return digits && digits.length >= 8 ? `https://wa.me/${digits}` : null;
}
