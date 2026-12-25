import { rolePermissions } from "@/lib/domain";
import { z } from "zod";
import { pageFields, pageChange } from "@/server/page-copy";
import { correct, dictionaryFor } from "@/server/translate";
import { validUpload } from "@/server/file-check";
import {
  isReadable,
  PICTURE,
  pictureWords,
  readIfNew,
} from "@/server/pictures";
import { rateLimit, TooManyRequests } from "@/server/rate-limit";
import { serviceClient } from "@/server/supabase";
/**
 * Server functions behind the dashboard.
 *
 * Every one of them calls requireStaff first. The dashboard hides links a role
 * may not use, but that is cosmetic — this file is where access is decided,
 * because a hidden link is still a reachable endpoint.
 */

import { createServerFn } from "@tanstack/react-start";
import { redirect } from "@tanstack/react-router";

import type {
  Application,
  ApplicationStage,
  Course,
  Destination,
  Enquiry,
  Job,
  MediaAsset,
  Notice,
  StaffMember,
  StaffRole,
  Story,
  TradeGroup,
} from "@/lib/domain";
import {
  mediaInputSchema,
  courseInputSchema,
  destinationInputSchema,
  jobInputSchema,
  loginSchema,
  noticeInputSchema,
  type SettingsInput,
  settingsSchema,
  stageUpdateSchema,
  storyInputSchema,
  tradeGroupInputSchema,
} from "@/lib/schemas";

import {
  actorFor,
  currentStaff,
  devLoginAvailable,
  NotAuthorised,
  type Permission,
  requireStaff,
  signIn,
  signOut,
} from "@/server/auth";
import { repository } from "@/server/db";
import { forget } from "@/server/fresh";
import { databaseStatus } from "@/server/env";
import type { DashboardStats, UploadedFile } from "@/server/repository";

export type WriteResult =
  | { ok: true }
  | { ok: false; message: string; fieldErrors?: Record<string, string> };

/** For a page load: an unauthenticated visitor is sent to the sign-in page. */
async function guard(permission?: Permission): Promise<StaffMember> {
  try {
    return await requireStaff(permission);
  } catch (error) {
    if (error instanceof NotAuthorised) {
      throw redirect({ to: "/admin/login" });
    }
    throw error;
  }
}

/** For a button press: a refusal is a message, not a redirect mid-edit. */
async function attempt(
  permission: Permission,
  run: (staff: StaffMember) => Promise<void>,
): Promise<WriteResult> {
  try {
    const staff = await requireStaff(permission);
    await run(staff);
    forget();
    return { ok: true };
  } catch (error) {
    if (error instanceof NotAuthorised) {
      return { ok: false, message: error.message };
    }
    if (error && typeof error === "object" && "issues" in error) {
      const issues = (
        error as { issues: { path: (string | number)[]; message: string }[] }
      ).issues;
      const out: Record<string, string> = {};
      for (const issue of issues) {
        const key = issue.path.join(".");
        if (key && !out[key]) out[key] = issue.message;
      }
      return {
        ok: false,
        message: "Please check the highlighted fields.",
        fieldErrors: out,
      };
    }
    return {
      ok: false,
      message:
        error instanceof Error
          ? error.message
          : "That change could not be saved.",
    };
  }
}

// ---------------------------------------------------------------- session

export type SessionInfo = {
  staff: StaffMember | null;
  /** False while the app is running on the in-memory development store. */
  persistent: boolean;
  databaseStatus: string;
  devLogin: boolean;
};

export const getSession = createServerFn({ method: "GET" }).handler(
  async (): Promise<SessionInfo> => ({
    staff: await currentStaff(),
    persistent: repository().persistent,
    databaseStatus,
    devLogin: devLoginAvailable(),
  }),
);

export const adminSignIn = createServerFn({ method: "POST" })
  .validator((input: unknown) => input)
  .handler(async ({ data }): Promise<WriteResult> => {
    const parsed = loginSchema.safeParse(data);
    if (!parsed.success) {
      return { ok: false, message: "Enter an email address and a password." };
    }
    try {
      await rateLimit("staff-login", 10, 15);
      // And per account, for guesses spread over many addresses.
      await rateLimit(
        "staff-account",
        30,
        15,
        parsed.data.email.trim().toLowerCase(),
      );
    } catch (error) {
      return {
        ok: false,
        message:
          error instanceof TooManyRequests
            ? error.message
            : "Sign-in is temporarily unavailable.",
      };
    }
    const result = await signIn(parsed.data.email, parsed.data.password);
    return result.ok ? { ok: true } : { ok: false, message: result.message };
  });

