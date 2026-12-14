import { dictionaryFor } from "@/server/translate";
import { MemoryRepository } from "@/server/repository-memory";
import { saveExample } from "@/server/demo";
import { z } from "zod";
import { intakeApproved } from "@/lib/publication";
import { validUpload } from "@/server/file-check";
import { countryImage } from "@/lib/countries";
/**
 * Server functions the public pages call.
 *
 * Everything here is reachable by anyone, so every one of them validates its
 * input with the shared schema, and the three that write are rate-limited.
 */

import { createServerFn } from "@tanstack/react-start";

import type {
  ApplicationStage,
  Course,
  Job,
  MediaAsset,
  Notice,
  Story,
} from "@/lib/domain";
import {
  applicationSchema,
  CV_MAX_BYTES,
  CV_MIME_TYPES,
  enquirySchema,
  manpowerRequestSchema,
  type SettingsInput,
  statusLookupSchema,
} from "@/lib/schemas";

import { repository } from "@/server/db";
import { notifyOffice } from "@/server/notify";
import { rateLimit, TooManyRequests } from "@/server/rate-limit";
import type { UploadedFile } from "@/server/repository";

export type SubmitResult =
  | { ok: true; reference?: string }
  | { ok: false; message: string; fieldErrors?: Record<string, string> };

function fieldErrors(error: unknown): Record<string, string> {
  const issues = (
    error as { issues?: { path: (string | number)[]; message: string }[] }
  ).issues;
  if (!issues) return {};
  const out: Record<string, string> = {};
  for (const issue of issues) {
    const key = issue.path.join(".");
    if (key && !out[key]) out[key] = issue.message;
  }
  return out;
}

function failed(error: unknown): SubmitResult {
  if (error instanceof TooManyRequests) {
    return { ok: false, message: error.message };
  }
  if (error && typeof error === "object" && "issues" in error) {
    return {
      ok: false,
      message: "Please check the highlighted fields.",
      fieldErrors: fieldErrors(error),
    };
  }
  return {
    ok: false,
    message:
      "Something went wrong saving this. Please try again, or call the office.",
  };
}

/** Pulls plain fields out of a FormData submission. */
function formValues(form: FormData): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [key, value] of form.entries()) {
    if (typeof value === "string") out[key] = value;
  }
  out["consent"] =
    form.get("consent") === "on" || form.get("consent") === "true";
  return out;
}

// ------------------------------------------------------------------ reads

async function catalog() {
  if (!repository().persistent) return { repo: repository(), sample: true };
  const settings = await repository().getSettings();
  return intakeApproved(settings)
    ? { repo: repository(), sample: false }
    : { repo: new MemoryRepository(), sample: true };
}
export const getHomeUpdates = createServerFn({ method: "GET" }).handler(
  async () => {
    const { repo, sample } = await catalog();
    const [jobs, notices] = await Promise.all([
      repo.listJobs({ includeClosed: false }),
      repo.listNotices(),
    ]);
    // Feature the newest open circular for each country, in feed order.
    // The map and hero need only the public summary fields.
    const seen = new Set<string>();
    const featured = jobs.flatMap(
      ({
        country,
        slug,
        title,
        category,
        status,
        vacancies,
        contract,
        img,
      }) => {
        if (seen.has(country)) return [];
        seen.add(country);
        return [
          { country, slug, title, category, status, vacancies, contract, img },
        ];
      },
    );
    return {
      sample,
      jobs: featured,
      notices: notices
        .slice(0, 3)
        .map(({ id, title, kind }) => ({ id, title, kind })),
    };
  },
);
export const getJobs = createServerFn({ method: "GET" })
  .validator((input: { includeClosed?: boolean } | undefined) => input ?? {})
  .handler(async ({ data }): Promise<{ jobs: Job[]; sample: boolean }> => {
    const { repo, sample } = await catalog();
    return {
      jobs: await repo.listJobs({ includeClosed: data.includeClosed ?? true }),
      sample,
    };
  });
export const getJobBySlug = createServerFn({ method: "GET" })
  .validator((input: { slug: string }) => input)
  .handler(async ({ data }): Promise<Job | null> =>
    (await catalog()).repo.getJob(data.slug),
  );
export const getNotices = createServerFn({ method: "GET" }).handler(
  async (): Promise<{ notices: Notice[]; sample: boolean }> => {
    const { repo, sample } = await catalog();
    return { notices: await repo.listNotices(), sample };
  },
);
export const submitExample = createServerFn({ method: "POST" })
  .validator((input: unknown) =>
    z
      .object({ kind: z.enum(["application", "candidate", "employer"]) })
      .strict()
      .parse(input),
  )
  .handler(async ({ data }): Promise<SubmitResult> => {
    try {
      if (!repository().persistent || (await intakeAvailable()))
        return { ok: false, message: "Demo submissions are closed." };
      await rateLimit("demo", 12, 60);
      return { ok: true, ...(await saveExample(repository(), data.kind)) };
    } catch (e) {
      return failed(e);
    }
  });
export const getCourses = createServerFn({ method: "GET" }).handler(
  async (): Promise<Course[]> => repository().listCourses(),
);

export const getStories = createServerFn({ method: "GET" }).handler(
  async (): Promise<Story[]> => repository().listStories(),
);

export const getGallery = createServerFn({ method: "GET" }).handler(
  async (): Promise<MediaAsset[]> => repository().listMedia(),
);

