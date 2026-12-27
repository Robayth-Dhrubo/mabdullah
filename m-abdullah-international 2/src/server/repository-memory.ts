/**
 * In-memory store, for development, tests and the review preview.
 *
 * It is seeded from the sample content modules so the whole site and the whole
 * dashboard work before a database exists. It does not persist: a restart
 * resets it, and on a serverless host each instance keeps its own copy. That is
 * fine for review and wrong for production, which is why `persistent` is false
 * and the dashboard says so on screen.
 */

import type {
  Application,
  ApplicationStage,
  Course,
  Destination,
  Enquiry,
  EnquiryKind,
  Job,
  MediaAsset,
  Notice,
  StaffMember,
  Story,
  TradeGroup,
} from "@/lib/domain";
import {
  countries as seedCountries,
  countryImage,
  countrySlug,
} from "@/lib/countries";
import { jobs as seedJobs } from "@/lib/jobs";
import { notices as seedNotices } from "@/lib/notices";
import {
  categorySlug,
  workerCategories as seedCategories,
} from "@/lib/services";
import type {
  ApplicationInput,
  CandidateContact,
  CourseInput,
  EnquiryInput,
  JobInput,
  ManpowerRequestInput,
  NoticeInput,
  SettingsInput,
  StaffInput,
  StoryInput,
} from "@/lib/schemas";

import type { TeamDirectory } from "@/lib/team";
import { initialTeam, teamConflict } from "./team";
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

type StoryRow = Story & { published: boolean; consentRecorded: boolean };

let id = 0;
const nextId = () => `mem-${++id}`;

const nowIso = () => new Date().toISOString();

function seedJobRows(): Job[] {
  return seedJobs.map((job) => ({
    id: nextId(),
    slug: job.slug,
    title: job.title,
    country: job.country,
    countrySlug: countrySlug(job.country),
    category: job.category,
    status: job.status,
    vacancies: job.vacancies,
    summary: job.summary,
    ...(job.employer ? { employer: job.employer } : {}),
    ...(job.salary ? { salary: job.salary } : {}),
    benefits: job.benefits,
    qualifications: job.qualifications,
    experience: job.experience,
    ...(job.age ? { age: job.age } : {}),
    hours: job.hours,
    contract: job.contract,
    documents: job.documents,
    interview: job.interview,
    deadline: job.deadline,
    publishedOn: job.publishedOn,
    img: job.img,
  }));
}

function seedNoticeRows(): Notice[] {
  return seedNotices.map((notice) => ({
    id: notice.id,
    kind: notice.kind,
    title: notice.title,
    body: notice.body,
    publishedOn: notice.publishedOn,
    ...(notice.country ? { country: notice.country } : {}),
    ...(notice.relatedJob ? { relatedJob: notice.relatedJob } : {}),
  }));
}

const isProduction = process.env["NODE_ENV"] === "production";

export class MemoryRepository implements Repository {
  readonly persistent = false;

  // Example entries help development and tests. A deployed site that has lost
  // its database settings must show no jobs rather than invented ones.
  private jobs = isProduction ? [] : seedJobRows();
  private notices = isProduction ? [] : seedNoticeRows();
  private courses: Course[] = [];
  private stories: StoryRow[] = [];
  private media: MediaAsset[] = [];
  private applications: (Application & { cv: UploadedFile | null })[] = [];
  private enquiries: Enquiry[] = [];
  private settings: SettingsInput = {};
  private team = initialTeam();

  async getTeam() {
    return structuredClone(this.team);
  }

  async writeTeam(_actor: Actor, team: TeamDirectory, change: TeamChange) {
    if (team.revision !== this.team.revision) throw new Error(teamConflict);
    const next = structuredClone(team);
    const person = next.members.find((p) => p.id === change.id);
    if (person && change.upload) {
      const { type, bytes } = change.upload;
      person.photo = `data:${type};base64,${Buffer.from(bytes).toString("base64")}`;
    }
    this.team = { ...next, revision: crypto.randomUUID() };
  }

  private staff: StaffMember[] = [
    {
      id: "dev-super-admin",
      fullName: "Development administrator",
      email: "dev@example.invalid",
      jobTitle: "",
      administrator: true,
      access: {},
      active: true,
    },
  ];

  // ------------------------------------------------------------ public reads

  async listJobs(filter: JobFilter = {}): Promise<Job[]> {
    return this.jobs.filter((job) => {
      if (job.status === "draft") return false;
      if (!filter.includeClosed && job.status === "closed") return false;
      if (filter.countrySlug && job.countrySlug !== filter.countrySlug)
        return false;
      if (
        filter.categorySlug &&
        categorySlug(job.category) !== filter.categorySlug
      ) {
        return false;
      }
      return true;
    });
  }

