/**
 * Site navigation model.
 *
 * Every page has one place in the header: a link of its own in the bar, or a
 * line in one of the three groups that open from it. Phones show the same
 * groups in a full-screen menu. A new page is added to a group, so the bar never
 * has to be redesigned as the site grows.
 */

export type NavLink = {
  label: string;
  /** Route path, or null while the page is not built yet. */
  to: string | null;
};

export type MenuGroup = {
  heading: string;
  links: NavLink[];
};

export type MainGroup = MenuGroup & {
  id: "candidates" | "employers" | "company";
  /** Pages somebody goes through in this order, drawn as stops on a route. */
  route?: NavLink[];
};

/** The header, in order. */
export const mainMenu: (NavLink | MainGroup)[] = [
  { label: "Job Circulars", to: "/jobs" },
  {
    id: "candidates",
    heading: "For candidates",
    route: [
      { label: "Submit your CV", to: "/apply" },
      { label: "Track your application", to: "/status" },
      { label: "Pre-departure Checklist", to: "/checklist" },
      { label: "Success Stories", to: "/success-stories" },
    ],
    links: [
      { label: "Recruitment Process & FAQs", to: "/process" },
      { label: "Important Notices", to: "/notices" },
    ],
  },
  { label: "Countries", to: "/countries" },
  { label: "Training", to: "/training" },
  {
    id: "employers",
    heading: "For employers",
    links: [
      { label: "Why work with us", to: "/for-employers" },
      { label: "Request Manpower", to: "/request-manpower" },
      { label: "Recruitment Services", to: "/services" },
      { label: "Ethical Recruitment", to: "/ethical-recruitment" },
    ],
  },
  {
    id: "company",
    heading: "The company",
    links: [
      { label: "About Us", to: "/about" },
      { label: "Our Team", to: "/team" },
      { label: "Achievements", to: "/achievements" },
      { label: "Photo & Video Gallery", to: "/gallery" },
      { label: "Related Businesses", to: "/related-businesses" },
    ],
  },
  { label: "Contact", to: "/contact" },
];

export const isGroup = (item: NavLink | MainGroup): item is MainGroup =>
  "heading" in item;

/** Footer link columns. */
export const footerColumns: MenuGroup[] = [
  {
    heading: "Company",
    links: [
      { label: "About us", to: "/about" },
      { label: "Our team", to: "/team" },
      { label: "Recruitment services", to: "/services" },
      { label: "Related businesses", to: "/related-businesses" },
      { label: "Success stories", to: "/success-stories" },
      { label: "Achievements", to: "/achievements" },
    ],
  },
  {
    heading: "Candidates",
    links: [
      { label: "Job circulars", to: "/jobs" },
      { label: "Submit your CV", to: "/apply" },
      { label: "Track your application", to: "/status" },
      { label: "Countries", to: "/countries" },
      { label: "Recruitment process", to: "/process" },
      { label: "Pre-departure checklist", to: "/checklist" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Training center", to: "/training" },
      { label: "Notices", to: "/notices" },
      { label: "Gallery", to: "/gallery" },
      { label: "For employers", to: "/for-employers" },
      { label: "Ethical recruitment", to: "/ethical-recruitment" },
      { label: "Privacy", to: "/privacy" },
    ],
  },
];

export const company = {
  licence: "RL No. 2205",
  licenceLine: "Licensed overseas recruitment · RL No. 2205",
  established: 2016,
  city: "Dhaka, Bangladesh",
} as const;
