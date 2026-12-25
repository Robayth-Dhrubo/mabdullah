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
      "Tiling",
      "Air conditioning",
      "Electrical repairs",
      "Carpentry",
      "Painting",
      "Plumbing",
    ],
    img: mahbubImg,
    credentials: ["UAE business licence — subject to verification"],
    credentialNote: "This licence does not cover recruitment.",
  },
];
