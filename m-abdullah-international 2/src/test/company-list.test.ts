import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { officeDirectory } from "@/lib/contact";
import { byContinent, countries, countrySlug } from "@/lib/countries";
import { photoCredits } from "@/lib/photo-credits";
import { countryHub } from "@/lib/destination-map";
import { baseCopy } from "@/server/translate";
import { MemoryRepository } from "@/server/repository-memory";

/** Word for word what the company sent on 28 December 2026, in its order. */
const list: [string, string, [string, string][]][] = [
  [
    "Europe",
    "Schengen countries",
    [
      ["Italy", "ইতালি"],
      ["Portugal", "পর্তুগাল"],
      ["Spain", "স্পেন"],
      ["Germany", "জার্মানি"],
      ["Finland", "ফিনল্যান্ড"],
      ["Slovenia", "স্লোভেনিয়া"],
      ["Slovakia", "স্লোভাকিয়া"],
      ["Lithuania", "লিথুয়ানিয়া"],
    ],
  ],
  [
    "Europe",
    "Non-Schengen European countries",
    [
      ["Ireland", "আয়ারল্যান্ড"],
      ["Moldova", "মলদোভা"],
      ["Serbia", "সার্বিয়া"],
      ["Belarus", "বেলারুশ"],
      ["North Macedonia", "নর্থ মেসিডোনিয়া"],
    ],
  ],
  [
    "Europe",
    "Caucasus region",
    [
      ["Armenia", "আর্মেনিয়া"],
      ["Georgia", "জর্জিয়া"],
    ],
  ],
  [
    "Asia",
    "East Asia",
    [
      ["Japan", "জাপান"],
      ["South Korea", "দক্ষিণ কোরিয়া"],
    ],
  ],
  [
    "Asia",
    "Southeast Asia",
    [
      ["Vietnam", "ভিয়েতনাম"],
      ["Laos", "লাওস"],
      ["Malaysia", "মালয়েশিয়া"],
      ["Indonesia", "ইন্দোনেশিয়া"],
    ],
  ],
  ["Asia", "South Asia", [["Maldives", "মালদ্বীপ"]]],
  [
    "Middle East",
    "Middle East",
    [
      ["Saudi Arabia", "সৌদি আরব"],
      ["United Arab Emirates", "সংযুক্ত আরব আমিরাত"],
      ["Qatar", "কাতার"],
      ["Kuwait", "কুয়েত"],
      ["Bahrain", "বাহরাইন"],
      ["Oman", "ওমান"],
    ],
  ],
  [
    "Africa",
    "Africa",
    [
      ["Algeria", "আলজেরিয়া"],
      ["Morocco", "মরক্কো"],
      ["Seychelles", "সিশেলস"],
      ["Mauritius", "মরিশাস"],
    ],
  ],
  [
    "North America",
    "North America",
    [
      ["Canada", "কানাডা"],
      ["United States of America", "যুক্তরাষ্ট্র"],
    ],
  ],
  [
    "South America",
    "South America",
    [
      ["Brazil", "ব্রাজিল"],
      ["Guyana", "গায়ানা"],
    ],
  ],
];
const names = list.flatMap(([, , group]) => group.map(([name]) => name));

describe("the company's target countries", () => {
  it("keeps every country, heading and position", async () => {
    expect(countries.map((c) => c.name)).toEqual(names);
    expect(
      byContinent(countries).flatMap(({ name, groups }) =>
        groups.map((g) => [name, g.region, g.countries.map((c) => c.name)]),
      ),
    ).toEqual(
      list.map(([continent, region, group]) => [
        continent,
        region,
        group.map(([name]) => name),
      ]),
    );
    const stored = await new MemoryRepository().adminListDestinations();
    expect(stored.map((c) => c.name)).toEqual(names);
    expect(stored.every((c) => c.active && !c.isTarget)).toBe(true);
  });

  it("shows a real photograph of each one, with its photographer and licence", () => {
    expect(new Set(countries.map((c) => c.img)).size).toBe(names.length);
    expect(photoCredits.map((credit) => credit.country)).toEqual(names);
    for (const { by, licenceUrl } of photoCredits) {
      expect(by).toBeTruthy();
      expect(licenceUrl).toMatch(/\/licenses\/by(-sa)?\/\d\.\d(\/de)?\/$/);
    }
  });

  it("loads the same list on the company's hosting and in the reference data", () => {
    for (const file of [
      "hosting/cpanel/content.sql",
      "docs/backend/seed.sql",
    ]) {
      const sql = readFileSync(file, "utf8");
      const table = sql.slice(sql.indexOf("insert into countries"));
      const rows = table.slice(0, table.search(/;|\non conflict/));
      const found = countries.map((c) =>
        rows.indexOf(`'${c.name}', '${countrySlug(c.name)}', '${c.region}'`),
      );
      expect(found.every((at) => at > 0)).toBe(true);
      expect(found).toEqual([...found].sort((a, b) => a - b));
      expect(rows.match(/^ {2}\('/gm)).toHaveLength(names.length);
    }
  });

  it("uses the company's Bangla names and has Arabic, a flag and a map point for each", () => {
    const bn = baseCopy("bn");
    const ar = baseCopy("ar");
    for (const [continent, region, group] of list) {
      for (const copy of [bn, ar]) {
        expect(copy[continent], continent).toBeTruthy();
        expect(copy[region], region).toBeTruthy();
      }
      for (const [name, bangla] of group) {
        expect(bn[name]).toBe(bangla);
        expect(ar[name], name).toBeTruthy();
        expect(countryHub(name), name).toBeTruthy();
      }
    }
  });
});

it("shows the number the company chose first, then its three hotlines", () => {
  const { phones } = officeDirectory({});
  expect(phones[0]!.number).toBe("+880 1735-631000");
  expect(
    phones.filter((p) => p.place === "Hotline").map((p) => p.number),
  ).toEqual(["+880 1319-886688", "+880 1340-004796", "+88 02 4712 2449"]);
  // Numbers saved before the list grew must not land on the wrong lines.
  const old = { phones: ["1", "2", "3", "4", "5"], emails: [], addresses: [] };
  expect(officeDirectory({ directory: old }).phones).toEqual(phones);
});