export const adminSignOut = createServerFn({ method: "POST" }).handler(
  async (): Promise<WriteResult> => {
    await signOut();
    return { ok: true };
  },
);

export const getStats = createServerFn({ method: "GET" }).handler(
  async (): Promise<DashboardStats> => {
    const staff = await guard();
    const allowed = rolePermissions[staff.role];
    const stats = await repository().stats();
    return {
      newApplications: allowed.candidates ? stats.newApplications : 0,
      unhandledEnquiries: allowed.candidates ? stats.unhandledEnquiries : 0,
      openJobs: allowed.jobs ? stats.openJobs : 0,
      closingSoon: allowed.jobs ? stats.closingSoon : 0,
      liveNotices: allowed.notices ? stats.liveNotices : 0,
      unpublishedStories: allowed.content ? stats.unpublishedStories : 0,
    };
  },
);

// ------------------------------------------------------------------- jobs

export const adminGetJobs = createServerFn({ method: "GET" }).handler(
  async (): Promise<Job[]> => {
    await guard("jobs");
    return repository().adminListJobs();
  },
);

export const adminSaveJob = createServerFn({ method: "POST" })
  .validator((input: { id?: string; values: unknown }) => input)
  .handler(async ({ data }): Promise<WriteResult> =>
    attempt("jobs", async (staff) => {
      const values = jobInputSchema.parse(data.values);
      await repository().saveJob(actorFor(staff), values, data.id);
      await readIfNew(values.posterUrl);
    }),
  );

export const adminDeleteJob = createServerFn({ method: "POST" })
  .validator((input: { id: string }) => input)
  .handler(async ({ data }): Promise<WriteResult> =>
    attempt("jobs", async (staff) => {
      await repository().deleteJob(actorFor(staff), data.id);
    }),
  );

// ---------------------------------------------------------------- notices

export const adminGetNotices = createServerFn({ method: "GET" }).handler(
  async (): Promise<Notice[]> => {
    await guard("notices");
    return repository().adminListNotices();
  },
);

export const adminSaveNotice = createServerFn({ method: "POST" })
  .validator((input: { id?: string; values: unknown }) => input)
  .handler(async ({ data }): Promise<WriteResult> =>
    attempt("notices", async (staff) => {
      const values = noticeInputSchema.parse(data.values);
      await repository().saveNotice(actorFor(staff), values, data.id);
      await readIfNew(values.attachmentUrl);
    }),
  );

export const adminDeleteNotice = createServerFn({ method: "POST" })
  .validator((input: { id: string }) => input)
  .handler(async ({ data }): Promise<WriteResult> =>
    attempt("notices", async (staff) => {
      await repository().deleteNotice(actorFor(staff), data.id);
    }),
  );

// ----------------------------------------------------------- applications

export const adminGetApplications = createServerFn({ method: "GET" })
  .validator((input: { stage?: ApplicationStage } | undefined) => input ?? {})
  .handler(async ({ data }): Promise<Application[]> => {
    await guard("candidates");
    return repository().listApplications(data.stage);
  });

export const adminGetApplication = createServerFn({ method: "GET" })
  .validator((input: { id: string }) => input)
  .handler(async ({ data }): Promise<Application | null> => {
    await guard("candidates");
    return repository().getApplication(data.id);
  });

export const adminSetStage = createServerFn({ method: "POST" })
  .validator((input: unknown) => input)
  .handler(async ({ data }): Promise<WriteResult> =>
    attempt("candidates", async (staff) => {
      const values = stageUpdateSchema.parse(data);
      await repository().setApplicationStage(
        actorFor(staff),
        values.id,
        values.stage,
        values.internalNotes,
      );
    }),
  );

export const adminDeleteApplication = createServerFn({ method: "POST" })
  .validator((input: { id: string }) => input)
  .handler(async ({ data }): Promise<WriteResult> =>
    attempt("candidates", async (staff) => {
      await repository().deleteApplication(actorFor(staff), data.id);
    }),
  );

/**
 * A signed, short-lived link to one CV. Restricted to the two roles that may
 * see candidate documents at all, and never a public URL.
 */
