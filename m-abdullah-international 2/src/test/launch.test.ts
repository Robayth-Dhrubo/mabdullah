import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { oldSiteRedirect } from "@/lib/old-site";
import { publicPaths } from "@/lib/sitemap";
import { consentVersion, dueForReview } from "@/lib/publication";
import {
  applicationSchema,
  enquirySchema,
  settingsSchema,
} from "@/lib/schemas";
import { MemoryRepository } from "@/server/repository-memory";
import { SupabaseRepository, isStarter } from "@/server/repository-supabase";
import {
  starterAllowed,
  withoutStarter,
  withoutStarterHours,
} from "@/server/starter";
import { withSecurityHeaders } from "../server";
import { pdfFile } from "./pdf-file";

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
    expect(consentVersion({})).toMatch(/-draft$/);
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
        pdfFile(),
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

it("reports settings that cannot be read instead of treating them as empty", async () => {
  db.client = fakeClient({
    settings: { data: null, error: new Error("timeout") },
  }).client;
  await expect(new SupabaseRepository().getSettings()).rejects.toThrow(
    "timeout",
  );
  db.client = fakeClient({ settings: { data: null, error: null } }).client;
  await expect(new SupabaseRepository().getSettings()).resolves.toEqual({});
});

describe("starter content", () => {
  const rows = [{ slug: "loaded", starter: true }, { slug: "saved-by-staff" }];

  it("is told apart from real entries by its author and its loading date", () => {
    const loaded = { created_at: "2026-12-25T05:28:10.64351+00:00" };
    expect(isStarter(loaded)).toBe(true);
    // A job read through a notice arrives without its date.
    expect(isStarter({})).toBe(true);
    expect(isStarter({ ...loaded, updated_by: "a member of staff" })).toBe(
      false,
    );
    expect(isStarter({ created_at: "2026-12-27T00:30:00+00:00" })).toBe(false);
  });

  it("never appears on the company's own address", async () => {
    for (const host of [
      "mabdint.com",
      "www.mabdint.com",
      "vercel.app.evil.com",
    ])
      expect(await withoutStarter(rows, host), host).toEqual([rows[1]]);
  });

  it("keeps invented opening hours off the company's address until staff save them", () => {
    const hours = { openingHours: "10 to 6", whatsapp: "+8801000000000" };
    const loaded = { ...hours, starter: true };
    expect(withoutStarterHours(loaded, "mabdullah.vercel.app")).toEqual(hours);
    expect(withoutStarterHours(loaded, "mabdint.com")).toEqual({
      whatsapp: hours.whatsapp,
    });
    expect(withoutStarterHours(hours, "mabdint.com")).toEqual(hours);
  });

  it("shows on the private address only until real applications open", () => {
    const host = "mabdullah.vercel.app";
    expect(starterAllowed(host, {})).toBe(true);
    expect(
      starterAllowed(host, { intakeApproved: true, retention: "A year" }),
    ).toBe(false);
  });
});

it("shows no jobs, rather than invented ones, when a live site loses its database", async () => {
  vi.stubEnv("NODE_ENV", "production");
  vi.resetModules();
  const { MemoryRepository: Live } = await import("@/server/repository-memory");
  vi.unstubAllEnvs();
  expect(await new Live().listJobs({ includeClosed: true })).toEqual([]);
  expect(await new Live().listNotices()).toEqual([]);
});

describe("security headers", () => {
  const at = (hostname: string, pathname: string) => ({ hostname, pathname });
  beforeEach(() => vi.stubEnv("VERCEL", "1"));
  afterEach(() => vi.unstubAllEnvs());

  it("refuse framing on the deployed site and hide dashboard addresses", () => {
    const page = withSecurityHeaders(
      new Response(),
      at("mabdint.com", "/jobs"),
    ).headers;
    expect(page.get("x-frame-options")).toBe("DENY");
    expect(page.get("content-security-policy")).toContain(
      "frame-ancestors 'none'",
    );
    expect(page.get("x-content-type-options")).toBe("nosniff");
    expect(
      withSecurityHeaders(
        new Response(),
        at("mabdint.com", "/admin/login"),
      ).headers.get("referrer-policy"),
    ).toBe("no-referrer");
  });

  it("keep the Vercel address out of search engines, and the company's in", () => {
    const robots = (hostname: string) =>
      withSecurityHeaders(new Response(), at(hostname, "/")).headers.get(
        "x-robots-tag",
      );
    expect(robots("mabdullah.vercel.app")).toContain("noindex");
    expect(robots("mabdint.com")).toBeNull();
  });

  it("leave the Lovable preview frame working", () => {
    vi.stubEnv("VERCEL", "");
    expect(
      withSecurityHeaders(new Response(), at("mabdint.com", "/")).headers.has(
        "x-frame-options",
      ),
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
