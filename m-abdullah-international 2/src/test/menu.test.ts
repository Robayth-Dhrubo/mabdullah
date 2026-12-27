import { describe, expect, it } from "vitest";

import { allLocales } from "@/lib/language";
import { isGroup, mainMenu } from "@/lib/site-nav";
import { publicPaths } from "@/lib/sitemap";
import { baseCopy } from "@/server/translate";

const links = mainMenu.flatMap((item) =>
  isGroup(item) ? [...(item.route ?? []), ...item.links] : [item],
);

describe("the header menu", () => {
  it("has every page once and no page twice", () => {
    const to = links.map((link) => link.to);
    expect(new Set(to).size).toBe(to.length);
    // Home is the logo, and the privacy notice belongs to the footer.
    const pages = publicPaths.filter(
      (path) => !["/", "/privacy"].includes(path),
    );
    expect([...to].sort()).toEqual([...pages].sort());
  });

  it("keeps the notice board in the bar itself, in every language", () => {
    expect(
      mainMenu.some((item) => !isGroup(item) && item.to === "/notices"),
    ).toBe(true);
    for (const code of allLocales)
      if (code !== "en")
        expect(baseCopy(code)["Notice board"], code).toBeTruthy();
  });

  it("reads in Bangla and Arabic", () => {
    const labels = [
      ...links.map((link) => link.label),
      ...mainMenu.filter(isGroup).map((group) => group.heading),
    ];
    for (const locale of ["bn", "ar"]) {
      const words = new Set(
        Object.keys(baseCopy(locale)).map((key) => key.toLowerCase()),
      );
      for (const label of labels)
        expect(words.has(label.toLowerCase()), `${locale}: ${label}`).toBe(
          true,
        );
    }
  });
});