export const adminCvLink = createServerFn({ method: "POST" })
  .validator((input: { id: string }) => input)
  .handler(
    async ({ data }): Promise<{ url: string | null; message?: string }> => {
      let actor;
      try {
        actor = await requireStaff("candidates");
      } catch {
        // Recorded for staff who lack the role. A stranger could otherwise
        // fill the history with thousands of refusals.
        if (repository().persistent && (await currentStaff()))
          await serviceClient()
            .from("audit_log")
            .insert({
              action: "cv.denied",
              entity: "applications",
              entity_id: String(data?.id ?? "").slice(0, 40),
            });
        return {
          url: null,
          message: "Your role cannot open candidate documents.",
        };
      }
      if (repository().persistent) {
        const { error } = await serviceClient().from("audit_log").insert({
          actor: actor.id,
          action: "cv.request",
          entity: "applications",
          entity_id: data.id,
        });
        if (error)
          return {
            url: null,
            message: "Could not record access. Retry later.",
          };
      }
      const url = await repository().cvDownloadUrl(data.id);
      if (url) return { url };
      return {
        url: null,
        message:
          "No CV is stored for this application, or file storage is not configured yet.",
      };
    },
  );

// -------------------------------------------------------------- enquiries

export const adminGetEnquiries = createServerFn({ method: "GET" })
  .validator((input: { handled?: boolean } | undefined) => input ?? {})
  .handler(async ({ data }): Promise<Enquiry[]> => {
    await guard("candidates");
    return repository().listEnquiries(data.handled);
  });

export const adminSetEnquiryHandled = createServerFn({ method: "POST" })
  .validator((input: { id: string; handled: boolean }) => input)
  .handler(async ({ data }): Promise<WriteResult> => {
    try {
      const staff = await requireStaff("candidates");
      await repository().setEnquiryHandled(
        actorFor(staff),
        data.id,
        data.handled,
      );
      return { ok: true };
    } catch (error) {
      return {
        ok: false,
        message:
          error instanceof Error ? error.message : "Could not update that.",
      };
    }
  });

export const adminDeleteEnquiry = createServerFn({ method: "POST" })
  .validator((input: { id: string }) => input)
  .handler(async ({ data }): Promise<WriteResult> =>
    attempt("candidates", async (staff) => {
      await repository().deleteEnquiry(actorFor(staff), data.id);
    }),
  );

// ---------------------------------------------------------------- content

export const adminGetCourses = createServerFn({ method: "GET" }).handler(
  async (): Promise<Course[]> => {
    await guard("content");
    return repository().adminListCourses();
  },
);

export const adminSaveCourse = createServerFn({ method: "POST" })
  .validator((input: { id?: string; values: unknown }) => input)
  .handler(async ({ data }): Promise<WriteResult> =>
    attempt("content", async (staff) => {
      const values = courseInputSchema.parse(data.values);
      await repository().saveCourse(actorFor(staff), values, data.id);
    }),
  );

export const adminDeleteCourse = createServerFn({ method: "POST" })
  .validator((input: { id: string }) => input)
  .handler(async ({ data }): Promise<WriteResult> =>
    attempt("content", async (staff) => {
      await repository().deleteCourse(actorFor(staff), data.id);
    }),
  );

export type AdminStory = Story & {
  countrySlug?: string;
  consentNote?: string;
  published: boolean;
  consentRecorded: boolean;
};

export const adminGetStories = createServerFn({ method: "GET" }).handler(
  async (): Promise<AdminStory[]> => {
    await guard("content");
    return repository().adminListStories();
  },
);

export const adminSaveStory = createServerFn({ method: "POST" })
  .validator((input: { id?: string; values: unknown }) => input)
  .handler(async ({ data }): Promise<WriteResult> =>
    attempt("content", async (staff) => {
      // The schema refuses to publish a story with no consent recorded, and
      // the database has the same rule as a check constraint.
      const values = storyInputSchema.parse(data.values);
      await repository().saveStory(actorFor(staff), values, data.id);
    }),
  );

export const adminDeleteStory = createServerFn({ method: "POST" })
  .validator((input: { id: string }) => input)
  .handler(async ({ data }): Promise<WriteResult> =>
    attempt("content", async (staff) => {
      await repository().deleteStory(actorFor(staff), data.id);
    }),
  );

export const adminGetPages = createServerFn({ method: "GET" }).handler(
  async () => {
    await guard("content");
    const current = await dictionaryFor("en");
    return pageFields.map((field) => ({
      ...field,
      value: current[field.source] ?? field.source,
    }));
  },
);
export const adminPublishPage = createServerFn({ method: "POST" })
  .validator((input: { id: string; value: string }) => input)
  .handler(async ({ data }) =>
    attempt("content", async (staff) => {
      const { id, value } = pageChange.parse(data);
      await correct("en", id, value);
      if (repository().persistent)
        await serviceClient().from("audit_log").insert({
          actor: staff.id,
          action: "page.publish",
          entity: "pages",
          entity_id: id,
        });
    }),
  );

