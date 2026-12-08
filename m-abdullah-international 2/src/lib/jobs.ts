/**
 * Job circulars.
 *
 * SAMPLE DATA. The company has not supplied live circulars yet, so these three
 * exist to prove the list, the filters and the detail page. Every page that
 * renders them says so on screen.
 *
 * The shape follows the circular fields in the architecture plan, so the
 * backend slice replaces `jobs` with a fetch and changes nothing else.
 */

import saudi from "@/assets/country-saudi.jpg";
import qatar from "@/assets/country-qatar.jpg";
import uae from "@/assets/country-uae.jpg";

import type { JobStatus } from "@/lib/domain";

export type { JobStatus };

export type Job = {
  slug: string;
  title: string;
  country: string;
  category: string;
  status: JobStatus;
  vacancies: number;
  /** Published only where the employer has approved it. */
  employer?: string;
  salary?: string;
  benefits: string[];
  qualifications: string[];
  experience: string;
  age?: string;
  hours: string;
  contract: string;
  documents: string[];
  interview: string;
  deadline: string;
  publishedOn: string;
  summary: string;
  img: string;
};

/** True while the list below is placeholder content. */
export const jobsAreSample = true;

export const jobs: Job[] = [
  {
    slug: "construction-mason-carpenter-saudi-arabia",
    title: "Masons and carpenters — building project",
    country: "Saudi Arabia",
    category: "Construction",
    status: "open",
    vacancies: 40,
    salary: "Stated in the circular once the employer approves publication",
    benefits: [
      "Accommodation provided by the employer",
      "Transport to and from site",
      "Overtime paid at the contractual rate",
      "Annual leave and return ticket per contract",
    ],
    qualifications: [
      "Trade certificate or demonstrable trade skill",
      "Able to read basic measurements and drawings",
    ],
    experience: "Two years or more in the trade",
    age: "22 to 45 years",
    hours: "8 hours a day, 6 days a week, overtime as offered",
    contract: "2 years, renewable by agreement",
    documents: [
      "Valid passport",
      "Trade certificate, where held",
      "Medical fitness certificate",
      "Passport-size photographs",
    ],
    interview: "Trade test and interview at the Dhaka office",
    deadline: "Stated on the live circular",
    publishedOn: "Sample listing",
    summary:
      "Masonry and shuttering carpentry on a building project. Trade test before selection.",
    img: saudi,
  },
  {
    slug: "heavy-vehicle-drivers-uae",
    title: "Heavy vehicle and trailer drivers",
    country: "United Arab Emirates",
    category: "Transport and cleaning",
    status: "closing-soon",
    vacancies: 15,
    salary: "Stated in the circular once the employer approves publication",
    benefits: [
      "Accommodation provided",
      "Company transport",
      "Medical insurance per UAE law",
    ],
    qualifications: [
      "Valid heavy vehicle licence",
      "Clean driving record",
      "Basic English or Arabic for road signage",
    ],
    experience: "Three years driving heavy vehicles or trailers",
    age: "25 to 45 years",
    hours: "As scheduled by the employer, within UAE labour law",
    contract: "2 years, renewable",
    documents: [
      "Valid passport",
      "Heavy vehicle driving licence",
      "Medical fitness certificate",
      "Previous employment record, where held",
    ],
    interview: "Driving test and interview, Dhaka",
    deadline: "Stated on the live circular",
    publishedOn: "Sample listing",
    summary:
      "Long-haul and site delivery driving for a transport contractor. Licence verified before selection.",
    img: uae,
  },
  {
    slug: "hotel-housekeeping-qatar",
    title: "Hotel housekeeping and laundry staff",
    country: "Qatar",
    category: "Hospitality",
    status: "closed",
    vacancies: 25,
    benefits: [
      "Accommodation and meals provided",
      "Uniform provided",
      "Shift allowance per contract",
    ],
    qualifications: [
      "Hotel or facility housekeeping background",
      "Basic spoken English",
    ],
    experience: "One year or more in hospitality",
    age: "21 to 40 years",
    hours: "Shift work, 8 hours a day, 6 days a week",
    contract: "2 years",
    documents: [
      "Valid passport",
      "Experience letter, where held",
      "Medical fitness certificate",
    ],
    interview: "Employer interview, completed",
    deadline: "Closed",
    publishedOn: "Sample listing",
    summary:
      "Room attendants and laundry staff for a hotel group. This circular is closed and shown here as an archive example.",
    img: qatar,
  },
];

export const statusLabel: Record<JobStatus, string> = {
  draft: "Draft",
  open: "Open",
  "closing-soon": "Closing soon",
  closed: "Closed",
};

/** Active circulars — what a candidate can apply to today. */
export const activeJobs = jobs.filter((job) => job.status !== "closed");

/** Closed circulars, kept for reference. */
export const archivedJobs = jobs.filter((job) => job.status === "closed");

export function jobBySlug(slug: string): Job | undefined {
  return jobs.find((job) => job.slug === slug);
}

/** Destinations that currently carry a circular. */
export const jobCountries = [...new Set(jobs.map((job) => job.country))].sort();

/** Categories that currently carry a circular. */
export const jobCategoriesInUse = [
  ...new Set(jobs.map((job) => job.category)),
].sort();
