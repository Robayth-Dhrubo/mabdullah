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
    body: "Our main service. We connect Bangladeshi candidates with employers abroad who need skilled, semi-skilled and non-skilled workers.",
  },
  {
    title: "Candidate sourcing and screening",
    body: "We find candidates through our own network and district contacts, then check trade background, experience and documents before anyone reaches an employer.",
  },
  {
    title: "Skilled and semi-skilled recruitment",
    body: "Trade-specific hiring for construction, machinery operation, hospitality, healthcare support and manufacturing roles.",
  },
  {
    title: "Candidate registration and CV collection",
    body: "Candidates register with us and keep a profile on file, so they can be matched to a circular as soon as one opens.",
  },
  {
    title: "Interview and selection coordination",
    body: "We arrange employer interviews and trade tests, whether the employer attends in person, sends a representative or interviews online.",
  },
  {
    title: "Employment documentation guidance",
    body: "We guide candidates through the paperwork each destination requires, including BMET clearance and the employer's own documents.",
  },
  {
    title: "Pre-departure guidance",
    body: "Briefing on the destination, the employment terms and what to expect on arrival, where the role calls for it.",
  },
  {
    title: "Recruitment information and candidate support",
    body: "A verified point of contact for candidates during the process, so nobody has to rely on a broker for answers.",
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