export const adminGetSettings = createServerFn({ method: "GET" }).handler(
  async (): Promise<SettingsInput & { canApprove: boolean }> => {
    const staff = await guard("content");
    return {
      ...(await repository().getSettings()),
      canApprove: staff.role === "super_admin",
    };
  },
);

export const adminSaveSettings = createServerFn({ method: "POST" })
  .validator((input: unknown) => input)
  .handler(async ({ data }): Promise<WriteResult> =>
    attempt("content", async (staff) => {
      const values = settingsSchema.parse(data);
      if (staff.role !== "super_admin") {
        const prior = await repository().getSettings();
        values.retention = prior.retention;
        values.retentionDays = prior.retentionDays;
        values.intakeApproved = prior.intakeApproved;
      }
      if (values.intakeApproved && !values.retention)
        throw new Error(
          "Enter the approved retention terms before enabling submissions.",
        );
      await repository().saveSettings(actorFor(staff), values);
    }),
  );

// --------------------------------------------------- destinations & trades

export const adminGetDestinations = createServerFn({ method: "GET" }).handler(
  async (): Promise<Destination[]> => {
    await guard("jobs");
    return repository().adminListDestinations();
  },
);

export const adminSaveDestination = createServerFn({ method: "POST" })
  .validator((input: { id?: string; values: unknown }) => input)
  .handler(async ({ data }): Promise<WriteResult> =>
    attempt("jobs", async (staff) => {
      const values = destinationInputSchema.parse(data.values);
      await repository().saveDestination(actorFor(staff), values, data.id);
    }),
  );

export const adminDeleteDestination = createServerFn({ method: "POST" })
  .validator((input: { id: string }) => input)
  .handler(async ({ data }): Promise<WriteResult> =>
    attempt("jobs", async (staff) => {
      await repository().deleteDestination(actorFor(staff), data.id);
    }),
  );

export const adminGetTradeGroups = createServerFn({ method: "GET" }).handler(
  async (): Promise<TradeGroup[]> => {
    await guard("jobs");
    return repository().adminListTradeGroups();
  },
);

export const adminSaveTradeGroup = createServerFn({ method: "POST" })
  .validator((input: { id?: string; values: unknown }) => input)
  .handler(async ({ data }): Promise<WriteResult> =>
    attempt("jobs", async (staff) => {
      const values = tradeGroupInputSchema.parse(data.values);
      await repository().saveTradeGroup(actorFor(staff), values, data.id);
    }),
  );

// ------------------------------------------------------------------ media

export const adminGetMedia = createServerFn({ method: "GET" }).handler(
  async (): Promise<(MediaAsset & { published: boolean })[]> => {
    await guard("content");
    return repository().adminListMedia();
  },
);

export const adminSaveMedia = createServerFn({ method: "POST" })
  .validator((form: FormData) => form)
  .handler(async ({ data: form }): Promise<WriteResult> =>
    attempt("content", async (staff) => {
      const file = form.get("file");
      let upload: UploadedFile | null = null;
      if (file instanceof File && file.size > 0) {
        if (file.size > 4 * 1024 * 1024) {
          throw new Error("That image is larger than 4 MB.");
        }
        if (!file.type.startsWith("image/")) {
          throw new Error("Upload an image file.");
        }
        upload = {
          name: file.name,
          type: file.type,
          size: file.size,
          bytes: new Uint8Array(await file.arrayBuffer()),
        };
      }

      if (upload && !validUpload(upload, "image"))
        throw new Error("Choose a valid JPEG, PNG or WebP image.");
      const id = String(form.get("id") ?? "") || undefined;
      if (!id && !upload) throw new Error("Choose an image to upload.");

      const url = await repository().saveMedia(
        actorFor(staff),
        mediaInputSchema.parse({
          category: form.get("category"),
          alt: form.get("alt"),
          caption: form.get("caption") || "",
          videoUrl: form.get("videoUrl") || "",
          published: form.get("published") === "true",
        }),
        upload,
        id,
      );
      await readIfNew(url);
    }),
  );

