/**
 * Company facts taken from the 20-page company profile.
 *
 * Everything here is reviewed content, not sample data. Anything the company
 * has not confirmed belongs in a page marked as sample, not in this file.
 */

export const profile = {
  name: "M Abdullah International",
  established: 2016,
  licence: "RL No. 2205",
  business: "Overseas manpower recruitment",
  origin: "Bangladesh",
  city: "Dhaka, Bangladesh",
  intro:
    "Established in 2016, M Abdullah International is a government-approved manpower recruiting agency based in Bangladesh. We supply skilled, semi-skilled and non-skilled workers to employers abroad, with a strong focus on the Gulf, alongside markets in Europe and Asia.",
} as const;

export const vision =
  "To be the leading manpower recruiting agency in Bangladesh, recognised globally for delivering reliable and skilled workforce solutions, and contributing to the success of businesses and individuals worldwide.";

export const mission = [
  "Provide top-quality manpower recruitment across industries, so the right worker meets the right employer.",
  "Expand our global footprint while keeping client and candidate satisfaction first.",
  "Connect Bangladeshi workers with legitimate international opportunities.",
  "Offer complete travel and visa support through our sister concern, Fast Fly.",
];

export const values = [
  "Quality",
  "Global reach",
  "Innovation",
  "Integrity",
  "Commitment",
  "Customer focus",
];

export const strengths = [
  {
    title: "Government approved",
    body: "Licensed by the Government of Bangladesh under recruitment licence RL No. 2205.",
  },
  {
    title: "Industry expertise",
    body: "Recruiting across construction, hospitality, manufacturing, healthcare support and agriculture.",
  },
  {
    title: "Global reach",
    body: "Active destinations across the Gulf, Europe and Asia, with representatives in the GCC.",
  },
  {
    title: "Diverse workforce",
    body: "Skilled, semi-skilled and general workers, from electricians and welders to drivers and cooks.",
  },
  {
    title: "Quality assurance",
    body: "Candidates are screened, and trade-tested at our own training centre where a role calls for it.",
  },
  {
    title: "Own training centre",
    body: "Raabed Technical Training Center prepares candidates before they travel.",
  },
];

export type Credential = {
  name: string;
  detail: string;
  issuer: string;
  /** Held by a sister concern rather than the agency itself. */
  heldBy?: string;
};

/**
 * Licences and memberships. IATA and ATAB accreditation sits with Fast Fly,
 * the travel sister concern, not with the recruitment agency — the company
 * profile presents them together, so they are labelled here to keep the two
 * identities separate.
 */
export const credentials: Credential[] = [
  {
    name: "Recruitment licence",
    detail: "RL No. 2205",
    issuer: "Government of Bangladesh",
  },
  {
    name: "BAIRA membership",
    detail: "Member",
    issuer: "Bangladesh Association of International Recruiting Agencies",
  },
  {
    name: "IATA accreditation",
    detail: "Accredited agent",
    issuer: "International Air Transport Association",
    heldBy: "Fast Fly",
  },
  {
    name: "ATAB membership",
    detail: "Member",
    issuer: "Association of Travel Agents of Bangladesh",
    heldBy: "Fast Fly",
  },
];

export type Leader = {
  name: string;
  role: string;
  bio: string;
};

export const leadership: Leader[] = [
  {
    name: "Md Mahbub Alam",
    role: "Proprietor",
    bio: "Holds a Bachelor and a Master of Social Sciences from Jagannath University, where he specialised in sociology. Responsible for the company, its recruitment licence and its employer relationships.",
  },
  {
    name: "Mehedi Hasan Shayem",
    role: "Representative, GCC",
    bio: "Manages manpower supply and project operations across the GCC region, working directly with employers and their site teams.",
  },
];

export type Department = {
  name: string;
  roles: string[];
};

/**
 * Departments and the roles within them. Individual names and photographs are
 * supplied by the company and published only with each person's permission, so
 * the page shows roles until those arrive.
 */
export const departments: Department[] = [
  {
    name: "Recruitment and operations",
    roles: [
      "Recruitment Manager",
      "Senior Recruitment Officer",
      "Recruitment Officer",
      "Field Coordinator",
    ],
  },
  {
    name: "Documentation and visa processing",
    roles: [
      "Documentation Officer",
      "Visa Processing Officer",
      "BMET and Clearance Officer",
      "Ticketing Officer",
    ],
  },
  {
    name: "Accounts and administration",
    roles: ["Accounts Manager", "Office Administrator"],
  },
  {
    name: "Raabed Technical Training Center",
    roles: ["Centre Manager", "Senior Trade Instructor", "Language Instructor"],
  },
  {
    name: "Overseas representatives",
    roles: [
      "Representative — Saudi Arabia",
      "Representative — United Arab Emirates",
      "Representative — Qatar",
    ],
  },
];
