/**
 * Every English string the site can translate.
 *
 * Collected from the content modules rather than listed by hand, so a new
 * paragraph in a content file becomes translatable without anyone remembering
 * to register it. The shell strings — navigation, buttons, form labels — are
 * listed explicitly because they live inside components.
 */

import { relatedBusinesses } from "@/lib/businesses";
import {
  credentials,
  departments,
  leadership,
  mission,
  profile,
  story,
  strengths,
  values,
  vision,
} from "@/lib/company";
import { emails, offices, pendingDetails, phones } from "@/lib/contact";
import { continents, countries } from "@/lib/countries";
import { commitments, demandSteps, qualities, reasons } from "@/lib/employers";
import { awaitedMedia, galleryCategories, storyFields } from "@/lib/media";
import { checklist, faqs, steps } from "@/lib/process";
import { services, workerCategories } from "@/lib/services";
import { footerColumns, mainMenu } from "@/lib/site-nav";
import { centre, coursePromise, tradeAreas } from "@/lib/training";

/** Keys whose values are identifiers or addresses, never prose. */
const SKIP_KEYS = new Set([
  "id",
  "slug",
  "to",
  "href",
  "url",
  "img",
  "image",
  "photo",
  "code",
  "map",
  "email",
  "address",
  "number",
  "phone",
  "licence",
  "countrySlug",
]);

function collect(value: unknown, into: Set<string>): void {
  if (typeof value === "string") {
    const text = value.trim();
    if (text.length > 1) into.add(text);
    return;
  }
  if (Array.isArray(value)) {
    for (const item of value) collect(item, into);
    return;
  }
  if (value && typeof value === "object") {
    for (const [key, item] of Object.entries(value)) {
      if (!SKIP_KEYS.has(key)) collect(item, into);
    }
  }
}

/** Shell text, which lives in components rather than in a content module. */
export const uiStrings = [
  "Submit your CV",
  "Call the office",
  "WhatsApp us",
  "For employers",
  "Menu",
  "Close",
  "Home",
  "Open",
  "Closing soon",
  "Closed",
  "Draft",
  "View circular",
  "All job circulars",
  "Current job circulars",
  "Apply with your CV",
  "Register your CV",
  "Send enquiry",
  "Send requirement",
  "Check status",
  "Checking…",
  "Sending…",
  "Clear filters",
  "Destination",
  "Trade",
  "All",
  "vacancies",
  "Full name",
  "Phone number",
  "WhatsApp number",
  "Email address",
  "Present address",
  "Message",
  "Country of interest",
  "Job category",
  "Preferred destination",
  "Preferred job category",
  "Educational qualifications",
  "Work experience",
  "Language skills",
  "Passport status",
  "Upload your CV",
  "Submit application",
  "Reference number",
  "Office addresses",
  "Contact the office",
  "Recruitment process & FAQs",
  "Interview announcements",
  "Open in Google Maps",
  "Message us on WhatsApp",
  "The role",
  "Compensation and terms",
  "Who can apply",
  "Documents to bring",
  "Other open circulars",
  "Check before you pay",
  "Salary",
  "Working hours",
  "Contract",
  "Experience",
  "Age",
  "Interview",
  "Closing date",
  "Published",
  "Ask the office",
  "Stated on the live circular",
] as const;

/** Everything the site can show, for the translation screen to work through. */
export function translatableStrings(): string[] {
  const found = new Set<string>(uiStrings);
  collect(
    [
      services,
      workerCategories,
      countries,
      continents,
      story,
      profile,
      vision,
      mission,
      values,
      strengths,
      credentials,
      leadership,
      departments,
      steps,
      faqs,
      checklist,
      centre,
      tradeAreas,
      coursePromise,
      reasons,
      qualities,
      demandSteps,
      commitments,
      relatedBusinesses,
      galleryCategories,
      awaitedMedia,
      storyFields,
      offices,
      phones,
      emails,
      pendingDetails,
      mainMenu,
      footerColumns,
    ],
    found,
  );
  return [...found];
}