  async getJob(slug: string): Promise<Job | null> {
    return (
      this.jobs.find((job) => job.slug === slug && job.status !== "draft") ??
      null
    );
  }

  async listNotices(): Promise<Notice[]> {
    return [...this.notices];
  }

  async listCourses(): Promise<Course[]> {
    return [...this.courses];
  }

  async listStories(): Promise<Story[]> {
    return this.stories
      .filter((story) => story.published && story.consentRecorded)
      .map(({ published: _p, consentRecorded: _c, ...story }) => story);
  }

  async listMedia(): Promise<MediaAsset[]> {
    return [...this.media];
  }

  async getSettings(): Promise<SettingsInput> {
    return { ...this.settings };
  }

  // ----------------------------------------------------------- public writes

  async createApplication(
    input: ApplicationInput,
    cv: UploadedFile | null,
  ): Promise<{ reference: string }> {
    const reference = newReference();
    const job = input.jobSlug
      ? this.jobs.find((candidate) => candidate.slug === input.jobSlug)
      : undefined;

    this.applications.unshift({
      id: nextId(),
      reference,
      fullName: input.fullName,
      phone: input.phone,
      ...(input.whatsapp ? { whatsapp: input.whatsapp } : {}),
      ...(input.email ? { email: input.email } : {}),
      presentAddress: input.presentAddress,
      ...(input.countrySlug ? { country: input.countrySlug } : {}),
      ...(input.categorySlug ? { category: input.categorySlug } : {}),
      ...(job ? { job: { title: job.title, slug: job.slug } } : {}),
      education: input.education,
      experience: input.experience,
      ...(input.languages ? { languages: input.languages } : {}),
      passportStatus: input.passportStatus,
      hasCv: cv !== null,
      stage: "received",
      revision: nowIso(),
      submittedAt: nowIso(),
      cv,
    });

    return { reference };
  }

  async createEnquiry(
    kind: EnquiryKind,
    input: EnquiryInput | ManpowerRequestInput,
  ): Promise<void> {
    const common = {
      id: nextId(),
      kind,
      handled: false,
      receivedAt: nowIso(),
    };

    if (isManpower(input)) {
      this.enquiries.unshift({
        ...common,
        name: input.contactName,
        email: input.email,
        phone: input.phone,
        company: input.company,
        ...(input.position ? { position: input.position } : {}),
        ...(input.countrySlug ? { country: input.countrySlug } : {}),
        category: input.categorySlug,
        message: input.message ?? "",
        extra: manpowerExtra(input),
      });
      return;
    }

    this.enquiries.unshift({
      ...common,
      name: input.name,
      ...(input.email ? { email: input.email } : {}),
      phone: input.phone,
      ...(input.countrySlug ? { country: input.countrySlug } : {}),
      ...(input.categorySlug ? { category: input.categorySlug } : {}),
      message: input.message,
      extra: {},
    });
  }

  async lookupApplication(reference: string): Promise<StatusResult | null> {
    const match = this.applications.find(
      (application) => application.reference === reference,
    );
    if (!match) return null;
    return {
      reference: match.reference,
      stage: match.stage,
      submittedAt: match.submittedAt,
      ...(match.job ? { jobTitle: match.job.title } : {}),
    };
  }

  // -------------------------------------------------------------- admin jobs

  async adminListJobs(): Promise<Job[]> {
    return [...this.jobs];
  }

  async saveJob(_actor: Actor, input: JobInput, jobId?: string): Promise<Job> {
    const row: Job = {
      id: jobId ?? nextId(),
      slug: input.slug,
      ...(input.posterUrl ? { posterUrl: input.posterUrl } : {}),
      title: input.title,
      country: input.countrySlug,
      countrySlug: input.countrySlug,
      category: input.categorySlug,
      status: input.status,
      vacancies: input.vacancies,
      summary: input.summary,
      ...(input.employer && input.employerPublished
        ? { employer: input.employer }
        : {}),
      ...(input.salary ? { salary: input.salary } : {}),
      benefits: input.benefits,
      qualifications: input.qualifications,
      experience: input.experience,
      ...(input.age ? { age: input.age } : {}),
      hours: input.hours,
      contract: input.contract,
      documents: input.documents,
      interview: input.interview,
      deadline: input.deadline ?? "Stated on the live circular",
      publishedOn: nowIso(),
      img: countryImage(input.countrySlug),
    };

    const index = this.jobs.findIndex((job) => job.id === jobId);
    if (index >= 0) this.jobs[index] = row;
    else this.jobs.unshift(row);
    return row;
  }

  async deleteJob(_actor: Actor, jobId: string): Promise<void> {
    this.jobs = this.jobs.filter((job) => job.id !== jobId);
  }

