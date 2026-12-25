/**
 * Addresses from the previous WordPress site at mabdint.com.
 *
 * Search results, Facebook posts and saved links still point at them, so each
 * one leads to the closest page here instead of a "not found".
 */
const pages: Record<string, string> = {
  "about-us": "/about",
  "work-process": "/process",
  timeline: "/about",
  faq: "/process",
  "our-team-grid-1": "/team",
  "our-team-grid-2": "/team",
  "country-list": "/countries",
  "our-services": "/services",
  "services-pricing": "/services",
  "visa-list": "/services",
  "case-studies-list": "/about",
  "case-studies-list-2": "/about",
  "careers-grid": "/jobs",
  "blog-grid": "/notices",
  "contact-us": "/contact",
  "contact-us-2": "/contact",
  "make-appointment": "/contact",
  "privacy-policy": "/privacy",
};

export function oldSiteRedirect(pathname: string): string | null {
  const [first = "", second] = pathname.split("/").filter(Boolean);
  // The old site wrote "/Country/…" with a capital; this one uses "/countries".
  if (first === "Country" || first === "country")
    return second === "saudi-arabia" ? "/countries/saudi-arabia" : "/countries";
  if (first === "service") return "/services";
  return !second && Object.hasOwn(pages, first) ? pages[first]! : null;
}
