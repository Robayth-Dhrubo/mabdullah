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

/**
 * `sample` is true while the app is running on the development store, so the
 * page can say on screen that these are not real circulars.
 */
export const getJobs = createServerFn({ method: "GET" })
  .validator((input: { includeClosed?: boolean } | undefined) => input ?? {})
  .handler(async ({ data }): Promise<{ jobs: Job[]; sample: boolean }> => ({
    jobs: await repository().listJobs({
      includeClosed: data.includeClosed ?? true,
    }),
    sample: !repository().persistent,
  }));

export const getJobBySlug = createServerFn({ method: "GET" })
  .validator((input: { slug: string }) => input)
  .handler(async ({ data }): Promise<Job | null> =>
    repository().getJob(data.slug),
  );

export const getNotices = createServerFn({ method: "GET" }).handler(
  async (): Promise<{ notices: Notice[]; sample: boolean }> => ({
    notices: await repository().listNotices(),
    sample: !repository().persistent,
  }),
);

export const getCourses = createServerFn({ method: "GET" }).handler(
  async (): Promise<Course[]> => repository().listCourses(),
);

export const getStories = createServerFn({ method: "GET" }).handler(
  async (): Promise<Story[]> => repository().listStories(),
);

export const getGallery = createServerFn({ method: "GET" }).handler(
  async (): Promise<MediaAsset[]> => repository().listMedia(),
);

export const getSiteSettings = createServerFn({ method: "GET" }).handler(
  async (): Promise<SettingsInput & { intakeEnabled: boolean }> => ({
    ...(await repository().getSettings()),
    intakeEnabled: intakeAvailable(),
  }),
);

// ------------------------------------------------------------------ writes

function intakeAvailable(): boolean {
  return repository().persistent || process.env["NODE_ENV"] === "development";
}

const intakeUnavailable = {
  ok: false,
  message:
    "Online submissions are temporarily unavailable. Please call the office.",
} as const;

export const submitApplication = createServerFn({ method: "POST" })
  .validator((form: FormData) => form)
  .handler(async ({ data: form }): Promise<SubmitResult> => {
    if (!intakeAvailable()) return intakeUnavailable;
    try {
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
      if (file instanceof File && file.size > 0) {
        if (file.size > CV_MAX_BYTES) {
          return {
            ok: false,
            message: "That CV is larger than 5 MB. Please send a smaller file.",
            fieldErrors: { cv: "Up to 5 MB" },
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
    if (!intakeAvailable()) return intakeUnavailable;
    try {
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
    if (!intakeAvailable()) return intakeUnavailable;
    try {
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
