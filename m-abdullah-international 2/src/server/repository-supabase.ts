/**
 * The real store. Every write goes through the service client, so row-level
 * security is a second line of defence rather than the only one: the server
 * function above it has already checked who is asking and what they may do.
 */

import type { SupabaseClient } from "@supabase/supabase-js";

import { fromPermissions, toPermissions } from "@/lib/access";
import { countryImage } from "@/lib/countries";
import type {
  Application,
  ApplicationStage,
  Course,
  Destination,
  Enquiry,
  EnquiryKind,
  Job,
  JobStatus,
  MediaAsset,
  Notice,
  NoticeKind,
  StaffMember,
  Story,
  TradeGroup,
} from "@/lib/domain";
import {
  consentVersion,
  officeDate,
  publicationTime,
  publicStatus,
} from "@/lib/publication";
import type {
  ApplicationInput,
  CandidateContact,
  CourseInput,
  DestinationInput,
  EnquiryInput,
  JobInput,
  ManpowerRequestInput,
  NoticeInput,
  SettingsInput,
  StaffInput,
  StoryInput,
  TradeGroupInput,
} from "@/lib/schemas";

import type { TeamDirectory } from "@/lib/team";
import { initialTeam, teamConflict, readTeam } from "./team";
import type {
  Actor,
  DashboardStats,
  JobFilter,
  MediaMeta,
  Repository,
  StatusResult,
  TeamChange,
  UploadedFile,
} from "./repository";
import { isManpower, manpowerExtra, newReference } from "./repository";
import { serviceClient } from "./supabase";

/* eslint-disable @typescript-eslint/no-explicit-any -- PostgREST rows are
   untyped until the generated types exist; every row is narrowed on the way
   out by the mappers below. */
type Row = any;

const STATUS_IN: Record<JobStatus, string> = {
  draft: "draft",
  open: "open",
  "closing-soon": "closing_soon",
  closed: "closed",
};

const STATUS_OUT: Record<string, JobStatus> = {
  draft: "draft",
  open: "open",
  closing_soon: "closing-soon",
  closed: "closed",
};

const NOTICE_IN: Record<NoticeKind, string> = {
  Interview: "interview",
  "Recruitment update": "recruitment_update",
  Deadline: "deadline",
  Training: "training",
  Office: "office",
  "Candidate instruction": "candidate_instruction",
  "Procedure change": "procedure_change",
};

const NOTICE_OUT: Record<string, NoticeKind> = Object.fromEntries(
  Object.entries(NOTICE_IN).map(([label, key]) => [key, label as NoticeKind]),
) as Record<string, NoticeKind>;

const JOB_SELECT =
  "*, countries(name, slug, image_path, active, is_target), job_categories(name, slug), related:jobs!notices_job_id_fkey(slug, title)";

const JOB_FIELDS =
  "*, countries(name, slug, image_path, active, is_target), job_categories(name, slug)";

function dateOnly(iso: string | null | undefined): string {
  if (!iso) return "Not published";
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  });
}

/**
 * The starter content was loaded once, before this moment. A row without an
 * author that was added later is the company's own, taken from its website or
 * its social media pages.
 */
const STARTER_LOADED = Date.parse("2026-12-26T00:00:00Z");

const STAFF_COLUMNS = "id, full_name, job_title, role, permissions, active";

function toStaff(row: Row): StaffMember {
  return {
    id: row.id,
    fullName: row.full_name,
    jobTitle: row.job_title ?? "",
    administrator: row.role === "super_admin",
    access: fromPermissions(row.permissions),
    active: Boolean(row.active),
  };
}

function staffRow(input: StaffInput) {
  return {
    full_name: input.fullName,
    job_title: input.jobTitle,
    role: input.administrator ? "super_admin" : "staff",
    permissions: input.administrator ? [] : toPermissions(input.access),
  };
}

/** No author means the row came from the starter content, not from staff. */
export function isStarter(row: Row): boolean {
  if (row.created_by || row.updated_by) return false;
  return !(Date.parse(row.created_at) > STARTER_LOADED);
}

function toJob(row: Row): Job {
  const countryName: string = row.countries?.name ?? "";
  const slug: string = row.countries?.slug ?? "";
  return {
    id: row.id,
    ...(isStarter(row) ? { starter: true } : {}),
    slug: row.slug,
    title: row.title,
    country: countryName,
    countrySlug: slug,
    category: row.job_categories?.name ?? "",
    status: publicStatus(STATUS_OUT[row.status] ?? "draft", row.deadline),
    deadlineDate: row.deadline ?? "",
    categorySlug: row.job_categories?.slug ?? "",
    vacancies: row.vacancies ?? 0,
    summary: row.summary ?? "",
    // The employer's name appears only where they approved it.
    ...(row.employer_published && row.employer_name
      ? { employer: row.employer_name as string }
      : {}),
    ...(row.salary_text ? { salary: row.salary_text as string } : {}),
    benefits: row.benefits ?? [],
    qualifications: row.qualifications ?? [],
    experience: row.experience ?? "",
    ...(row.age_range ? { age: row.age_range as string } : {}),
    hours: row.hours ?? "",
    contract: row.contract ?? "",
    documents: row.documents ?? [],
    interview: row.interview_details ?? "",
    deadline: row.deadline
      ? dateOnly(row.deadline)
      : "Stated on the live circular",
    publishedOn: dateOnly(row.published_at),
    ...(row.poster_path ? { posterUrl: row.poster_path as string } : {}),
    img: row.countries?.image_path || countryImage(slug || countryName),
  };
}

