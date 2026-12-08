import albania from "@/assets/country-albania.jpg";
import bahrain from "@/assets/country-bahrain.jpg";
import italy from "@/assets/country-italy.jpg";
import jordan from "@/assets/country-jordan.jpg";
import kuwait from "@/assets/country-kuwait.jpg";
import kyrgyzstan from "@/assets/country-kyrgyzstan.jpg";
import libya from "@/assets/country-libya.jpg";
import lithuania from "@/assets/country-lithuania.jpg";
import malaysia from "@/assets/country-malaysia.jpg";
import oman from "@/assets/country-oman.jpg";
import qatar from "@/assets/country-qatar.jpg";
import romania from "@/assets/country-romania.jpg";
import saudi from "@/assets/country-saudi.jpg";
import serbia from "@/assets/country-serbia.jpg";
import seychelles from "@/assets/country-seychelles.jpg";
import uae from "@/assets/country-uae.jpg";
import { slugify } from "@/lib/utils";

export type Country = {
  name: string;
  region: string;
  img: string;
  /** Trades most often recruited for this destination. */
  trades: string[];
  /** A target market only: no confirmed operations, never shown as active. */
  target?: boolean;
};

/**
 * Destination countries, from the company profile. One list, used by both the
 * homepage grid and the Countries page, so the two can never disagree.
 *
 * Seychelles is a target market rather than a confirmed destination and must
 * stay marked as such until the company verifies operations there.
 */
export const countries: Country[] = [
  {
    name: "Saudi Arabia",
    region: "Gulf",
    img: saudi,
    trades: ["Construction", "Drivers", "Cleaning", "Hospitality"],
  },
  {
    name: "United Arab Emirates",
    region: "Gulf",
    img: uae,
    trades: ["Construction", "Drivers", "Maintenance", "Hospitality"],
  },
  {
    name: "Qatar",
    region: "Gulf",
    img: qatar,
    trades: ["Hospitality", "Construction", "Facility services"],
  },
  {
    name: "Kuwait",
    region: "Gulf",
    img: kuwait,
    trades: ["Machinery operators", "Construction", "Cleaning"],
  },
  {
    name: "Oman",
    region: "Gulf",
    img: oman,
    trades: ["Healthcare support", "Construction", "Agriculture"],
  },
  {
    name: "Bahrain",
    region: "Gulf",
    img: bahrain,
    trades: ["Construction", "Electricians", "Plumbers"],
  },
  {
    name: "Jordan",
    region: "Middle East",
    img: jordan,
    trades: ["Manufacturing", "Garments", "Agriculture"],
  },
  {
    name: "Libya",
    region: "North Africa",
    img: libya,
    trades: ["Construction", "Welding", "Masonry"],
  },
  {
    name: "Italy",
    region: "Europe",
    img: italy,
    trades: ["Agriculture", "Hospitality", "Logistics"],
  },
  {
    name: "Romania",
    region: "Europe",
    img: romania,
    trades: ["Construction", "Manufacturing", "Welding"],
  },
  {
    name: "Serbia",
    region: "Europe",
    img: serbia,
    trades: ["Construction", "Manufacturing"],
  },
  {
    name: "Lithuania",
    region: "Europe",
    img: lithuania,
    trades: ["Logistics", "Manufacturing", "Drivers"],
  },
  {
    name: "Albania",
    region: "Europe",
    img: albania,
    trades: ["Construction", "Hospitality"],
  },
  {
    name: "Kyrgyzstan",
    region: "Central Asia",
    img: kyrgyzstan,
    trades: ["Construction", "Garments"],
  },
  {
    name: "Malaysia",
    region: "Southeast Asia",
    img: malaysia,
    trades: ["Manufacturing", "Plantation", "Construction"],
  },
  {
    name: "Seychelles",
    region: "Target market",
    img: seychelles,
    trades: [],
    target: true,
  },
];

/** Display order of the region headings on the Countries page. */
export const regionOrder = [
  "Gulf",
  "Middle East",
  "North Africa",
  "Europe",
  "Central Asia",
  "Southeast Asia",
] as const;

export const activeCountries = countries.filter((c) => !c.target);
export const targetMarkets = countries.filter((c) => c.target);

export function countriesByRegion(region: string): Country[] {
  return activeCountries.filter((c) => c.region === region);
}

/** Stable key for a destination, matching the `slug` column in the database. */
export function countrySlug(name: string): string {
  return slugify(name);
}

export function countryBySlug(slug: string): Country | undefined {
  return countries.find((c) => countrySlug(c.name) === slug);
}

export function countryByName(name: string): Country | undefined {
  return countries.find((c) => c.name === name);
}

/**
 * The destination photograph. Falls back to the bundled image when the database
 * has no uploaded one, so a page never renders a broken frame.
 */
export function countryImage(slugOrName: string): string {
  const match = countryBySlug(slugOrName) ?? countryByName(slugOrName);
  return match?.img ?? countries[0]!.img;
}
