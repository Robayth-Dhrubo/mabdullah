import { localePath, locales } from "@/lib/language";
/**
 * robots.txt and sitemap.xml, generated rather than static.
 *
 * The sitemap has to name every live circular, and those come and go without a
 * deploy, so it is built per request and cached for an hour at the edge.
 */

import { isPublicDestination } from "@/lib/publication";
import { publicPaths, changeFrequency, siteUrl } from "@/lib/sitemap";

import { repository } from "./db";
import { withoutStarter } from "./starter";

function escape(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function entry(origin: string, path: string, frequency?: string): string {
  return locales
    .map((locale) => {
      const lines = [
        `    <loc>${escape(siteUrl(origin, localePath(path, locale)))}</loc>`,
      ];
      for (const lang of [...locales, "x-default"] as const) {
        const href = siteUrl(
          origin,
          lang === "x-default" ? path : localePath(path, lang),
        );
        lines.push(
          '    <xhtml:link rel="alternate" hreflang="' +
            lang +
            '" href="' +
            escape(href) +
            '"/>',
        );
      }
      if (frequency) lines.push(`    <changefreq>${frequency}</changefreq>`);
      return `  <url>\n${lines.join("\n")}\n  </url>`;
    })
    .join("\n");
}

export async function buildSitemap(origin: string): Promise<string> {
  const urls = publicPaths.map((path) =>
    entry(origin, path, changeFrequency[path]),
  );

  const repo = repository();
  const destinations = await repo.adminListDestinations();
  for (const country of destinations) {
    if (isPublicDestination(country))
      urls.push(
        entry(origin, "/countries/" + encodeURIComponent(country.slug)),
      );
  }
  const published = repo.persistent;
  const { hostname } = new URL(origin);
  if (published) {
    const sections = await Promise.allSettled([
      repo
        .listNotices()
        .then((rows) => withoutStarter(rows, hostname))
        .then((rows) =>
          rows.map((row) => "/notices/" + encodeURIComponent(row.id)),
        ),
      repo
        .listCourses()
        .then((rows) => withoutStarter(rows, hostname))
        .then((rows) =>
          rows.map((row) => "/training/" + encodeURIComponent(row.slug)),
        ),
      repo
        .listStories()
        .then((rows) =>
          rows.map((row) => "/success-stories/" + encodeURIComponent(row.id)),
        ),
    ]);
    for (const section of sections) {
      if (section.status === "fulfilled") {
        for (const path of section.value) urls.push(entry(origin, path));
      }
    }
  }
  // Closed circulars stay out: a candidate who finds one through search and
  // travels to the office for it has been wasted.
  try {
    const jobs = published
      ? await withoutStarter(
          await repo.listJobs({ includeClosed: false }),
          hostname,
        )
      : [];
    for (const job of jobs) {
      urls.push(entry(origin, `/jobs/${job.slug}`, "daily"));
    }
  } catch {
    // A database that is briefly unreachable should not break the sitemap.
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;
}

export function buildRobots(origin: string): string {
  return `User-agent: *
Allow: /

# The staff dashboard and the submission endpoints are not for crawlers.
Disallow: /admin
Disallow: /admin/

Sitemap: ${siteUrl(origin, "/sitemap.xml")}
`;
}
