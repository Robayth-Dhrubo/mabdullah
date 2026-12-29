import type { SettingsInput } from "./schemas";
/**
 * Contact details, from page 20 of the company profile, the company's own
 * website and its BAIRA member record.
 *
 * `confirmed: false` marks a detail the company has flagged for confirmation
 * before launch. The pages show those with a caveat rather than hiding them.
 */

export type Office = {
  label: string;
  address: string;
  /** Which of the two map links in the settings belongs to this office. */
  map: "mapsMain" | "mapsSecond";
};

/**
 * Purana Paltan comes first: it is the address on the company's BAIRA record,
 * its previous website and every recruitment post it published in 2026. The
 * company profile lists both without saying which is the main one.
 */
export const offices: Office[] = [
  {
    label: "Purana Paltan office",
    address:
      "Paramount Heights, Room No. 2B, 65/2/1, Box Culvert Road, Purana Paltan, Dhaka-1000",
    map: "mapsSecond",
  },
  {
    label: "Fakirapool office",
    address:
      "205/5, Al Bashir Plaza, 5th Floor, Culvert Road, Fakirapool, Motijheel, Dhaka-1000",
    map: "mapsMain",
  },
];

export type Phone = {
  number: string;
  /** Where the line rings. */
  place: string;
  kind: "mobile" | "telephone";
};

/**
 * The first one is at the top of every page and behind every "Call" button.
 * The company chose it, and the three hotlines, in December 2026.
 */
export const phones: Phone[] = [
  { number: "+880 1735-631000", place: "Dhaka office", kind: "mobile" },
  { number: "+880 1319-886688", place: "Hotline", kind: "mobile" },
  { number: "+880 1340-004796", place: "Hotline", kind: "mobile" },
  { number: "+88 02 4712 2449", place: "Hotline", kind: "telephone" },
  { number: "+880 1840-050041", place: "Bangladesh", kind: "mobile" },
  { number: "+966 501 871 099", place: "Saudi Arabia", kind: "mobile" },
  { number: "+966 558 703 427", place: "Saudi Arabia", kind: "mobile" },
];

export const emails = [
  {
    address: "mabdullahrl2205@gmail.com",
    label: "Recruitment enquiries",
  },
  {
    address: "mabdullah.i22222@gmail.com",
    label: "General enquiries",
  },
  {
    address: "fastfly789@gmail.com",
    label: "Fast Fly, travel and ticketing",
  },
];

/** Details the company said it would confirm before launch. */
export const pendingDetails = [
  "WhatsApp number",
  "What each telephone line is for",
  "Opening hours",
  "Google Maps links for both offices",
  "Official social media accounts",
];

export const countryOfInterestPrompt = "Country of interest";

/** Keep the published profile as the fallback until the first office edit. */
export function officeDirectory({
  directory,
}: Pick<SettingsInput, "directory">) {
  // Numbers saved for a shorter list would land on the wrong lines.
  const saved =
    directory?.phones?.length === phones.length ? directory.phones : [];
  return {
    phones: phones.map((p, i) => ({
      ...p,
      number: saved[i] || p.number,
    })),
    emails: emails.map((e, i) => ({
      ...e,
      address: directory?.emails?.[i] || e.address,
    })),
    offices: offices.map((o, i) => ({
      ...o,
      address: directory?.addresses?.[i] || o.address,
    })),
  };
}