function toNotice(row: Row): Notice {
  return {
    id: row.id,
    ...(isStarter(row) ? { starter: true } : {}),
    publishOn: officeDate(row.published_at),
    expiresAt: officeDate(row.expires_at, true),
    countrySlug: row.countries?.slug ?? "",
    kind: NOTICE_OUT[row.kind] ?? "Recruitment update",
    title: row.title,
    body: row.body,
    publishedOn: dateOnly(row.published_at),
    ...(row.countries?.name ? { country: row.countries.name as string } : {}),
    // A notice staff have saved never links to a starter job they have not.
    ...(row.jobs?.slug &&
    (isStarter(row) || !isStarter(row.jobs)) &&
    row.jobs.status !== "draft" &&
    row.jobs.published_at &&
    Date.parse(row.jobs.published_at) <= Date.now()
      ? {
          relatedJob: {
            label: row.jobs.title as string,
            slug: row.jobs.slug as string,
          },
        }
      : {}),
    ...(row.attachment_path
      ? { attachmentUrl: row.attachment_path as string }
      : {}),
  };
}

function toCourse(row: Row): Course {
  return {
    id: row.id,
    ...(isStarter(row) ? { starter: true } : {}),
    slug: row.slug,
    title: row.title,
    description: row.description ?? "",
    skills: row.skills ?? [],
    ...(row.eligibility ? { eligibility: row.eligibility as string } : {}),
    ...(row.duration ? { duration: row.duration as string } : {}),
    ...(row.location ? { location: row.location as string } : {}),
    ...(row.schedule ? { schedule: row.schedule as string } : {}),
    ...(row.next_intake ? { nextIntake: row.next_intake as string } : {}),
    ...(row.fees_text ? { fees: row.fees_text as string } : {}),
    ...(row.certificate ? { certificate: row.certificate as string } : {}),
    ...(row.registration ? { registration: row.registration as string } : {}),
  };
}

function toStory(row: Row): Story {
  return {
    id: row.id,
    name: row.display_name,
    country: row.countries?.name ?? "",
    occupation: row.occupation ?? "",
    story: row.story,
    ...(row.media_path ? { mediaUrl: row.media_path as string } : {}),
  };
}

function toApplication(row: Row): Application {
  return {
    id: row.id,
    reference: row.reference,
    revision: row.updated_at,
    fullName: row.full_name,
    phone: row.phone,
    ...(row.whatsapp ? { whatsapp: row.whatsapp as string } : {}),
    ...(row.email ? { email: row.email as string } : {}),
    presentAddress: row.present_address ?? "",
    ...(row.countries?.name ? { country: row.countries.name as string } : {}),
    ...(row.job_categories?.name
      ? { category: row.job_categories.name as string }
      : {}),
    ...(row.jobs?.slug
      ? {
          job: {
            title: row.jobs.title as string,
            slug: row.jobs.slug as string,
          },
        }
      : {}),
    education: row.education ?? "",
    experience: row.experience ?? "",
    ...(row.languages ? { languages: row.languages as string } : {}),
    passportStatus: row.passport_status ?? "",
    hasCv: Boolean(row.cv_path),
    stage: (row.stage as ApplicationStage) ?? "received",
    ...(row.internal_notes
      ? { internalNotes: row.internal_notes as string }
      : {}),
    submittedAt: row.created_at,
  };
}

function toEnquiry(row: Row): Enquiry {
  return {
    id: row.id,
    kind: row.kind as EnquiryKind,
    name: row.name,
    ...(row.email ? { email: row.email as string } : {}),
    ...(row.phone ? { phone: row.phone as string } : {}),
    ...(row.company ? { company: row.company as string } : {}),
    ...(row.position ? { position: row.position as string } : {}),
    ...(row.countries?.name ? { country: row.countries.name as string } : {}),
    ...(row.job_categories?.name
      ? { category: row.job_categories.name as string }
      : {}),
    message: row.message ?? "",
    extra: (row.payload ?? {}) as Record<string, string>,
    handled: Boolean(row.handled),
    receivedAt: row.created_at,
  };
}

export class SupabaseRepository implements Repository {
  readonly persistent = true;

  private get db(): SupabaseClient {
    return serviceClient();
  }

  private async idForSlug(
    table: "countries" | "job_categories" | "jobs",
    slug: string | undefined,
  ): Promise<string | null> {
    if (!slug) return null;
    const { data } = await this.db
      .from(table)
      .select("id")
      .eq("slug", slug)
      .maybeSingle();
    if (!data?.id)
      throw new Error(
        "That selection is no longer available. Refresh and select again.",
      );
    return data.id;
  }

