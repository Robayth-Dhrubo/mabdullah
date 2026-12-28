import { describe, expect, it } from "vitest";

import { keepsNumbers } from "@/lib/device-translation";
import { completeLocales, locales } from "@/lib/language";
import { baseCopy } from "@/server/translate";

const placeholders = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();
const written = completeLocales.filter(
  (locale) => !(locales as readonly string[]).includes(locale),
);
const copies = written.map((locale) => [locale, baseCopy(locale)] as const);
const files = import.meta.glob<Record<string, string>>(
  "../server/translations/*.json",
  { eager: true, import: "default" },
);
const texts = new Set(
  Object.values(files).flatMap((file) => Object.keys(file)),
);

describe("Languages the whole website is written in", () => {
  it.each(copies)("%s says the same as the English page", (_, copy) => {
    // Nothing may be missing in one language that another one has.
    expect(texts.size).toBeGreaterThan(1000);
    expect([...texts].filter((text) => !copy[text])).toEqual([]);
    for (const text of texts) {
      const translation = copy[text]!;
      expect(translation.trim(), text).toBe(translation);
      expect(translation, text).not.toMatch(/[–—]/);
      expect(placeholders(translation), text).toEqual(placeholders(text));
      // German joins an abbreviation to the next word: BMET-Freigabe.
      const apart = translation.replace(/\b([A-Z]{2,})-(?=\p{L})/gu, "$1 ");
      expect(keepsNumbers(text, apart), text).toBe(true);
    }
  });
});