  // ----------------------------------------------------------- admin notices

  async adminListNotices(): Promise<Notice[]> {
    return [...this.notices];
  }

  async saveNotice(
    _actor: Actor,
    input: NoticeInput,
    noticeId?: string,
  ): Promise<Notice> {
    const job = input.jobSlug
      ? this.jobs.find((candidate) => candidate.slug === input.jobSlug)
      : undefined;

    const row: Notice = {
      id: noticeId ?? nextId(),
      kind: input.kind,
      ...(input.attachmentUrl ? { attachmentUrl: input.attachmentUrl } : {}),
      title: input.title,
      body: input.body,
      publishedOn: nowIso(),
      ...(input.countrySlug ? { country: input.countrySlug } : {}),
      ...(job ? { relatedJob: { label: job.title, slug: job.slug } } : {}),
    };

    const index = this.notices.findIndex((notice) => notice.id === noticeId);
    if (index >= 0) this.notices[index] = row;
    else this.notices.unshift(row);
    return row;
  }

  async deleteNotice(_actor: Actor, noticeId: string): Promise<void> {
    this.notices = this.notices.filter((notice) => notice.id !== noticeId);
  }

  // ------------------------------------------------------------ admin people

  async listApplications(stage?: ApplicationStage): Promise<Application[]> {
    return this.applications
      .filter((application) => !stage || application.stage === stage)
      .map(({ cv: _cv, ...application }) => application);
  }

  async getApplication(applicationId: string): Promise<Application | null> {
    const match = this.applications.find(
      (application) => application.id === applicationId,
    );
    if (!match) return null;
    const { cv: _cv, ...application } = match;
    return application;
  }

  async setApplicationStage(
    _actor: Actor,
    applicationId: string,
    stage: ApplicationStage,
    notes?: string,
    revision?: string,
    contact?: CandidateContact,
  ): Promise<void> {
    const match = this.applications.find(
      (application) => application.id === applicationId,
    );
    if (!match || (revision && match.revision !== revision))
      throw new Error(
        "This application changed. Reload before editing it again.",
      );
    match.revision = new Date().toISOString();
    if (contact) {
      match.phone = contact.phone;
      match.presentAddress = contact.presentAddress;
      if (contact.whatsapp) match.whatsapp = contact.whatsapp;
      else delete match.whatsapp;
      if (contact.email) match.email = contact.email;
      else delete match.email;
    }
    match.stage = stage;
    if (notes !== undefined) match.internalNotes = notes;
  }

  async deleteApplication(_actor: Actor, applicationId: string): Promise<void> {
    this.applications = this.applications.filter(
      (application) => application.id !== applicationId,
    );
  }

  async cvDownloadUrl(): Promise<string | null> {
    // Nothing to download: the development store keeps the bytes in memory and
    // deliberately does not expose them over a URL.
    return null;
  }

  async listEnquiries(handled?: boolean): Promise<Enquiry[]> {
    return this.enquiries.filter(
      (enquiry) => handled === undefined || enquiry.handled === handled,
    );
  }

  async setEnquiryHandled(
    _actor: Actor,
    enquiryId: string,
    handled: boolean,
  ): Promise<void> {
    const match = this.enquiries.find((enquiry) => enquiry.id === enquiryId);
    if (match) match.handled = handled;
  }

  async deleteEnquiry(_actor: Actor, enquiryId: string): Promise<void> {
    this.enquiries = this.enquiries.filter(
      (enquiry) => enquiry.id !== enquiryId,
    );
  }

  // ----------------------------------------------------------- admin content

  async adminListCourses(): Promise<Course[]> {
    return [...this.courses];
  }

  async saveCourse(
    _actor: Actor,
    input: CourseInput,
    courseId?: string,
  ): Promise<Course> {
    const row: Course = {
      id: courseId ?? nextId(),
      slug: input.slug,
      title: input.title,
      description: input.description,
      skills: input.skills,
      ...(input.eligibility ? { eligibility: input.eligibility } : {}),
      ...(input.duration ? { duration: input.duration } : {}),
      ...(input.location ? { location: input.location } : {}),
      ...(input.schedule ? { schedule: input.schedule } : {}),
      ...(input.nextIntake ? { nextIntake: input.nextIntake } : {}),
      ...(input.fees ? { fees: input.fees } : {}),
      ...(input.certificate ? { certificate: input.certificate } : {}),
      ...(input.registration ? { registration: input.registration } : {}),
    };
    const index = this.courses.findIndex((course) => course.id === courseId);
    if (index >= 0) this.courses[index] = row;
    else this.courses.push(row);
    return row;
  }

  async deleteCourse(_actor: Actor, courseId: string): Promise<void> {
    this.courses = this.courses.filter((course) => course.id !== courseId);
  }