  private async audit(
    actor: Actor,
    action: string,
    entity: string,
    entityId: string | null,
    detail: Record<string, unknown> = {},
  ): Promise<void> {
    await this.db.from("audit_log").insert({
      actor: actor?.id ?? null,
      action,
      entity,
      entity_id: entityId,
      detail,
    });
  }

  // ------------------------------------------------------------ public reads

  async listJobs(filter: JobFilter = {}): Promise<Job[]> {
    let query = this.db
      .from("jobs")
      .select(JOB_FIELDS)
      .lte("published_at", new Date().toISOString())
      .order("published_at", { ascending: false });

    query = filter.includeClosed
      ? query.in("status", ["open", "closing_soon", "closed"])
      : query.in("status", ["open", "closing_soon"]);

    const { data, error } = await query;
    if (error) throw error;

    let rows = (data ?? [])
      .filter((row) => row.countries?.active && !row.countries?.is_target)
      .map(toJob);
    if (!filter.includeClosed)
      rows = rows.filter((job) => job.status !== "closed");
    if (filter.countrySlug) {
      rows = rows.filter((job) => job.countrySlug === filter.countrySlug);
    }
    if (filter.categorySlug) {
      const { data: category } = await this.db
        .from("job_categories")
        .select("name")
        .eq("slug", filter.categorySlug)
        .maybeSingle();
      if (category?.name)
        rows = rows.filter((job) => job.category === category.name);
    }
    return rows;
  }

  async getJob(slug: string): Promise<Job | null> {
    const { data, error } = await this.db
      .from("jobs")
      .select(JOB_FIELDS)
      .eq("slug", slug)
      .lte("published_at", new Date().toISOString())
      .neq("status", "draft")
      .maybeSingle();
    if (error) throw error;
    return data?.countries?.active && !data.countries.is_target
      ? toJob(data)
      : null;
  }

  async listNotices(): Promise<Notice[]> {
    const nowIso = new Date().toISOString();
    const { data, error } = await this.db
      .from("notices")
      .select(
        "*, countries(name,slug), jobs(slug, title, status, published_at, created_by, updated_by)",
      )
      .not("published_at", "is", null)
      .lte("published_at", nowIso)
      .or(`expires_at.is.null,expires_at.gt.${nowIso}`)
      .order("published_at", { ascending: false });
    if (error) throw error;
    return (data ?? []).map(toNotice);
  }

  async listCourses(): Promise<Course[]> {
    const { data, error } = await this.db
      .from("training_courses")
      .select("*")
      .eq("published", true)
      .order("display_order");
    if (error) throw error;
    return (data ?? []).map(toCourse);
  }

  async listStories(): Promise<Story[]> {
    const { data, error } = await this.db
      .from("success_stories")
      .select("*, countries(name,slug)")
      .eq("published", true)
      .eq("consent_recorded", true)
      .order("display_order");
    if (error) throw error;
    return (data ?? []).map(toStory);
  }

  async listMedia(): Promise<MediaAsset[]> {
    const { data, error } = await this.db
      .from("media_assets")
      .select("*")
      .eq("published", true)
      .order("created_at", { ascending: false });
    if (error) throw error;
    return (data ?? []).map((row: Row) => ({
      id: row.id,
      category: row.category,
      url: row.file_path,
      ...(row.video_url?.startsWith("https://")
        ? { videoUrl: row.video_url as string }
        : {}),
      alt: row.alt_text ?? "",
      ...(row.caption ? { caption: row.caption as string } : {}),
    }));
  }

  async getSettings(): Promise<SettingsInput & { starter?: boolean }> {
    const { data, error } = await this.db
      .from("site_settings")
      .select("value, updated_by")
      .eq("key", "contact")
      .maybeSingle();
    // Never treat a failed read as "no settings": that would close the public
    // forms and hide the office's contact details without anyone noticing.
    if (error) throw error;
    if (!data) return {};
    return {
      ...(data.value as SettingsInput),
      ...(data.updated_by ? {} : { starter: true }),
    };
  }

  // ----------------------------------------------------------- public writes

  async createApplication(
    input: ApplicationInput,
    cv: UploadedFile | null,
  ): Promise<{ reference: string }> {
    const reference = newReference();
    const consent = consentVersion(await this.getSettings());

    const [countryId, categoryId, jobId] = await Promise.all([
      this.idForSlug("countries", input.countrySlug),
      this.idForSlug("job_categories", input.categorySlug),
      this.idForSlug("jobs", input.jobSlug),
    ]);
    let cvPath: string | null = null;
    if (cv) {
      const safeName =
        crypto.randomUUID() + "." + cv.name.split(".").pop()!.toLowerCase();
      cvPath = `applications/${reference}/${safeName}`;
      const { error } = await this.db.storage
        .from("cvs")
        .upload(cvPath, cv.bytes, { contentType: cv.type, upsert: false });
      if (error) throw error;
    }

    const { error } = await this.db.from("applications").insert({
      reference,
      full_name: input.fullName,
      phone: input.phone,
      whatsapp: input.whatsapp || null,
      email: input.email || null,
      present_address: input.presentAddress,
      country_id: countryId,
      category_id: categoryId,
      job_id: jobId,
      education: input.education,
      experience: input.experience,
      languages: input.languages || null,
      passport_status: input.passportStatus,
      cv_path: cvPath,
      cv_size: cv?.size ?? null,
      cv_mime: cv?.type ?? null,
      consent_version: consent,
      stage: "received",
    });
    if (error) {
      // Only compensate a confirmed rejected insert, never an ambiguous network failure.
      if (cvPath && error.code)
        await this.db.storage.from("cvs").remove([cvPath]);
      throw error;
    }
    return { reference };
  }