async function publicDestinations() {
  const rows = await repository().adminListDestinations();
  return rows
    .filter((c) => c.active || c.isTarget)
    .map((c) => ({
      ...c,
      // Older destination records stored a status label in the region field.
      region: c.region === "Target market" ? "" : c.region,
      img: countryImage(c.slug),
    }));
}
export const getDestinations = createServerFn({ method: "GET" }).handler(() =>
  publicDestinations(),
);
export const getSiteSettings = createServerFn({ method: "GET" }).handler(
  async () => {
    const [settings, destinations, trades, copy] = await Promise.all([
      repository().getSettings(),
      publicDestinations(),
      repository().adminListTradeGroups(),
      dictionaryFor("en"),
    ]);
    return {
      ...settings,
      copy,
      destinations,
      trades,
      demo: repository().persistent && !intakeApproved(settings),
      intakeEnabled: await intakeAvailable(settings),
    };
  },
);
async function intakeAvailable(settings?: SettingsInput) {
  if (!repository().persistent)
    return process.env["NODE_ENV"] === "development";
  return intakeApproved(settings ?? (await repository().getSettings()));
}
const intakeUnavailable = {
  ok: false,
  message:
    "Online submissions are temporarily unavailable. Please call the office.",
} as const;

export const submitApplication = createServerFn({ method: "POST" })
  .validator((form: FormData) => form)
  .handler(async ({ data: form }): Promise<SubmitResult> => {
    try {
      if (!(await intakeAvailable())) return intakeUnavailable;
      await rateLimit("application", 5, 60);
      const input = applicationSchema.parse(formValues(form));

      if (input.jobSlug) {
        const job = await repository().getJob(input.jobSlug);
        if (!job || (job.status !== "open" && job.status !== "closing-soon")) {
          return {
            ok: false,
            message:
              "That circular is no longer accepting applications. Select an open circular or register generally.",
            fieldErrors: { jobSlug: "Select an open circular" },
          };
        }
      }

      const file = form.get("cv");
      let cv: UploadedFile | null = null;
      if (!(file instanceof File) || !file.size)
        return {
          ok: false,
          message: "Select a CV to upload.",
          fieldErrors: { cv: "A document is required" },
        };
      if (file instanceof File && file.size > 0) {
        if (file.size > CV_MAX_BYTES) {
          return {
            ok: false,
            message: "That CV is larger than 4 MB. Please send a smaller file.",
            fieldErrors: { cv: "Up to 4 MB" },
          };
        }
        if (
          !CV_MIME_TYPES.includes(file.type as (typeof CV_MIME_TYPES)[number])
        ) {
          return {
            ok: false,
            message: "Please upload your CV as a PDF or a Word document.",
            fieldErrors: { cv: "PDF or Word only" },
          };
        }
        cv = {
          name: file.name,
          type: file.type,
          size: file.size,
          bytes: new Uint8Array(await file.arrayBuffer()),
        };
      }

      if (cv && !validUpload(cv, "cv"))
        return {
          ok: false,
          message:
            "The document does not match its file type. Export a new PDF or Word file.",
          fieldErrors: { cv: "Invalid document" },
        };
      const { reference } = await repository().createApplication(input, cv);
      await notifyOffice(
        `New application ${reference}`,
        `A candidate has applied. Reference ${reference}. Open the dashboard to review it — this message deliberately carries no personal details.`,
      );
      return { ok: true, reference };
    } catch (error) {
      return failed(error);
    }
  });

export const submitEnquiry = createServerFn({ method: "POST" })
  .validator((input: unknown) => input)
  .handler(async ({ data }): Promise<SubmitResult> => {
    try {
      if (!(await intakeAvailable())) return intakeUnavailable;
      await rateLimit("enquiry", 8, 60);
      const input = enquirySchema.parse(data);
      await repository().createEnquiry("candidate", input);
      await notifyOffice(
        "New website enquiry",
        "An enquiry arrived through the contact form. Open the dashboard to read it.",
      );
      return { ok: true };
    } catch (error) {
      return failed(error);
    }
  });

export const submitManpowerRequest = createServerFn({ method: "POST" })
  .validator((input: unknown) => input)
  .handler(async ({ data }): Promise<SubmitResult> => {
    try {
      if (!(await intakeAvailable())) return intakeUnavailable;
      await rateLimit("manpower", 8, 60);
      const input = manpowerRequestSchema.parse(data);
      await repository().createEnquiry("employer", input);
      await notifyOffice(
        `Manpower requirement from ${input.company}`,
        "An employer has sent a requirement. Open the dashboard to read it.",
      );
      return { ok: true };
    } catch (error) {
      return failed(error);
    }
  });

export type StatusAnswer =
  | {
      found: true;
      reference: string;
      stage: ApplicationStage;
      submittedAt: string;
      jobTitle?: string;
    }
  | { found: false; message: string };

export const lookupStatus = createServerFn({ method: "POST" })
  .validator((input: unknown) => input)
  .handler(async ({ data }): Promise<StatusAnswer> => {
    try {
      if (!repository().persistent && !(await intakeAvailable()))
        return { found: false, message: intakeUnavailable.message };
      // Tighter than the forms: a lookup endpoint is how you enumerate
      // reference numbers, so it gets a short leash.
      await rateLimit("status", 10, 15);
      const { reference } = statusLookupSchema.parse(data);
      const result = await repository().lookupApplication(reference);
      if (!result) {
        return {
          found: false,
          message:
            "We could not find that reference number. Check it against the confirmation you were given, or call the office.",
        };
      }
      return { found: true, ...result };
    } catch (error) {
      if (error instanceof TooManyRequests) {
        return { found: false, message: error.message };
      }
      return {
        found: false,
        message: "Enter the reference number exactly as it was given to you.",
      };
    }
  });
