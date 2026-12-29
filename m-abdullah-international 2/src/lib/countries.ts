import airport from "@/assets/company/laos-departure.jpg";
import algeria from "@/assets/country-algeria.jpg";
import armenia from "@/assets/country-armenia.jpg";
import bahrain from "@/assets/country-bahrain.jpg";
import belarus from "@/assets/country-belarus.jpg";
import brazil from "@/assets/country-brazil.jpg";
import canada from "@/assets/country-canada.jpg";
import finland from "@/assets/country-finland.jpg";
import georgia from "@/assets/country-georgia.jpg";
import germany from "@/assets/country-germany.jpg";
import guyana from "@/assets/country-guyana.jpg";
import indonesia from "@/assets/country-indonesia.jpg";
import ireland from "@/assets/country-ireland.jpg";
import italy from "@/assets/country-italy.jpg";
import japan from "@/assets/country-japan.jpg";
import kuwait from "@/assets/country-kuwait.jpg";
import laos from "@/assets/country-laos.jpg";
import lithuania from "@/assets/country-lithuania.jpg";
import malaysia from "@/assets/country-malaysia.jpg";
import maldives from "@/assets/country-maldives.jpg";
import mauritius from "@/assets/country-mauritius.jpg";
import moldova from "@/assets/country-moldova.jpg";
import morocco from "@/assets/country-morocco.jpg";
import northMacedonia from "@/assets/country-north-macedonia.jpg";
import oman from "@/assets/country-oman.jpg";
import portugal from "@/assets/country-portugal.jpg";
import qatar from "@/assets/country-qatar.jpg";
import saudi from "@/assets/country-saudi.jpg";
import serbia from "@/assets/country-serbia.jpg";
import seychelles from "@/assets/country-seychelles.jpg";
import slovakia from "@/assets/country-slovakia.jpg";
import slovenia from "@/assets/country-slovenia.jpg";
import southKorea from "@/assets/country-south-korea.jpg";
import spain from "@/assets/country-spain.jpg";
import uae from "@/assets/country-uae.jpg";
import unitedStates from "@/assets/country-united-states.jpg";
import vietnam from "@/assets/country-vietnam.jpg";
import { slugify } from "@/lib/utils";

export type Country = {
  name: string;
  region: string;
  img: string;
  /** Trades most often recruited for this destination. */
  trades: string[];
  /** Planning only: kept off the public pages. */
  target?: boolean;
};

/**
 * The target countries, exactly as the company listed them in December 2026.
 * Its order is part of the brief: never sort this list or the pages built from
 * it. One list, so the homepage, the Countries page and the forms agree.
 *
 * The company named no trades for the countries that were new in that list, so
 * none are shown for them. Every picture is a real photograph of the country;
 * `photo-credits.ts` names the photographer and the licence of each.
 */