  async adminListStories(): Promise<StoryRow[]> {
    return [...this.stories];
  }

  async saveStory(
    _actor: Actor,
    input: StoryInput,
    storyId?: string,
  ): Promise<void> {
    const row: StoryRow = {
      id: storyId ?? nextId(),
      name: input.displayName,
      ...(input.mediaUrl ? { mediaUrl: input.mediaUrl } : {}),
      country: input.countrySlug ?? "",
      occupation: input.occupation,
      story: input.story,
      published: input.published,
      consentRecorded: input.consentRecorded,
    };
    const index = this.stories.findIndex((story) => story.id === storyId);
    if (index >= 0) this.stories[index] = row;
    else this.stories.push(row);
  }

  async deleteStory(_actor: Actor, storyId: string): Promise<void> {
    this.stories = this.stories.filter((story) => story.id !== storyId);
  }

  async saveSettings(_actor: Actor, input: SettingsInput): Promise<void> {
    this.settings = { ...this.settings, ...input };
  }

  async adminListMedia(): Promise<(MediaAsset & { published: boolean })[]> {
    return this.media.map((asset) => ({ ...asset, published: true }));
  }

  async saveMedia(
    _actor: Actor,
    meta: MediaMeta,
    file: UploadedFile | null,
    mediaId?: string,
  ): Promise<string | undefined> {
    // The development store has nowhere to put bytes, so an upload here records
    // the entry without an image rather than pretending it saved one.
    const row: MediaAsset = {
      id: mediaId ?? nextId(),
      category: meta.category,
      ...(meta.videoUrl ? { videoUrl: meta.videoUrl } : {}),
      url: file ? "" : "",
      alt: meta.alt,
      ...(meta.caption ? { caption: meta.caption } : {}),
    };
    const index = this.media.findIndex((asset) => asset.id === mediaId);
    if (index >= 0) this.media[index] = row;
    else this.media.push(row);
    return undefined;
  }

  async uploadPublic(): Promise<string> {
    throw new Error("Uploads need the live database. Paste a link instead.");
  }

  async deleteMedia(_actor: Actor, mediaId: string): Promise<void> {
    this.media = this.media.filter((asset) => asset.id !== mediaId);
  }

  async adminListDestinations(): Promise<Destination[]> {
    return seedCountries.map((country, index) => ({
      id: `country-${index}`,
      name: country.name,
      slug: countrySlug(country.name),
      region: country.region,
      isTarget: Boolean(country.target),
      active: !country.target,
      trades: country.trades,
    }));
  }

  async saveDestination(): Promise<void> {
    // The development store seeds destinations from the content module and
    // does not persist edits; the database does.
  }

  async deleteDestination(): Promise<void> {}

  async adminListTradeGroups(): Promise<TradeGroup[]> {
    return seedCategories.map((category, index) => ({
      id: `trade-${index}`,
      name: category.name,
      slug: categorySlug(category.name),
      roles: category.roles,
    }));
  }

  async saveTradeGroup(): Promise<void> {}

  async deleteTradeGroup(): Promise<void> {}

  // ------------------------------------------------------------- admin staff

  async listStaff(): Promise<StaffMember[]> {
    return [...this.staff];
  }

  async getStaff(userId: string): Promise<StaffMember | null> {
    return this.staff.find((member) => member.id === userId) ?? null;
  }

  async addStaff(
    _actor: Actor,
    input: StaffInput & { email: string },
  ): Promise<void> {
    if (this.staff.some((member) => member.email === input.email))
      throw new Error("Somebody with that email is already on the list.");
    this.staff.push({ id: crypto.randomUUID(), ...input, active: true });
  }

  async updateStaff(
    _actor: Actor,
    id: string,
    input: StaffInput,
  ): Promise<void> {
    const match = this.staff.find((member) => member.id === id);
    if (match) Object.assign(match, input);
  }

  async setStaffActive(
    _actor: Actor,
    id: string,
    active: boolean,
  ): Promise<void> {
    const match = this.staff.find((member) => member.id === id);
    if (match) match.active = active;
  }

  async setStaffPassword(): Promise<void> {
    throw new Error("Passwords need the real database.");
  }

  async stats(): Promise<DashboardStats> {
    return {
      openJobs: this.jobs.filter((job) => job.status === "open").length,
      closingSoon: this.jobs.filter((job) => job.status === "closing-soon")
        .length,
      newApplications: this.applications.filter(
        (application) => application.stage === "received",
      ).length,
      unhandledEnquiries: this.enquiries.filter((enquiry) => !enquiry.handled)
        .length,
      liveNotices: this.notices.length,
      unpublishedStories: this.stories.filter((story) => !story.published)
        .length,
    };
  }
}
