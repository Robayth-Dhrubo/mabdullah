import { describe, it, expect } from "vitest";
import { publishedCopy, pageChange, pageFields } from "@/server/page-copy";
import { localizedCopy } from "@/lib/i18n";
import {
  baseCopy,
  dictionaryFor,
  correct,
  reviewSources,
} from "@/server/translate";
import {
  approvedLink,
  mediaInputSchema,
  noticeInputSchema,
  storyInputSchema,
} from "@/lib/schemas";
import { stageLabel, stageExplanation, rolePermissions } from "@/lib/domain";
import { MemoryRepository } from "@/server/repository-memory";

describe("Publishing and permissions", () => {
  it("offers unique, non-empty page fields and ignores unknown keys", () => {
    expect(new Set(pageFields.map((f) => f.id)).size).toBe(pageFields.length);
    expect(new Set(pageFields.map((f) => f.source)).size).toBe(
      pageFields.length,
    );
    expect(pageChange.safeParse({ id: "privacy", value: "Test" }).success).toBe(
      false,
    );
    expect(
      pageChange.safeParse({ id: "home.introduction", value: "  " }).success,
    ).toBe(false);
    expect(publishedCopy({ "Registered Recruitment Licence": "Live" })).toEqual(
      {},
    );
    expect(
      pageFields.every(
        (f) => pageChange.safeParse({ id: f.id, value: f.source }).success,
      ),
    ).toBe(true);
  });
  it("uses revised English until that revision has a translation", () => {
    expect(
      localizedCopy({ old: "old translation" }, { old: "updated" })["old"],
    ).toBe("updated");
    expect(
      localizedCopy(
        { old: "old translation", updated: "new translation" },
        { old: "updated" },
      )["old"],
    ).toBe("new translation");
  });
  it("adds the updated phrase to the translation queue and restores the original", async () => {
    const { id, source } = pageFields[0]!;
    try {
      await correct("en", id, "Test introduction");
      expect((await dictionaryFor("en"))[source]).toBe("Test introduction");
      const review = await reviewSources("bn");
      expect(review).toContain("Test introduction");
      expect(review).not.toContain(source);
    } finally {
      await correct("en", id, source);
    }
    expect((await dictionaryFor("en"))[source]).toBeUndefined();
  });
  it("limits media and document links to HTTPS without embedded credentials", () => {
    for (const url of [
      "data:text/html,hello",
      "javascript:test",
      "http://example.com",
      "https://user@example.com",
      "/relative",
    ]) {
      expect(approvedLink.safeParse(url).success).toBe(false);
    }
    expect(approvedLink.parse("https://example.invalid/notice.pdf")).toBe(
      "https://example.invalid/notice.pdf",
    );
    expect(approvedLink.safeParse("").success).toBe(true);
    expect(
      mediaInputSchema.safeParse({
        category: "office",
        alt: "",
        published: true,
      }).success,
    ).toBe(false);
    expect(
      mediaInputSchema.safeParse({
        category: "other",
        alt: "Example",
        published: true,
      }).success,
    ).toBe(false);
  });
  it("preserves notices and approved video links when edited", async () => {
    const repo = new MemoryRepository();
    const url = "https://example.invalid/approved";
    const notice = await repo.saveNotice(
      null,
      noticeInputSchema.parse({
        title: "Example notice",
        attachmentUrl: url,
        kind: "Office",
        body: "Office opening hours",
      }),
    );
    expect(notice.attachmentUrl).toBe(url);
    await repo.saveMedia(
      null,
      mediaInputSchema.parse({
        alt: "Training day",
        category: "events",
        published: true,
        videoUrl: url,
      }),
      null,
    );
    const [asset] = await repo.adminListMedia();
    expect(asset?.videoUrl).toBe(url);
    expect(
      storyInputSchema.safeParse({
        displayName: "Example",
        story: "Example quote",
        mediaUrl: url,
        published: true,
        consentRecorded: false,
      }).success,
    ).toBe(false);
  });
  it("allows editors to publish notices while restricting accounts and CV access", () => {
    expect(rolePermissions.content_editor.notices).toBe(true);
    expect(rolePermissions.content_editor.staff).toBe(false);
    expect(rolePermissions.content_editor.candidates).toBe(false);
    expect(rolePermissions.translation_reviewer.notices).toBe(false);
    expect(rolePermissions.recruitment_officer.staff).toBe(false);
  });
});

describe("Public language coverage", () => {
  it("keeps the Bangla and Arabic source phrases in sync", () => {
    expect(Object.keys(baseCopy("bn")).sort()).toEqual(
      Object.keys(baseCopy("ar")).sort(),
    );
  });

  it.each(["bn", "ar"])(
    "covers status explanations, privacy details and closed forms in %s",
    (locale) => {
      const dictionary = baseCopy(locale);
      for (const phrase of [
        ...Object.values(stageLabel),
        ...Object.values(stageExplanation),
        "Your present address",
        "Your name, phone number, WhatsApp number and email address",
        "Online applications are not open yet. Please contact the office before sending documents.",
        "We keep CVs and enquiries only for as long as recruitment needs them. The exact period is shown here before online applications open.",
        "Online applications are not open yet. Apply by phone, WhatsApp or at our office.",
        "Submit your CV",
      ]) {
        expect(dictionary[phrase]?.trim(), phrase).toBeTruthy();
        expect(dictionary[phrase], phrase).not.toEqual(phrase);
      }
    },
  );
});