  async createEnquiry(
    kind: EnquiryKind,
    input: EnquiryInput | ManpowerRequestInput,
  ): Promise<void> {
    const consent = consentVersion(await this.getSettings());
    const base = {
      kind,
      country_id: await this.idForSlug("countries", input.countrySlug),
    };

    const row = isManpower(input)
      ? {
          ...base,
          name: input.contactName,
          email: input.email,
          phone: input.phone,
          company: input.company,
          position: input.position || null,
          category_id: await this.idForSlug(
            "job_categories",
            input.categorySlug,
          ),
          message: input.message || "",
          payload: { ...manpowerExtra(input), consentVersion: consent },
        }
      : {
          ...base,
          name: input.name,
          email: input.email || null,
          phone: input.phone,
          category_id: await this.idForSlug(
            "job_categories",
            input.categorySlug,
          ),
          message: input.message,
          payload: { consentVersion: consent },
        };

    const { error } = await this.db.from("enquiries").insert(row);
    if (error) throw error;
  }

  async lookupApplication(reference: string): Promise<StatusResult | null> {
    const { data, error } = await this.db
      .from("applications")
      .select("reference, stage, created_at, jobs(title)")
      .eq("reference", reference)
      .maybeSingle();
    if (error) throw error;
    if (!data) return null;
    const job = data.jobs as Row | null;
    return {
      reference: data.reference,
      stage: data.stage as ApplicationStage,
      submittedAt: data.created_at,
      ...(job?.title ? { jobTitle: job.title as string } : {}),
    };
  }

  // -------------------------------------------------------------- admin jobs

  async adminListJobs(): Promise<Job[]> {
    const { data, error } = await this.db
      .from("jobs")
      .select(JOB_FIELDS)
      .order("created_at", { ascending: false });
    if (error) throw error;
    return (data ?? []).map((row) => ({
      ...toJob(row),
      status: STATUS_OUT[row.status] ?? "draft",
      employer: row.employer_name ?? "",
      employerPublished: Boolean(row.employer_published),
    }));
  }

  async saveJob(actor: Actor, input: JobInput, id?: string): Promise<Job> {
    const row = {
      slug: input.slug,
      title: input.title,
      country_id: await this.idForSlug("countries", input.countrySlug),
      category_id: await this.idForSlug("job_categories", input.categorySlug),
      status: STATUS_IN[input.status],
      vacancies: input.vacancies,
      summary: input.summary,
      employer_name: input.employer || null,
      employer_published: input.employerPublished,
      salary_text: input.salary || null,
      benefits: input.benefits,
      qualifications: input.qualifications,
      experience: input.experience,
      age_range: input.age || null,
      hours: input.hours,
      contract: input.contract,
      documents: input.documents,
      interview_details: input.interview,
      deadline: input.deadline || null,
      poster_path: input.posterUrl || null,
      // A draft has no publication date; publishing sets one.
      published_at: input.status === "draft" ? null : new Date().toISOString(),
      updated_by: actor?.id ?? null,
    };

    const query = id
      ? this.db.from("jobs").update(row).eq("id", id)
      : this.db.from("jobs").insert({ ...row, created_by: actor?.id ?? null });

    const { data, error } = await query.select(JOB_FIELDS).single();
    if (error) throw error;
    await this.audit(actor, id ? "job.update" : "job.create", "jobs", data.id, {
      status: input.status,
    });
    return toJob(data);
  }

  async deleteJob(actor: Actor, id: string): Promise<void> {
    const { error } = await this.db.from("jobs").delete().eq("id", id);
    if (error) throw error;
    await this.audit(actor, "job.delete", "jobs", id);
  }

  // ----------------------------------------------------------- admin notices

  async adminListNotices(): Promise<Notice[]> {
    const { data, error } = await this.db
      .from("notices")
      .select(
        "*, countries(name,slug), jobs(slug, title, status, published_at, created_by, updated_by)",
      )
      .order("created_at", { ascending: false });
    if (error) throw error;
    return (data ?? []).map(toNotice);
  }

