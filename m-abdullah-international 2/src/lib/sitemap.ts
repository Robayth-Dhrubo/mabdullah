/**
 * The public URL list, used by the sitemap and by the language switch.
 *
 * Kept here rather than derived from the route tree so that adding a page is a
 * deliberate act: a page nobody should find in search simply stays off it.
 */

export const publicPaths = [
  "/",
  "/about",
  "/team",
  "/achievements",
  "/services",
  "/countries",
  "/jobs",
  "/notices",
  "/training",
  "/success-stories",
  "/gallery",
  "/related-businesses",
  "/contact",
  "/apply",
  "/status",
  "/process",
  "/checklist",
  "/for-employers",
  "/request-manpower",
  "/ethical-recruitment",
  "/privacy",
] as const;

/** How often each page is worth re-crawling. */
export const changeFrequency: Record<string, string> = {
  "/": "weekly",
  "/jobs": "daily",
  "/notices": "daily",
  "/training": "monthly",
  "/success-stories": "monthly",
  "/gallery": "monthly",
};

export function siteUrl(origin: string, path: string): string {
  return origin.replace(/\/$/, "") + (path === "/" ? "" : path);
}
