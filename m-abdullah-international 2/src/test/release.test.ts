import { describe, it, expect } from "vitest";
import { fictionalCV, saveExample } from "@/server/demo";
import { validUpload } from "@/server/file-check";
import { MemoryRepository } from "@/server/repository-memory";
import {
  publicStatus,
  officeDate,
  publicationTime,
  intakeApproved,
} from "@/lib/publication";
import { enquirySchema, settingsSchema } from "@/lib/schemas";

describe("Publication and consent", () => {
  it("keeps a job open through its last Dhaka day", () => {
    expect(
      publicStatus("open", "2026-12-16", new Date("2026-12-16T17:59:59Z")),
    ).toBe("closing-soon");
    expect(
      publicStatus("open", "2026-12-16", new Date("2026-12-16T18:00:00Z")),
    ).toBe("closed");
    expect(publicStatus("draft", "2020-01-01")).toBe("draft");
  });
  it("round trips scheduled dates with inclusive expiry", () => {
    const start = publicationTime("2026-12-16");
    const end = publicationTime("2026-12-16", true);
    expect(start).toBe("2026-12-15T18:00:00.000Z");
    expect(officeDate(start)).toBe(officeDate(end, true));
    expect(() => publicationTime("2026-02-30")).toThrow();
  });
  it("keeps personal intake closed by default", () => {
    expect(intakeApproved({})).toBe(false);
    expect(intakeApproved({ intakeApproved: true })).toBe(false);
    expect(intakeApproved({ intakeApproved: true, retention: "One day" })).toBe(
      true,
    );
  });
  it("requires consent and rejects unsafe contact links", () => {
    expect(
      enquirySchema.safeParse({
        name: "Demo",
        phone: "0000000",
        message: "Example",
      }).success,
    ).toBe(false);
    expect(
      settingsSchema.safeParse({ mapsMain: "javascript:alert(1)" }).success,
    ).toBe(false);
  });
});
describe("Fictional submissions", () => {
  it("builds a valid PDF and rejects renamed or mismatched files", () => {
    const pdf = fictionalCV();
    expect(validUpload(pdf, "cv")).toBe(true);
    expect(validUpload({ ...pdf, name: "demo.doc" }, "cv")).toBe(false);
    expect(validUpload({ ...pdf, bytes: new Uint8Array([0, 1]) }, "cv")).toBe(
      false,
    );
    expect(validUpload(pdf, "image")).toBe(false);
  });
  it("stores a demo with a trackable receipt and private document", async () => {
    const repo = new MemoryRepository();
    const result = await saveExample(repo, "application");
    expect(result).toHaveProperty("reference");
    const [a] = await repo.listApplications();
    expect(a?.hasCv).toBe(true);
    expect((await repo.lookupApplication(a!.reference))?.stage).toBe(
      "received",
    );
  });
  it("keeps employer requests and general enquiries distinct", async () => {
    const repo = new MemoryRepository();
    await saveExample(repo, "candidate");
    await saveExample(repo, "employer");
    expect((await repo.listEnquiries()).map((e) => e.kind).sort()).toEqual([
      "candidate",
      "employer",
    ]);
  });
});

import { matchesInvitation } from "@/server/first-staff";
it("rejects unrelated and expired staff links", async () => {
  expect(
    await matchesInvitation("0".repeat(64), "test@example.invalid", 0),
  ).toBe(false);
  expect(
    await matchesInvitation(
      "0".repeat(64),
      "test@example.invalid",
      Date.parse("2026-12-16"),
    ),
  ).toBe(false);
});

import { preferredLanguage, localePath } from "@/lib/language";
import { baseCopy } from "@/server/translate";
describe("Automatic language selection", () => {
  it("preserves explicit choice over the hosting location", () => {
    expect(
      preferredLanguage(
        new Headers({
          "x-vercel-ip-country": "SA",
          cookie: "foo=bar; mai_lang=en",
        }),
      ),
    ).toBe("en");
    expect(
      preferredLanguage(new Headers({ "x-vercel-ip-country": "BD" })),
    ).toBe("bn");
    expect(
      preferredLanguage(new Headers({ "x-vercel-ip-country": "SA" })),
    ).toBe("ar");
  });
  it("uses weighted supported browser preferences and English fallback", () => {
    expect(
      preferredLanguage(
        new Headers({ "accept-language": "fr;q=0.2, en;q=0.4, ar-SA;q=0.9" }),
      ),
    ).toBe("ar");
    expect(
      preferredLanguage(new Headers({ "accept-language": "ja-JP, bn;q=0" })),
    ).toBe("ja");
  });
  it("keeps query parameters and anchors", () => {
    expect(localePath("/ar/apply?job=operator#form", "bn")).toBe(
      "/bn/apply?job=operator#form",
    );
    expect(localePath("/bn?ref=1", "en")).toBe("/?ref=1");
  });
  it("ships the same core phrases for Bangla and Arabic", () => {
    expect(Object.keys(baseCopy("bn"))).toEqual(Object.keys(baseCopy("ar")));
    expect(baseCopy("bn")["Menu"]).toBe("মেনু");
    expect(baseCopy("ar")["Menu"]).toBe("القائمة");
  });
});