  async saveNotice(
    actor: Actor,
    input: NoticeInput,
    id?: string,
  ): Promise<Notice> {
    const row = {
      kind: NOTICE_IN[input.kind],
      attachment_path: input.attachmentUrl || null,
      title: input.title,
      body: input.body,
      country_id: await this.idForSlug("countries", input.countrySlug),
      job_id: await this.idForSlug("jobs", input.jobSlug),
      published_at: input.publish
        ? input.publishOn
          ? publicationTime(input.publishOn)
          : new Date().toISOString()
        : null,
      expires_at: input.expiresAt
        ? publicationTime(input.expiresAt, true)
        : null,
      updated_by: actor?.id ?? null,
    };

    if (
      row.expires_at &&
      row.published_at &&
      row.expires_at <= row.published_at
    )
      throw new Error("Expiry must follow publication.");
    const query = id
      ? this.db.from("notices").update(row).eq("id", id)
      : this.db
          .from("notices")
          .insert({ ...row, created_by: actor?.id ?? null });

    const { data, error } = await query
      .select(
        "*, countries(name,slug), jobs(slug, title, status, published_at, created_by, updated_by)",
      )
      .single();
    if (error) throw error;
    await this.audit(
      actor,
      id ? "notice.update" : "notice.create",
      "notices",
      data.id,
    );
    return toNotice(data);
  }

  async deleteNotice(actor: Actor, id: string): Promise<void> {
    const { error } = await this.db.from("notices").delete().eq("id", id);
    if (error) throw error;
    await this.audit(actor, "notice.delete", "notices", id);
  }

  // ------------------------------------------------------------ admin people

  async listApplications(stage?: ApplicationStage): Promise<Application[]> {
    let query = this.db
      .from("applications")
      .select("*, countries(name), job_categories(name), jobs(slug, title)")
      .order("created_at", { ascending: false });
    if (stage) query = query.eq("stage", stage);
    const { data, error } = await query;
    if (error) throw error;
    return (data ?? []).map(toApplication);
  }

  async getApplication(id: string): Promise<Application | null> {
    const { data, error } = await this.db
      .from("applications")
      .select("*, countries(name), job_categories(name), jobs(slug, title)")
      .eq("id", id)
      .maybeSingle();
    if (error) throw error;
    return data ? toApplication(data) : null;
  }

  async setApplicationStage(
    actor: Actor,
    id: string,
    stage: ApplicationStage,
    notes?: string,
    revision?: string,
    contact?: CandidateContact,
  ): Promise<void> {
    const patch: Row = { stage };
    if (notes !== undefined) patch.internal_notes = notes;
    if (contact) {
      patch.phone = contact.phone;
      patch.present_address = contact.presentAddress;
      patch.whatsapp = contact.whatsapp || null;
      patch.email = contact.email || null;
    }
    let change = this.db.from("applications").update(patch).eq("id", id);
    if (revision) change = change.eq("updated_at", revision);
    const { data, error } = await change.select("id").maybeSingle();
    if (error) throw error;
    if (!data)
      throw new Error(
        "This application changed. Copy your notes and reload before saving again.",
      );
    await this.audit(
      actor,
      contact ? "application.contact_and_stage" : "application.stage",
      "applications",
      id,
      { stage },
    );
  }

  async deleteApplication(actor: Actor, id: string): Promise<void> {
    const { data, error } = await this.db
      .from("applications")
      .select("cv_path")
      .eq("id", id)
      .maybeSingle();
    if (error) throw error;
    if (!data) return;
    // The file goes first. If that fails the record stays, so the CV is never
    // left in storage with nothing pointing to it.
    if (data.cv_path) {
      const { error: fileError } = await this.db.storage
        .from("cvs")
        .remove([data.cv_path]);
      if (fileError) throw fileError;
    }
    const { error: rowError } = await this.db
      .from("applications")
      .delete()
      .eq("id", id);
    if (rowError) throw rowError;
    await this.audit(actor, "application.delete", "applications", id);
  }

  async cvDownloadUrl(id: string): Promise<string | null> {
    const { data } = await this.db
      .from("applications")
      .select("cv_path")
      .eq("id", id)
      .maybeSingle();
    if (!data?.cv_path) return null;
    // Five minutes: long enough to open, short enough that a copied link dies.
    const { data: signed, error } = await this.db.storage
      .from("cvs")
      .createSignedUrl(data.cv_path, 300, { download: true });
    if (error) throw error;
    return signed?.signedUrl ?? null;
  }

  async listEnquiries(handled?: boolean): Promise<Enquiry[]> {
    let query = this.db
      .from("enquiries")
      .select("*, countries(name), job_categories(name)")
      .order("created_at", { ascending: false });
    if (handled !== undefined) query = query.eq("handled", handled);
    const { data, error } = await query;
    if (error) throw error;
    return (data ?? []).map(toEnquiry);
  }

  async setEnquiryHandled(
    actor: Actor,
    id: string,
    handled: boolean,
  ): Promise<void> {
    const { error } = await this.db
      .from("enquiries")
      .update({ handled, handled_by: handled ? (actor?.id ?? null) : null })
      .eq("id", id);
    if (error) throw error;
    await this.audit(
      actor,
      handled ? "enquiry.handled" : "enquiry.reopened",
      "enquiries",
      id,
      { handled },
    );
  }

  async deleteEnquiry(actor: Actor, id: string): Promise<void> {
    const { error } = await this.db.from("enquiries").delete().eq("id", id);
    if (error) throw error;
    await this.audit(actor, "enquiry.delete", "enquiries", id);
  }

  // ----------------------------------------------------------- admin content

  async adminListCourses(): Promise<Course[]> {
    const { data, error } = await this.db
      .from("training_courses")
      .select("*")
      .order("display_order");
    if (error) throw error;
    return (data ?? []).map(toCourse);
  }

