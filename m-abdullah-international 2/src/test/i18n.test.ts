import { describe, expect, it } from "vitest";

import { leadership } from "@/lib/company";
import { offices } from "@/lib/contact";
import { localePath, translateDeep } from "@/lib/i18n";
import { translatableStrings, uiStrings } from "@/lib/strings";
import { isProtected } from "@/server/translate";
import { publicPaths } from "@/lib/sitemap";

describe("locale paths", () => {
  it("adds and removes the prefix symmetrically", () => {
    expect(localePath("/jobs", "bn")).toBe("/bn/jobs");
    expect(localePath("/bn/jobs", "en")).toBe("/jobs");
    expect(localePath("/", "bn")).toBe("/bn");
    expect(localePath("/bn", "en")).toBe("/");
  });

  it("does not mangle a path that merely starts with the letters bn", () => {
    expect(localePath("/bnp-training", "bn")).toBe("/bn/bnp-training");
    expect(localePath("/bnp-training", "en")).toBe("/bnp-training");
  });

  it("is idempotent", () => {
    expect(localePath(localePath("/contact", "bn"), "bn")).toBe("/bn/contact");
  });
});

describe("what the translator must not touch", () => {
  it("leaves the recruitment licence alone", () => {
    expect(isProtected("RL No. 2205")).toBe(true);
  });

  it("leaves phone numbers, emails and links alone", () => {
    expect(isProtected("+880 1840-050041")).toBe(true);
    expect(isProtected("+88 02 4712 2449")).toBe(true);
    expect(isProtected("mabdullahrl2205@gmail.com")).toBe(true);
    expect(isProtected("https://mabdint.com")).toBe(true);
  });

  it("leaves bare numbers and dates alone", () => {
    expect(isProtected("2016")).toBe(true);
    expect(isProtected("12/05/2026")).toBe(true);
  });

  it("still translates ordinary prose", () => {
    expect(isProtected("Submit your CV")).toBe(false);
    expect(isProtected("Masons and carpenters")).toBe(false);
  });
});

describe("deep translation of content", () => {
  const dictionary = {
    Construction: "নির্মাণ",
    "Saudi Arabia": "সৌদি আরব",
  };

  it("translates strings anywhere in the structure", () => {
    const input = {
      title: "Construction",
      trades: ["Construction", "Drivers"],
      nested: { label: "Construction" },
    };
    const out = translateDeep(input, dictionary);
    expect(out.title).toBe("নির্মাণ");
    expect(out.trades[0]).toBe("নির্মাণ");
    expect(out.nested.label).toBe("নির্মাণ");
  });

  it("leaves a name in English, because it is also a lookup key", () => {
    // Flag maps a country name to its flag, and the forms derive their option
    // values from it. A translated name would break both, so names stay as
    // they are and everything descriptive around them translates.
    const out = translateDeep(
      { name: "Saudi Arabia", trades: ["Construction"] },
      dictionary,
    );
    expect(out.name).toBe("Saudi Arabia");
    expect(out.trades[0]).toBe("নির্মাণ");
  });

  it("falls back to English for anything missing", () => {
    expect(translateDeep("Drivers", dictionary)).toBe("Drivers");
  });

  it("keeps the map links and photographs of the company in every language", () => {
    const loud = new Proxy(
      {},
      {
        has: () => true,
        getOwnPropertyDescriptor: (_, key) => ({
          value: "translated " + String(key),
          configurable: true,
          enumerable: true,
        }),
        get: (_, key) => "translated " + String(key),
      },
    ) as Record<string, string>;
    expect(translateDeep(offices, loud).map(({ map }) => map)).toEqual(
      offices.map(({ map }) => map),
    );
    expect(translateDeep(leadership, loud).map(({ photo }) => photo)).toEqual(
      leadership.map(({ photo }) => photo),
    );
    const strings = translatableStrings();
    for (const value of ["mapsMain", "mapsSecond", leadership[0]!.photo!])
      expect(strings).not.toContain(value);
  });

  it("never touches identifiers, links or images", () => {
    const out = translateDeep(
      {
        slug: "Construction",
        url: "Construction",
        img: "Construction",
        id: "Construction",
      },
      dictionary,
    );
    expect(out.slug).toBe("Construction");
    expect(out.url).toBe("Construction");
    expect(out.img).toBe("Construction");
    expect(out.id).toBe("Construction");
  });
});

describe("the string catalogue", () => {
  it("collects the shell and the content modules", () => {
    const strings = translatableStrings();
    expect(strings.length).toBeGreaterThan(200);
    for (const text of uiStrings) expect(strings).toContain(text);
    // a phrase from a content module, proving the deep walk reached it
    expect(strings).toContain("Overseas manpower recruitment");
  });

  it("holds no duplicates", () => {
    const strings = translatableStrings();
    expect(new Set(strings).size).toBe(strings.length);
  });
});

describe("the sitemap", () => {
  it("lists every public page once", () => {
    expect(new Set(publicPaths).size).toBe(publicPaths.length);
    expect(publicPaths).toContain("/jobs");
    expect(publicPaths).toContain("/apply");
  });

  it("keeps the staff dashboard out of it", () => {
    expect(publicPaths.some((path) => path.startsWith("/admin"))).toBe(false);
  });
});
