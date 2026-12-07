/**
 * Site navigation model.
 *
 * The header carries four candidate links only; everything else lives in the
 * Menu dropdown. New pages are added to a menu group below — never to
 * `mainLinks` — so the header never has to be redesigned as the site grows.
 *
 * Mirrors the Figma frame "A1 Navigation & menu".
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

/** The four links shown in the header bar. */
export const mainLinks: NavLink[] = [
  { label: "Job Circulars", to: "/jobs" },
  { label: "Countries", to: "/countries" },
  { label: "Training", to: "/training" },
  { label: "Contact", to: "/contact" },
];

/** Left and right columns of the Menu dropdown. */
export const menuColumns: MenuGroup[][] = [
  [
    {
      heading: "For candidates",
      links: [
        { label: "Job Circulars", to: "/jobs" },
        { label: "Important Notices", to: "/notices" },
        { label: "Submit Your CV", to: "/apply" },
        { label: "Check Application Status", to: "/status" },
        { label: "Recruitment Process & FAQs", to: "/process" },
        { label: "Pre-departure Checklist", to: "/checklist" },
        { label: "Success Stories", to: "/success-stories" },
      ],
    },
    {
      heading: "Services & destinations",
      links: [
        { label: "Recruitment Services", to: "/services" },
        { label: "Countries We Work In", to: "/countries" },
        { label: "Raabed Technical Training Center", to: "/training" },
      ],
    },
  ],
  [
    {
      heading: "The company",
      links: [
        { label: "About Us", to: "/about" },
        { label: "Our Team", to: "/team" },
        { label: "Achievements", to: "/achievements" },
        { label: "Photo & Video Gallery", to: "/gallery" },
        { label: "Related Businesses", to: "/related-businesses" },
        { label: "Contact Us", to: "/contact" },
      ],
    },
    {
      heading: "For employers",
      links: [
        { label: "Why work with us", to: "/for-employers" },
        { label: "Request Manpower", to: "/request-manpower" },
        { label: "Ethical Recruitment", to: "/ethical-recruitment" },
      ],
    },
  ],
];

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
      { label: "Submit CV", to: "/apply" },
      { label: "Application status", to: "/status" },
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

/** Languages offered in the switch. Arabic is not built — see the plan. */
export const languages = [
  { code: "en", label: "EN" },
  { code: "bn", label: "বাংলা" },
] as const;

export const company = {
  licence: "RL No. 2205",
  licenceLine: "Licensed overseas recruitment · RL No. 2205",
  established: 2016,
  city: "Dhaka, Bangladesh",
} as const;