  async saveCourse(
    actor: Actor,
    input: CourseInput,
    id?: string,
  ): Promise<Course> {
    const row = {
      slug: input.slug,
      title: input.title,
      description: input.description,
      skills: input.skills,
      eligibility: input.eligibility || null,
      duration: input.duration || null,
      location: input.location || null,
      schedule: input.schedule || null,
      next_intake: input.nextIntake || null,
      fees_text: input.fees || null,
      certificate: input.certificate || null,
      registration: input.registration || null,
      published: input.published,
      updated_by: actor?.id ?? null,
    };
    const query = id
      ? this.db.from("training_courses").update(row).eq("id", id)
      : this.db.from("training_courses").insert(row);
    const { data, error } = await query.select("*").single();
    if (error) throw error;
    await this.audit(
      actor,
      id ? "course.update" : "course.create",
      "training_courses",
      data.id,
    );
    return toCourse(data);
  }

  async deleteCourse(actor: Actor, id: string): Promise<void> {
    const { error } = await this.db
      .from("training_courses")
      .delete()
      .eq("id", id);
    if (error) throw error;
    await this.audit(actor, "course.delete", "training_courses", id);
  }

  async adminListStories(): Promise<
    (Story & { published: boolean; consentRecorded: boolean })[]
  > {
    const { data, error } = await this.db
      .from("success_stories")
      .select("*, countries(name,slug)")
      .order("display_order");
    if (error) throw error;
    return (data ?? []).map((row: Row) => ({
      ...toStory(row),
      countrySlug: row.countries?.slug ?? "",
      consentNote: row.consent_note ?? "",
      published: Boolean(row.published),
      consentRecorded: Boolean(row.consent_recorded),
    }));
  }

  async saveStory(actor: Actor, input: StoryInput, id?: string): Promise<void> {
    const row = {
      display_name: input.displayName,
      media_path: input.mediaUrl || null,
      country_id: await this.idForSlug("countries", input.countrySlug),
      occupation: input.occupation,
      story: input.story,
      consent_recorded: input.consentRecorded,
      consent_note: input.consentNote || null,
      published: input.published,
      updated_by: actor?.id ?? null,
    };
    const { error } = id
      ? await this.db.from("success_stories").update(row).eq("id", id)
      : await this.db.from("success_stories").insert(row);
    if (error) throw error;
    await this.audit(
      actor,
      id ? "story.update" : "story.create",
      "success_stories",
      id ?? null,
    );
  }

  async deleteStory(actor: Actor, id: string): Promise<void> {
    const { error } = await this.db
      .from("success_stories")
      .delete()
      .eq("id", id);
    if (error) throw error;
    await this.audit(actor, "story.delete", "success_stories", id);
  }

  async getTeam() {
    const { data, error } = await this.db
      .from("site_settings")
      .select("value")
      .eq("key", "team")
      .maybeSingle();
    if (error) throw error;
    return data ? readTeam(data.value) : initialTeam();
  }

  // The entire hierarchy changes atomically. Simultaneous edits cannot silently
  // overwrite each other or put two managers under each other.
  async writeTeam(actor: Actor, team: TeamDirectory, change: TeamChange) {
    const { action, id, upload, retiredPhoto } = change;
    const person = team.members.find((p) => p.id === id);
    const media = this.db.storage.from("media");
    let key: string | null = null;
    if (upload && person) {
      key = "team/" + crypto.randomUUID() + "." + upload.type.split("/")[1];
      const { error } = await media.upload(key, upload.bytes, {
        contentType: upload.type,
        upsert: false,
      });
      if (error)
        throw new Error("The photo could not be uploaded. Please try again.");
      person.photo = media.getPublicUrl(key).data.publicUrl;
    }

    const row = {
      key: "team",
      value: { members: team.members, revision: crypto.randomUUID() },
      updated_at: new Date().toISOString(),
      updated_by: actor?.id ?? null,
    };
    const table = this.db.from("site_settings");
    const query =
      team.revision === null
        ? table.insert(row)
        : table
            .update(row)
            .eq("key", "team")
            .eq("value->>revision", team.revision);
    const { data, error } = await query.select("key").maybeSingle();
    if (error?.code === "23505" || (!error && !data)) {
      if (key) await media.remove([key]);
      throw new Error(teamConflict);
    }
    if (error) throw error;
    await this.audit(actor, action, "team", id, {
      published: person?.published ?? false,
    });
    // Never delete a shared asset or a bundled photograph.
    if (retiredPhoto && !team.members.some((p) => p.photo === retiredPhoto)) {
      const oldKey = retiredPhoto.match(
        /team\/[0-9a-f-]{36}\.(?:jpeg|png|webp)$/,
      )?.[0];
      if (
        oldKey &&
        media.getPublicUrl(oldKey).data.publicUrl === retiredPhoto
      ) {
        await media.remove([oldKey]);
      }
    }
  }

