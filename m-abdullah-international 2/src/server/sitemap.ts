/**
 * robots.txt and sitemap.xml, generated rather than static.
 *
 * The sitemap has to name every live circular, and those come and go without a
 * deploy, so it is built per request and cached for an hour at the edge.
 */

import { publicPaths, changeFrequency, siteUrl } from "@/lib/sitemap";

import { repository } from "./db";

function escape(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function entry(origin: string, path: string, frequency?: string): string {
  const lines = [
    `    <loc>${escape(siteUrl(origin, path))}</loc>`,
    // Both languages are the same page to a crawler; hreflang says which is which.
    `    <xhtml:link rel="alternate" hreflang="en" href="${escape(siteUrl(origin, path))}"/>`,
    `    <xhtml:link rel="alternate" hreflang="bn" href="${escape(siteUrl(origin, "/bn" + (path === "/" ? "" : path)))}"/>`,
  ];
  if (frequency) lines.push(`    <changefreq>${frequency}</changefreq>`);
  return `  <url>\n${lines.join("\n")}\n  </url>`;
}

export async function buildSitemap(origin: string): Promise<string> {
  const urls = publicPaths.map((path) =>
    entry(origin, path, changeFrequency[path]),
  );

  // Closed circulars stay out: a candidate who finds one through search and
  // travels to the office for it has been wasted.
  try {
    const jobs = await repository().listJobs({ includeClosed: false });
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
