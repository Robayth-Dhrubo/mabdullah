import { describe, expect, it } from "vitest";
import { formatDate, readDate } from "@/lib/dates";

describe("published dates", () => {
  it("names the month in the reader's language and keeps the day and year", () => {
    const date = readDate("25 March 2027")!;
    expect(formatDate(date, "en")).toBe("25 March 2027");
    expect(formatDate(date, "fr")).toBe("25 mars 2027");
    // Never another calendar or other digits, which would not match the paper.
    for (const locale of ["bn", "ar", "fa", "th", "ja", "ne"]) {
      expect(formatDate(date, locale), locale).toMatch(/25/);
      expect(formatDate(date, locale), locale).toMatch(/2027/);
      expect(formatDate(date, locale), locale).not.toMatch(/March/);
    }
  });

  it("leaves anything that is not a full date alone", () => {
    for (const text of ["Stated by the office", "31 February 2027", "March"])
      expect(readDate(text), text).toBeNull();
  });
});