  async saveSettings(actor: Actor, input: SettingsInput): Promise<void> {
    const { error } = await this.db.from("site_settings").upsert({
      key: "contact",
      value: input,
      updated_by: actor?.id ?? null,
      updated_at: new Date().toISOString(),
    });
    if (error) throw error;
    await this.audit(actor, "settings.update", "site_settings", "contact", {
      intake: input.intakeApproved === true,
      // The wording behind each consent version.
      ...(input.retention ? { retention: input.retention } : {}),
      consentVersion: consentVersion(input),
    });
  }

  async adminListMedia(): Promise<(MediaAsset & { published: boolean })[]> {
    const { data, error } = await this.db
      .from("media_assets")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw error;
    return (data ?? []).map((row: Row) => ({
      id: row.id,
      category: row.category,
      url: row.file_path,
      ...(row.video_url?.startsWith("https://")
        ? { videoUrl: row.video_url as string }
        : {}),
      alt: row.alt_text ?? "",
      ...(row.caption ? { caption: row.caption as string } : {}),
      published: Boolean(row.published),
    }));
  }

  async saveMedia(
    actor: Actor,
    meta: MediaMeta,
    file: UploadedFile | null,
    id?: string,
  ): Promise<string | undefined> {
    let filePath: string | undefined;
    if (file) {
      filePath = await this.store("media", meta.category, file);
    }

    const row: Row = {
      category: meta.category,
      alt_text: meta.alt,
      caption: meta.caption || null,
      video_url: meta.videoUrl || null,
      published: meta.published,
      uploaded_by: actor?.id ?? null,
    };
    if (filePath) row.file_path = filePath;

    const { error } = id
      ? await this.db.from("media_assets").update(row).eq("id", id)
      : await this.db
          .from("media_assets")
          .insert({ ...row, file_path: filePath ?? "" });
    if (error) throw error;
    await this.audit(
      actor,
      id ? "media.update" : "media.create",
      "media_assets",
      id ?? null,
    );
    return filePath;
  }

  uploadPublic(
    folder: "posters" | "attachments",
    file: UploadedFile,
  ): Promise<string> {
    return this.store(folder, "office", file);
  }

  /** Puts a file in a public bucket and returns the address it opens at. */
  private async store(bucket: string, group: string, file: UploadedFile) {
    const safeName = file.name.replace(/[^\w.-]+/g, "_").slice(-80);
    const key = `${group}/${Date.now()}-${safeName}`;
    const { error } = await this.db.storage
      .from(bucket)
      .upload(key, file.bytes, { contentType: file.type, upsert: false });
    if (error) throw error;
    return this.db.storage.from(bucket).getPublicUrl(key).data.publicUrl;
  }

  async deleteMedia(actor: Actor, id: string): Promise<void> {
    const { error } = await this.db.from("media_assets").delete().eq("id", id);
    if (error) throw error;
    await this.audit(actor, "media.delete", "media_assets", id);
  }

  async adminListDestinations(): Promise<Destination[]> {
    const { data, error } = await this.db
      .from("countries")
      .select("*")
      .order("display_order");
    if (error) throw error;
    return (data ?? []).map((row: Row) => ({
      id: row.id,
      name: row.name,
      slug: row.slug,
      region: row.region ?? "",
      isTarget: Boolean(row.is_target),
      active: Boolean(row.active),
      trades: row.trades ?? [],
    }));
  }

  async saveDestination(
    actor: Actor,
    input: DestinationInput,
    id?: string,
  ): Promise<void> {
    const row = {
      name: input.name,
      slug: input.slug,
      region: input.region,
      is_target: input.isTarget,
      active: input.active,
      trades: input.trades,
    };
    const { error } = id
      ? await this.db.from("countries").update(row).eq("id", id)
      : await this.db.from("countries").insert(row);
    if (error) throw error;
    await this.audit(
      actor,
      id ? "country.update" : "country.create",
      "countries",
      id ?? null,
    );
  }

  async deleteDestination(actor: Actor, id: string): Promise<void> {
    const { error } = await this.db.from("countries").delete().eq("id", id);
    if (error) throw error;
    await this.audit(actor, "country.delete", "countries", id);
  }

  async adminListTradeGroups(): Promise<TradeGroup[]> {
    const { data, error } = await this.db
      .from("job_categories")
      .select("*")
      .order("display_order");
    if (error) throw error;
    return (data ?? []).map((row: Row) => ({
      id: row.id,
      name: row.name,
      slug: row.slug,
      roles: row.roles ?? [],
    }));
  }

  async saveTradeGroup(
    actor: Actor,
    input: TradeGroupInput,
    id?: string,
  ): Promise<void> {
    const row = { name: input.name, slug: input.slug, roles: input.roles };
    const { error } = id
      ? await this.db.from("job_categories").update(row).eq("id", id)
      : await this.db.from("job_categories").insert(row);
    if (error) throw error;
    await this.audit(
      actor,
      id ? "trade.update" : "trade.create",
      "job_categories",
      id ?? null,
    );
  }

  async deleteTradeGroup(actor: Actor, id: string): Promise<void> {
    const { error } = await this.db
      .from("job_categories")
      .delete()
      .eq("id", id);
    if (error) throw error;
    await this.audit(actor, "trade.delete", "job_categories", id);
  }

