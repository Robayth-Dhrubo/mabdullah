/**
 * Related businesses.
 *
 * These are separate companies with their own licences and contact details.
 * Nothing here may be presented as a credential of M Abdullah International,
 * and nothing of the agency's may be presented as theirs.
 *
 * Source: company profile pages 13–15 and 17–18.
 */

import fastflyImg from "@/assets/business-fastfly.jpg";
import mahbubImg from "@/assets/business-mahbub.jpg";

import { centre } from "./training";

export type RelatedBusiness = {
  name: string;
  tagline: string;
  country: string;
  intro: string;
  services: string[];
  img: string;
  /** Credentials held by this business, not by the recruitment agency. */
  credentials: string[];
  credentialNote: string;
};

export const relatedBusinesses: RelatedBusiness[] = [
  {
    name: "Fast Fly",
    tagline: "Travel, ticketing and visit visas",
    country: "Bangladesh",
    intro: "Our travel sister company, for air tickets, tours and visit visas.",
    services: ["Air ticketing", "Tour packages", "Visit visa processing"],
    img: fastflyImg,
    credentials: ["IATA accredited agent", "ATAB member"],
    credentialNote:
      "These belong to Fast Fly. They are not recruitment licences.",
  },
  {
    name: "Mahbub Technical Services Est.",
    tagline: "Construction and maintenance, United Arab Emirates",
    country: "United Arab Emirates",
    intro:
      "A UAE technical services business for building maintenance and finishing.",
    services: [
      "Plastering",
      "Floor and wall tiling",
      "Air conditioning and ventilation",
      "Electrical fittings and repairs",
      "False ceilings and partitions",
      "Carpentry and wood flooring",
      "Painting",
      "Plumbing and sanitary work",
      "Electromechanical equipment",
      "Engraving and ornamentation",
      "Wallpaper",
    ],
    img: mahbubImg,
    // Its UAE licence is left out until the company sends us a copy.
    credentials: [],
    credentialNote: "",
  },
];

/** Everything the proprietor owns, the agency first, and what each is for. */
export const ownedCompanies = [
  { name: "M Abdullah International", need: "Work abroad or hiring" },
  { name: relatedBusinesses[0]!.name, need: "Tickets, tours and visit visas" },
  { name: relatedBusinesses[1]!.name, need: "Building work in the UAE" },
  { name: centre.name, need: "Learning a trade" },
];
