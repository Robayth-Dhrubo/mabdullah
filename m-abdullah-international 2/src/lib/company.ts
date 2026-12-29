/**
 * Company facts taken from the 20-page company profile.
 *
 * Everything here is reviewed content, not sample data. Anything the company
 * has not confirmed belongs in a page marked as sample, not in this file.
 */

import mahbub from "@/assets/company/mahbub-alam.jpg";
import mehedi from "@/assets/team/mehedi-hasan-shayem.jpg";
import rakib from "@/assets/team/rakib-hosen.jpg";
import shakib from "@/assets/team/shakib-hasan.jpg";
import sohrab from "@/assets/team/sohrab-uddin.jpg";
import tuhin from "@/assets/team/tuhin-hossen.jpg";

export const profile = {
  name: "M Abdullah International",
  established: 2016,
  licence: "RL No. 2205",
  business: "Overseas manpower recruitment",
  origin: "Bangladesh",
  city: "Dhaka, Bangladesh",
} as const;

/** The company profile page, in the order it is read. */
export const story = [
  "Since 2016 we have held one licence and done one job: finding work abroad for people in Bangladesh, and finding the right people for employers abroad.",
  "Ten years on, we still do the simple things. A circular you can read before you apply. A cost you can see before you pay. A contract that says the same thing when you land.",
  "That is how a family can sleep at night.",
];

export const vision =
  "To be the leading manpower recruiting agency in Bangladesh, recognised globally for delivering reliable and skilled workforce solutions, and contributing to the success of businesses and individuals worldwide.";

export const mission = [
  "The right worker for the right employer.",
  "Growth that keeps clients and candidates satisfied.",
  "Legitimate opportunities abroad for Bangladeshi workers.",
  "Complete travel and visa support through Fast Fly.",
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
    body: "Recruitment licence RL No. 2205.",
  },
  {
    title: "Industry expertise",
    body: "Construction, hospitality, manufacturing, healthcare and agriculture.",
  },
  {
    title: "Global reach",
    body: "Target countries in Europe, Asia, the Middle East, Africa and the Americas.",
  },
  {
    title: "Diverse workforce",
    body: "From electricians and welders to drivers and cooks.",
  },
  {
    title: "Quality assurance",
    body: "Screened, and trade-tested where the role needs it.",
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
  education?: string;
  highlight?: string;
  photo?: string;
};

export const leadership: Leader[] = [
  {
    name: "Md Mahbub Alam",
    role: "Proprietor",
    bio: "Leads the company, its recruitment licence and its employer relationships.",
    education: "Bachelor and Master of Social Sciences, Jagannath University",
    photo: mahbub,
  },
  {
    name: "Mehedi Hasan Shayem",
    role: "Representative, GCC",
    bio: "Works directly with employers and their site teams across the GCC.",
    education:
      "Bachelor of Social Work, Mohammadpur Central University College, and Diploma in Electrical Engineering, Dhaka Polytechnic Institute",
    highlight:
      "Worked in Jeddah, Saudi Arabia, from 2019 to 2024 as a service advisor at Juffali Technical Equipment Company",
    photo: mehedi,
  },
];

export type TeamMember = {
  id: string;
  name: string;
  /** Left out until the company tells us the position. */
  role?: string;
  photo: string;
};

/**
 * The office team, with the names, positions and photographs the company
 * published on its own website in April 2026.
 */
export const officeTeam: TeamMember[] = [
  { id: "sohrab-uddin", name: "Sohrab Uddin", role: "Manager", photo: sohrab },
  {
    id: "shakib-hasan",
    name: "Md. Shakib Hasan",
    role: "Account Manager",
    photo: shakib,
  },
  {
    id: "tuhin-hossen",
    name: "Md. Tuhin Hossen",
    role: "Consultant",
    photo: tuhin,
  },
  { id: "rakib-hosen", name: "Md. Rakib Hosen", photo: rakib },
];

export type Department = {
  name: string;
  roles: string[];
};

/**
 * Departments and the roles within them.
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
      "Representative, Saudi Arabia",
      "Representative, United Arab Emirates",
      "Representative, Qatar",
    ],
  },
];