  // ------------------------------------------------------------- admin staff

  async listStaff(): Promise<StaffMember[]> {
    const { data, error } = await this.db
      .from("staff")
      .select(STAFF_COLUMNS)
      .order("full_name");
    if (error) throw error;
    return Promise.all(
      (data ?? []).map(async (row: Row) => {
        // The address belongs to the sign-in account, not to the staff table.
        const account = await this.db.auth.admin
          .getUserById(row.id)
          .then((found) => found.data.user)
          .catch(() => null);
        return {
          ...toStaff(row),
          ...(account?.email ? { email: account.email } : {}),
          mustChangePassword:
            account?.app_metadata?.["must_change_password"] === true,
        };
      }),
    );
  }

  async getStaff(userId: string): Promise<StaffMember | null> {
    const { data, error } = await this.db
      .from("staff")
      .select(STAFF_COLUMNS)
      .eq("id", userId)
      .maybeSingle();
    if (error) throw error;
    return data ? toStaff(data) : null;
  }

  async addStaff(
    actor: Actor,
    { email, ...input }: StaffInput & { email: string },
    password: string,
  ): Promise<void> {
    const sentence = "That could not be saved. Please try again.";
    const account = {
      password,
      email_confirm: true,
      app_metadata: { must_change_password: true },
    };
    const created = await this.db.auth.admin.createUser({ email, ...account });
    let id = created.data.user?.id;
    if (!id) {
      if (!/already|exists/i.test(created.error?.message ?? ""))
        throw new Error(sentence);
      // Somebody made the sign-in in Supabase first. Take it over with the new
      // password, unless it already belongs to a member of staff.
      id = await this.accountId(email);
      if (!id) throw new Error(sentence);
      if (await this.getStaff(id))
        throw new Error("Somebody with that email is already on the list.");
      const { error } = await this.db.auth.admin.updateUserById(id, account);
      if (error) throw new Error(sentence);
    }
    const { error } = await this.db
      .from("staff")
      .insert({ id, ...staffRow(input), active: true });
    if (error) {
      // A sign-in that belongs to nobody would block the next attempt.
      if (created.data.user) await this.db.auth.admin.deleteUser(id);
      throw new Error(sentence);
    }
    await this.audit(actor, "staff.add", "staff", id, staffRow(input));
  }

  private async accountId(email: string): Promise<string | undefined> {
    const perPage = 200;
    for (let page = 1; page <= 50; page++) {
      const { data, error } = await this.db.auth.admin.listUsers({
        page,
        perPage,
      });
      if (error) return undefined;
      const found = data.users.find(
        (user) => user.email?.toLowerCase() === email,
      );
      if (found) return found.id;
      if (data.users.length < perPage) return undefined;
    }
    return undefined;
  }

  async updateStaff(
    actor: Actor,
    id: string,
    input: StaffInput,
  ): Promise<void> {
    const { error } = await this.db
      .from("staff")
      .update(staffRow(input))
      .eq("id", id);
    if (error) throw error;
    await this.audit(actor, "staff.update", "staff", id, staffRow(input));
  }

  async setStaffActive(
    actor: Actor,
    id: string,
    active: boolean,
  ): Promise<void> {
    const { error } = await this.db
      .from("staff")
      .update({ active })
      .eq("id", id);
    if (error) throw error;
    await this.audit(
      actor,
      active ? "staff.restore" : "staff.suspend",
      "staff",
      id,
    );
  }

  async setStaffPassword(
    actor: Actor,
    id: string,
    password: string,
    temporary: boolean,
  ): Promise<void> {
    // This also signs the person out everywhere.
    const { error } = await this.db.auth.admin.updateUserById(id, {
      password,
      app_metadata: { must_change_password: temporary },
    });
    if (error)
      throw new Error(
        /weak|password/i.test(error.message)
          ? "Choose a password that is harder to guess."
          : "That could not be saved. Please try again.",
      );
    await this.audit(
      actor,
      temporary ? "staff.password_reset" : "staff.password_change",
      "staff",
      id,
    );
  }

  async stats(): Promise<DashboardStats> {
    const count = async (
      table: string,
      build: (q: any) => any,
    ): Promise<number> => {
      const { count: n } = await build(
        this.db.from(table).select("*", { count: "exact", head: true }),
      );
      return n ?? 0;
    };

    const nowIso = new Date().toISOString();
    const [
      jobs,
      newApplications,
      unhandledEnquiries,
      liveNotices,
      unpublishedStories,
    ] = await Promise.all([
      this.listJobs({ includeClosed: false }),
      count("applications", (q) => q.eq("stage", "received")),
      count("enquiries", (q) => q.eq("handled", false)),
      count("notices", (q) =>
        q
          .lte("published_at", nowIso)
          .or(`expires_at.is.null,expires_at.gt.${nowIso}`),
      ),
      count("success_stories", (q) => q.eq("published", false)),
    ]);

    return {
      openJobs: jobs.filter((j) => j.status === "open").length,
      closingSoon: jobs.filter((j) => j.status === "closing-soon").length,
      newApplications,
      unhandledEnquiries,
      liveNotices,
      unpublishedStories,
    };
  }
}