export const countries: Country[] = [
  {
    name: "Italy",
    region: "Schengen countries",
    img: italy,
    trades: ["Agriculture", "Hospitality", "Logistics"],
  },
  {
    name: "Portugal",
    region: "Schengen countries",
    img: portugal,
    trades: [],
  },
  {
    name: "Spain",
    region: "Schengen countries",
    img: spain,
    trades: [],
  },
  {
    name: "Germany",
    region: "Schengen countries",
    img: germany,
    trades: [],
  },
  {
    name: "Finland",
    region: "Schengen countries",
    img: finland,
    trades: [],
  },
  {
    name: "Slovenia",
    region: "Schengen countries",
    img: slovenia,
    trades: [],
  },
  {
    name: "Slovakia",
    region: "Schengen countries",
    img: slovakia,
    trades: [],
  },
  {
    name: "Lithuania",
    region: "Schengen countries",
    img: lithuania,
    trades: ["Logistics", "Manufacturing", "Drivers"],
  },
  {
    name: "Ireland",
    region: "Non-Schengen European countries",
    img: ireland,
    trades: [],
  },
  {
    name: "Moldova",
    region: "Non-Schengen European countries",
    img: moldova,
    trades: [],
  },
  {
    name: "Serbia",
    region: "Non-Schengen European countries",
    img: serbia,
    trades: ["Construction", "Manufacturing"],
  },
  {
    name: "Belarus",
    region: "Non-Schengen European countries",
    img: belarus,
    trades: [],
  },
  {
    name: "North Macedonia",
    region: "Non-Schengen European countries",
    img: northMacedonia,
    trades: [],
  },
  {
    name: "Armenia",
    region: "Caucasus region",
    img: armenia,
    trades: [],
  },
  {
    name: "Georgia",
    region: "Caucasus region",
    img: georgia,
    trades: [],
  },
  {
    name: "Japan",
    region: "East Asia",
    img: japan,
    trades: [],
  },
  {
    name: "South Korea",
    region: "East Asia",
    img: southKorea,
    trades: [],
  },
  {
    name: "Vietnam",
    region: "Southeast Asia",
    img: vietnam,
    trades: [],
  },
  {
    name: "Laos",
    region: "Southeast Asia",
    img: laos,
    trades: [],
  },
  {
    name: "Malaysia",
    region: "Southeast Asia",
    img: malaysia,
    trades: ["Manufacturing", "Plantation", "Construction"],
  },
  {
    name: "Indonesia",
    region: "Southeast Asia",
    img: indonesia,
    trades: [],
  },
  {
    name: "Maldives",
    region: "South Asia",
    img: maldives,
    trades: [],
  },
  {
    name: "Saudi Arabia",
    region: "Middle East",
    img: saudi,
    trades: ["Construction", "Drivers", "Cleaning", "Hospitality"],
  },
  {
    name: "United Arab Emirates",
    region: "Middle East",
    img: uae,
    trades: ["Construction", "Drivers", "Maintenance", "Hospitality"],
  },
  {
    name: "Qatar",
    region: "Middle East",
    img: qatar,
    trades: ["Hospitality", "Construction", "Facility services"],
  },
  {
    name: "Kuwait",
    region: "Middle East",
    img: kuwait,
    trades: ["Machinery operators", "Construction", "Cleaning"],
  },
  {
    name: "Bahrain",
    region: "Middle East",
    img: bahrain,
    trades: ["Construction", "Electricians", "Plumbers"],
  },
  {
    name: "Oman",
    region: "Middle East",
    img: oman,
    trades: ["Healthcare support", "Construction", "Agriculture"],
  },
  {
    name: "Algeria",
    region: "Africa",
    img: algeria,
    trades: [],
  },
  {
    name: "Morocco",
    region: "Africa",
    img: morocco,
    trades: [],
  },
  {
    name: "Seychelles",
    region: "Africa",
    img: seychelles,
    trades: [],
  },
  {
    name: "Mauritius",
    region: "Africa",
    img: mauritius,
    trades: [],
  },
  {
    name: "Canada",
    region: "North America",
    img: canada,
    trades: [],
  },
  {
    name: "United States of America",
    region: "North America",
    img: unitedStates,
    trades: [],
  },
  {
    name: "Brazil",
    region: "South America",
    img: brazil,
    trades: [],
  },
  {
    name: "Guyana",
    region: "South America",
    img: guyana,
    trades: [],
  },
];

/**
 * The company's headings, in its order, with the groups under each of them.
 * The names on the right are the regions a country can have.
 */
export const continents: { name: string; note?: string; regions: string[] }[] =
  [
    {
      name: "Europe",
      regions: [
        "Schengen countries",
        "Non-Schengen European countries",
        "Caucasus region",
      ],
    },
    {
      name: "Asia",
      regions: ["East Asia", "Southeast Asia", "South Asia", "Central Asia"],
    },
    { name: "Middle East", regions: ["Middle East"] },
    { name: "Africa", regions: ["Africa"] },
    { name: "North America", regions: ["North America"] },
    {
      name: "South America",
      note: "Potential new labour market exploration",
      regions: ["South America"],
    },
    { name: "Oceania", regions: ["Oceania"] },
  ];

/** Every region a country can be filed under in the staff portal. */
export const regionOrder = continents.flatMap(({ regions }) => regions);

/** Names used before the company's list, still found in older records. */
const formerly: Record<string, string> = {
  Gulf: "Middle East",
  "North Africa": "Africa",
};

/** The heading a region belongs under. An unknown region stands on its own. */
export function continentOf(region: string): string {
  const name = formerly[region] ?? region;
  return continents.find((c) => c.regions.includes(name))?.name ?? name;
}

/** The countries under the company's headings, each group in the given order. */
export function byContinent<T extends { region: string }>(list: T[]) {
  const names = new Set([
    ...continents.map((c) => c.name),
    ...list.map((c) => continentOf(c.region)),
  ]);
  return Array.from(names, (name) => {
    const own = list.filter((c) => continentOf(c.region) === name);
    return {
      name,
      note: continents.find((c) => c.name === name)?.note,
      countries: own,
      groups: Array.from(new Set(own.map((c) => c.region)), (region) => ({
        region,
        countries: own.filter((c) => c.region === region),
      })),
    };
  }).filter((c) => c.countries.length);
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
 * Workers at the airport in Dhaka avoid showing a different country for a new route.
 */
export function countryImage(slugOrName: string): string {
  const match = countryBySlug(slugOrName) ?? countryByName(slugOrName);
  return match?.img ?? airport;
}
