import { slugify } from "@/lib/utils";

/**
 * Recruitment services and worker categories.
 *
 * Source: company profile pages 7–8, via the page-by-page requirements.
 * Reviewed content — not sample data.
 */

export type Service = {
  title: string;
  body: string;
};

export const services: Service[] = [
  {
    title: "Overseas manpower recruitment",
    body: "Bangladeshi workers matched with employers abroad.",
  },
  {
    title: "Candidate sourcing and screening",
    body: "Trade, experience and documents checked before any shortlist.",
  },
  {
    title: "Skilled and semi-skilled recruitment",
    body: "Construction, machinery, hospitality, healthcare and manufacturing.",
  },
  {
    title: "Candidate registration and CV collection",
    body: "Register once and be matched when a job opens.",
  },
  {
    title: "Interview and selection coordination",
    body: "Trade tests and interviews, in person or online.",
  },
  {
    title: "Employment documentation guidance",
    body: "BMET clearance and each country's paperwork, step by step.",
  },
  {
    title: "Pre-departure guidance",
    body: "Know the job, the terms and the country before you fly.",
  },
  {
    title: "Recruitment information and candidate support",
    body: "A verified contact, so nobody needs a broker.",
  },
];

export type WorkerCategory = {
  name: string;
  roles: string[];
};

export const workerCategories: WorkerCategory[] = [
  {
    name: "Construction",
    roles: [
      "Masons",
      "Carpenters",
      "Electricians",
      "Painters",
      "Welders",
      "Plumbers",
    ],
  },
  {
    name: "Machinery operators",
    roles: [
      "Excavator operators",
      "Bulldozer operators",
      "Crane operators",
      "Backhoe operators",
      "Loader operators",
    ],
  },
  {
    name: "Transport and cleaning",
    roles: [
      "Light and heavy vehicle drivers",
      "Truck and bus drivers",
      "Delivery and trailer drivers",
      "Indoor, outdoor and industrial cleaners",
      "Pressure washer technicians",
      "Sanitation workers",
    ],
  },
  {
    name: "Hospitality",
    roles: [
      "Cooks",
      "Pastry chefs",
      "Waiters",
      "Housekeepers",
      "Laundry workers",
    ],
  },
  {
    name: "Healthcare support",
    roles: [
      "Registered nurses",
      "Hospital cleaners",
      "Ward boys",
      "Lab technicians",
      "Patient care assistants",
    ],
  },
  {
    name: "Textiles and support roles",
    roles: [
      "Sewing and machine operators",
      "Quality controllers",
      "Leather technicians",
      "Ironing workers",
      "Office assistants",
      "Security guards",
      "Receptionists",
      "Data entry operators",
      "Tea staff",
    ],
  },
];

/** Job categories used by the circular filters and the application forms. */
export const jobCategories = workerCategories.map((category) => category.name);

/** Stable key for a trade group, matching the `slug` column in the database. */
export function categorySlug(name: string): string {
  return slugify(name);
}

export function categoryBySlug(slug: string): WorkerCategory | undefined {
  return workerCategories.find((c) => categorySlug(c.name) === slug);
}
