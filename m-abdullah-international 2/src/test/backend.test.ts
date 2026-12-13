import { describe, expect, it } from "vitest";

import { rolePermissions } from "@/lib/domain";
import {
  applicationSchema,
  jobInputSchema,
  statusLookupSchema,
  storyInputSchema,
} from "@/lib/schemas";
import { MemoryRepository } from "@/server/repository-memory";
import { newReference } from "@/server/repository";

const validApplication = {
  fullName: "Rafiqul Islam",
  phone: "+8801840050041",
  presentAddress: "Mirpur, Dhaka",
  education: "SSC",
  experience: "Six years as a mason in Dhaka",
  passportStatus: "I hold a valid passport",
  consent: true,
};

describe("application validation", () => {
  it("accepts a complete application", () => {
    expect(applicationSchema.safeParse(validApplication).success).toBe(true);
  });

  it("refuses a submission with the consent box unticked", () => {
    const result = applicationSchema.safeParse({
      ...validApplication,
      consent: false,
    });
    expect(result.success).toBe(false);
  });

  it("refuses a phone number that is not one", () => {
    const result = applicationSchema.safeParse({
      ...validApplication,
      phone: "call me",
    });
    expect(result.success).toBe(false);
  });

  it("leaves optional fields optional", () => {
    const result = applicationSchema.safeParse({
      ...validApplication,
      email: "",
      whatsapp: "",
    });
    expect(result.success).toBe(true);
  });
});

describe("consent gate on success stories", () => {
  const base = {
    displayName: "Hasan",
    occupation: "Welder",
    story: "I trained at the centre and went to Qatar.",
  };

  it("refuses to publish a story with no consent recorded", () => {
    const result = storyInputSchema.safeParse({
      ...base,
      consentRecorded: false,
      published: true,
    });
    expect(result.success).toBe(false);
  });

  it("allows an unpublished story with no consent yet", () => {
    const result = storyInputSchema.safeParse({
      ...base,
      consentRecorded: false,
      published: false,
    });
    expect(result.success).toBe(true);
  });

  it("allows publication once consent is recorded", () => {
    const result = storyInputSchema.safeParse({
      ...base,
      consentRecorded: true,
      published: true,
    });
    expect(result.success).toBe(true);
  });
});

describe("role permissions", () => {
  it("keeps candidate records away from content editors", () => {
    expect(rolePermissions.content_editor.candidates).toBe(false);
    expect(rolePermissions.translation_reviewer.candidates).toBe(false);
  });

  it("gives recruitment officers candidates and circulars, not staff accounts", () => {
    expect(rolePermissions.recruitment_officer.candidates).toBe(true);
    expect(rolePermissions.recruitment_officer.jobs).toBe(true);
    expect(rolePermissions.recruitment_officer.staff).toBe(false);
  });

  it("gives super administrators everything", () => {
    expect(Object.values(rolePermissions.super_admin).every(Boolean)).toBe(
      true,
    );
  });
});

describe("reference numbers", () => {
  it("reads back over the phone without ambiguous characters", () => {
    const reference = newReference(new Date("2026-06-01"));
    expect(reference).toMatch(/^MAI-2026-[ACDEFGHJKLMNPQRTUVWXY349]{12}$/);
    // The random part avoids O/0, I/1, S/5 and B/8 — the pairs people
    // mishear on the phone and mis-write on a form.
    const tail = reference.split("-")[2]!;
    expect(tail).not.toMatch(/[OISB0158]/);
  });

  it("does not repeat itself", () => {
    const seen = new Set(Array.from({ length: 200 }, () => newReference()));
    expect(seen.size).toBe(200);
  });

  it("is matched case-insensitively on lookup", () => {
    const parsed = statusLookupSchema.parse({ reference: "mai-2026-acdef" });
    expect(parsed.reference).toBe("MAI-2026-ACDEF");
  });
});

describe("the store", () => {
  it("keeps a submitted application findable by its reference", async () => {
    const repo = new MemoryRepository();
    const { reference } = await repo.createApplication(
      applicationSchema.parse(validApplication),
      null,
    );

    const found = await repo.lookupApplication(reference);
    expect(found?.stage).toBe("received");

    const missing = await repo.lookupApplication("MAI-2026-XXXXX");
    expect(missing).toBeNull();
  });

  it("tells a candidate nothing but their own stage", async () => {
    const repo = new MemoryRepository();
    const { reference } = await repo.createApplication(
      applicationSchema.parse(validApplication),
      null,
    );
    const found = await repo.lookupApplication(reference);
    // No name, no phone, no notes: a reference number is not a password.
    expect(Object.keys(found ?? {}).sort()).toEqual([
      "reference",
      "stage",
      "submittedAt",
    ]);
  });

  it("moves an application through the stages", async () => {
    const repo = new MemoryRepository();
    await repo.createApplication(
      applicationSchema.parse(validApplication),
      null,
    );
    const [application] = await repo.listApplications();
    expect(application).toBeDefined();

    await repo.setApplicationStage(
      null,
      application!.id,
      "shortlisted",
      "Trade tested",
    );
    const updated = await repo.getApplication(application!.id);
    expect(updated?.stage).toBe("shortlisted");
    expect(updated?.internalNotes).toBe("Trade tested");
  });

  it("keeps drafts off the public list and closed circulars out of the active one", async () => {
    const repo = new MemoryRepository();
    const values = jobInputSchema.parse({
      slug: "draft-circular",
      title: "Draft circular",
      countrySlug: "qatar",
      categorySlug: "construction",
      status: "draft",
      vacancies: 5,
      summary: "Not ready yet",
      benefits: "",
      qualifications: "",
      documents: "",
      experience: "",
      hours: "",
      contract: "",
      interview: "",
    });
    await repo.saveJob(null, values);

    const live = await repo.listJobs();
    expect(live.some((job) => job.slug === "draft-circular")).toBe(false);
    expect(live.every((job) => job.status !== "closed")).toBe(true);

    const archive = await repo.listJobs({ includeClosed: true });
    expect(archive.some((job) => job.status === "closed")).toBe(true);
  });

  it("publishes an employer's name only when they approved it", async () => {
    const repo = new MemoryRepository();
    const base = {
      slug: "named-employer",
      title: "Site engineers",
      countrySlug: "qatar",
      categorySlug: "construction",
      status: "open" as const,
      vacancies: 2,
      summary: "Engineers for a contractor",
      benefits: "",
      qualifications: "",
      documents: "",
      experience: "",
      hours: "",
      contract: "",
      interview: "",
      employer: "Gulf Contracting Co.",
    };

    const withheld = await repo.saveJob(
      null,
      jobInputSchema.parse({ ...base, employerPublished: false }),
    );
    expect(withheld.employer).toBeUndefined();

    const approved = await repo.saveJob(
      null,
      jobInputSchema.parse({ ...base, employerPublished: true }),
    );
    expect(approved.employer).toBe("Gulf Contracting Co.");
  });

  it("hides a story until it is both consented and published", async () => {
    const repo = new MemoryRepository();
    await repo.saveStory(
      null,
      storyInputSchema.parse({
        displayName: "Hasan",
        occupation: "Welder",
        story: "I trained here first.",
        consentRecorded: true,
        published: false,
      }),
    );
    expect(await repo.listStories()).toHaveLength(0);

    const [stored] = await repo.adminListStories();
    await repo.saveStory(
      null,
      storyInputSchema.parse({
        displayName: "Hasan",
        occupation: "Welder",
        story: "I trained here first.",
        consentRecorded: true,
        published: true,
      }),
      stored!.id,
    );
    expect(await repo.listStories()).toHaveLength(1);
  });
});
