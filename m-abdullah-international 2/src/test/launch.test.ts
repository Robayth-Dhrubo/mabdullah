import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { oldSiteRedirect } from "@/lib/old-site";
import { publicPaths } from "@/lib/sitemap";
import { consentVersion, dueForReview } from "@/lib/publication";
import {
  applicationSchema,
  enquirySchema,
  settingsSchema,
} from "@/lib/schemas";
import { fictionalCV } from "@/server/demo";
import { MemoryRepository } from "@/server/repository-memory";
import { SupabaseRepository } from "@/server/repository-supabase";
import { withSecurityHeaders } from "../server";

const db = vi.hoisted(() => ({ client: null as unknown }));
vi.mock("@/server/supabase", () => ({ serviceClient: () => db.client }));

/** Records each call in order and answers with the given results. */
function fakeClient(results: {
  settings?: { data: unknown; error: unknown };
  removeError?: unknown;
}) {
  const calls: string[] = [];
  const client = {
    storage: {
      from: () => ({
        remove: async ([path]: string[]) => {
          calls.push("file:" + path);
          return { error: results.removeError ?? null };
        },
      }),
    },
    from: (table: string) => ({
      select: () => ({
        eq: () => ({
          maybeSingle: async () =>
            table === "site_settings"
              ? results.settings
              : { data: { cv_path: "applications/a/cv.pdf" }, error: null },
        }),
      }),
      delete: () => ({
        eq: async () => {
          calls.push("row:" + table);
          return { error: null };
        },
      }),
      insert: async (row: { action: string }) => {
        calls.push("audit:" + row.action);
        return { error: null };
      },
    }),
  };
  return { calls, client };
}

describe("consent records", () => {
  it("identify the retention terms the candidate actually saw", () => {
    const year = consentVersion({ intakeApproved: true, retention: "A year" });
    const month = consentVersion({
      intakeApproved: true,
      retention: "A month",
    });
    expect(year).not.toBe(month);
    expect(year).toBe(
      consentVersion({ intakeApproved: true, retention: " A year " }),
    );
    expect(consentVersion({})).toMatch(/-demo$/);
  });

  it("flag records after the review period the office chose", () => {
    const now = Date.parse("2026-12-31T00:00:00Z");
    expect(dueForReview("2026-12-29T00:00:00Z", undefined, now)).toBe(true);
    expect(dueForReview("2026-12-29T00:00:00Z", 30, now)).toBe(false);
    expect(dueForReview("2026-12-01T00:00:00Z", 30, now)).toBe(true);
    expect(settingsSchema.safeParse({ retentionDays: 0 }).success).toBe(false);
  });
});

describe("deleting candidate data", () => {
  it("removes the application and the enquiry that were chosen, and no other", async () => {
    const repo = new MemoryRepository();
    const person = { phone: "+8801840050041", consent: true };
    for (const fullName of ["First", "Second"]) {
      await repo.createApplication(
        applicationSchema.parse({
          ...person,
          fullName,
          presentAddress: "Mirpur, Dhaka",
          education: "SSC",
          experience: "Six years as a mason",
          passportStatus: "Valid",
        }),
        fictionalCV(),
      );
      await repo.createEnquiry(
        "candidate",
        enquirySchema.parse({ ...person, name: fullName, message: "Question" }),
      );
    }
    const application = (await repo.listApplications()).find(
      (row) => row.fullName === "First",
    )!;
    const enquiry = (await repo.listEnquiries()).find(
      (row) => row.name === "First",
    )!;
    await repo.deleteApplication(null, application.id);
    await repo.deleteEnquiry(null, enquiry.id);
    expect((await repo.listApplications()).map((r) => r.fullName)).toEqual([
      "Second",
    ]);
    expect((await repo.listEnquiries()).map((r) => r.name)).toEqual(["Second"]);
    expect(await repo.lookupApplication(application.reference)).toBeNull();
  });

  it("deletes the CV before the record, and records who did it", async () => {
    const { calls, client } = fakeClient({});
    db.client = client;
    await new SupabaseRepository().deleteApplication(null, "1");
    expect(calls).toEqual([
      "file:applications/a/cv.pdf",
      "row:applications",
      "audit:application.delete",
    ]);
  });

  it("keeps the record when the CV could not be deleted", async () => {
    const { calls, client } = fakeClient({ removeError: new Error("offline") });
    db.client = client;
    await expect(
      new SupabaseRepository().deleteApplication(null, "1"),
    ).rejects.toThrow("offline");
    expect(calls).toEqual(["file:applications/a/cv.pdf"]);
  });
});

it("does not fall back to demo mode when the settings cannot be read", async () => {
  db.client = fakeClient({
    settings: { data: null, error: new Error("timeout") },
  }).client;
  await expect(new SupabaseRepository().getSettings()).rejects.toThrow(
    "timeout",
  );
  db.client = fakeClient({ settings: { data: null, error: null } }).client;
  await expect(new SupabaseRepository().getSettings()).resolves.toEqual({});
});

describe("security headers", () => {
  beforeEach(() => vi.stubEnv("VERCEL", "1"));
  afterEach(() => vi.unstubAllEnvs());

  it("refuse framing on the deployed site and hide dashboard addresses", () => {
    const page = withSecurityHeaders(new Response(), "/jobs").headers;
    expect(page.get("x-frame-options")).toBe("DENY");
    expect(page.get("content-security-policy")).toContain(
      "frame-ancestors 'none'",
    );
    expect(page.get("x-content-type-options")).toBe("nosniff");
    expect(
      withSecurityHeaders(new Response(), "/admin/login").headers.get(
        "referrer-policy",
      ),
    ).toBe("no-referrer");
  });

  it("leave the Lovable preview frame working", () => {
    vi.stubEnv("VERCEL", "");
    expect(
      withSecurityHeaders(new Response(), "/").headers.has("x-frame-options"),
    ).toBe(false);
  });
});

it("sends the old website's addresses to a page that exists, and leaves ours alone", () => {
  for (const [from, to] of [
    ["/about-us/", "/about"],
    ["/contact-us-2/", "/contact"],
    ["/service/air-ticketing/", "/services"],
    ["/Country/japan/", "/countries"],
    ["/Country/saudi-arabia/", "/countries/saudi-arabia"],
  ] as const)
    expect(oldSiteRedirect(from), from).toBe(to);
  for (const path of [...publicPaths, "/admin", "/jobs/faq", "/bn/services"])
    expect(oldSiteRedirect(path), path).toBeNull();
});