export const adminDeleteMedia = createServerFn({ method: "POST" })
  .validator((input: { id: string }) => input)
  .handler(async ({ data }): Promise<WriteResult> =>
    attempt("content", async (staff) => {
      await repository().deleteMedia(actorFor(staff), data.id);
    }),
  );

// ---------------------------------------------------- posters and documents

type UploadResult = { ok: true; url: string } | { ok: false; message: string };

export const adminUploadFile = createServerFn({ method: "POST" })
  .validator((form: FormData) => form)
  .handler(async ({ data: form }): Promise<UploadResult> => {
    const folder = form.get("folder") === "posters" ? "posters" : "attachments";
    let url = "";
    const result = await attempt(
      folder === "posters" ? "jobs" : "notices",
      async () => {
        const file = form.get("file");
        if (!(file instanceof File) || !file.size)
          throw new Error("Choose a file to upload.");
        if (file.size > 4 * 1024 * 1024)
          throw new Error("That file is larger than 4 MB.");
        const upload: UploadedFile = {
          name: file.name,
          type: file.type,
          size: file.size,
          bytes: new Uint8Array(await file.arrayBuffer()),
        };
        const pdf = file.type === "application/pdf";
        if (!validUpload(upload, pdf ? "cv" : "image"))
          throw new Error("Choose a JPEG, PNG, WebP or PDF file.");
        url = await repository().uploadPublic(folder, upload);
        await readIfNew(url);
      },
    );
    return result.ok ? { ok: true, url } : result;
  });

const pictureAddress = z.string().url().startsWith("https://").max(500);

/** Null while a picture has not been read, or when it cannot be. */
export const adminPictureWords = createServerFn({ method: "GET" })
  .validator((input: { url: string }) =>
    z.object({ url: pictureAddress }).parse(input),
  )
  .handler(async ({ data }): Promise<string | null> => {
    await guard("notices");
    return isReadable(data.url)
      ? ((await pictureWords()).get(data.url) ?? null)
      : null;
  });

export const adminSavePictureWords = createServerFn({ method: "POST" })
  .validator((input: { url: string; words: string }) =>
    z
      .object({ url: pictureAddress, words: z.string().trim().max(8000) })
      .parse(input),
  )
  .handler(async ({ data }): Promise<WriteResult> =>
    attempt("notices", async () => {
      await correct(PICTURE, data.url, data.words);
    }),
  );

// ------------------------------------------------------------------ staff

type LogEntry = {
  id: number;
  action: string;
  entity: string;
  actor: string | null;
  created_at: string;
};
export const adminAuditLog = createServerFn({ method: "GET" }).handler(
  async (): Promise<LogEntry[]> => {
    await guard("staff");
    if (!repository().persistent) return [];
    const { data, error } = await serviceClient()
      .from("audit_log")
      .select("id,action,entity,actor,created_at")
      .order("created_at", { ascending: false })
      .limit(100);
    if (error) throw new Error("Could not load the audit history.");
    return data ?? [];
  },
);

export const adminGetStaff = createServerFn({ method: "GET" }).handler(
  async (): Promise<StaffMember[]> => {
    await guard("staff");
    return repository().listStaff();
  },
);

export const adminSetStaffRole = createServerFn({ method: "POST" })
  .validator((input: { id: string; role: StaffRole; active: boolean }) =>
    z
      .object({
        id: z.string().min(1).max(64),
        role: z.enum([
          "super_admin",
          "recruitment_officer",
          "content_editor",
          "translation_reviewer",
        ]),
        active: z.boolean(),
      })
      .parse(input),
  )
  .handler(async ({ data }): Promise<WriteResult> =>
    attempt("staff", async (staff) => {
      if (
        staff.id === data.id &&
        (data.role !== "super_admin" || !data.active)
      ) {
        // Otherwise the last administrator can lock everyone out of the staff page.
        throw new Error("You cannot remove your own administrator role.");
      }
      await repository().setStaffRole(
        actorFor(staff),
        data.id,
        data.role,
        data.active,
      );
    }),
  );

export const acceptStaffInvitation = createServerFn({ method: "POST" })
  .validator((value: unknown) => value)
  .handler(async ({ data }): Promise<WriteResult> => {
    try {
      const { activateFirstStaff } = await import("@/server/first-staff");
      if (await activateFirstStaff(data)) return { ok: true };
    } catch {
      /* Do not expose account details or authentication errors. */
    }
    return {
      ok: false,
      message:
        "Unable to activate. Check the invitation, email address and password, or sign in if already activated.",
    };
  });
