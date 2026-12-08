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
    intro:
      "Fast Fly is our travel sister concern. It handles air ticketing and travel arrangements, and operates as a travel agency in its own name.",
    services: ["Air ticketing", "Tour packages", "Visit visa processing"],
    img: fastflyImg,
    credentials: [
      "IATA accredited agent",
      "ATAB member — Association of Travel Agents of Bangladesh",
    ],
    credentialNote:
      "These accreditations belong to Fast Fly as a travel agency. They are not recruitment credentials and say nothing about M Abdullah International's recruitment licence.",
  },
  {
    name: "Mahbub Technical Services Est.",
    tagline: "Construction and maintenance, United Arab Emirates",
    country: "United Arab Emirates",
    intro:
      "Mahbub Technical Services Est. is a UAE-registered technical services business carrying out building maintenance and finishing work.",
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
    credentialNote:
      "The UAE licence is displayed under this business name once verified. It does not authorise recruitment, and recruitment enquiries go to M Abdullah International.",
  },
];
