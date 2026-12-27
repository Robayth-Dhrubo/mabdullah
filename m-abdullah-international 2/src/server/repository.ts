/**
 * The boundary between the application and whatever is storing its data.
 *
 * Everything above this line works in domain objects. Everything below it is
 * either the in-memory store used for development and tests, or Supabase.
 * Swapping one for the other must change nothing else.
 */

import type { TeamDirectory } from "@/lib/team";
import type {
  Application,
  ApplicationStage,
  Course,
  Destination,
  Enquiry,
  EnquiryKind,
  Job,
  MediaAsset,
  MediaCategory,
  Notice,
  StaffMember,
  Story,
  TradeGroup,
} from "@/lib/domain";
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

export type JobFilter = {
  countrySlug?: string | undefined;
  categorySlug?: string | undefined;
  /** Closed circulars are excluded unless asked for: the archive asks. */
  includeClosed?: boolean | undefined;
};

export type MediaMeta = {
  videoUrl?: string | undefined;
  category: MediaCategory;
  alt: string;
  caption?: string | undefined;
  published: boolean;
};

export type UploadedFile = {
  name: string;
  type: string;
  size: number;
  bytes: Uint8Array;
};

/** What a candidate is allowed to learn from a reference number alone. */
export type StatusResult = {
  reference: string;
  stage: ApplicationStage;
  submittedAt: string;
  jobTitle?: string;
};

export type DashboardStats = {
  openJobs: number;
  closingSoon: number;
  newApplications: number;
  unhandledEnquiries: number;
  liveNotices: number;
  unpublishedStories: number;
};

export type TeamChange = {
  action: "team.create" | "team.update" | "team.delete";
  id: string;
  upload: UploadedFile | null;
  retiredPhoto: string | null;
};

export type Actor = { id: string } | null;

export interface Repository {
  /** True when this is the real database rather than the development store. */
  readonly persistent: boolean;

  // ---------------------------------------------------------- public reads
  listJobs(filter?: JobFilter): Promise<Job[]>;
  getJob(slug: string): Promise<Job | null>;
  listNotices(): Promise<Notice[]>;
  listCourses(): Promise<Course[]>;
  listStories(): Promise<Story[]>;
  listMedia(): Promise<MediaAsset[]>;
  getSettings(): Promise<SettingsInput & { starter?: boolean }>;

  // ---------------------------------------------------------- public writes
  createApplication(
    input: ApplicationInput,
    cv: UploadedFile | null,
  ): Promise<{ reference: string }>;
  createEnquiry(
    kind: EnquiryKind,
    input: EnquiryInput | ManpowerRequestInput,
  ): Promise<void>;
  lookupApplication(reference: string): Promise<StatusResult | null>;

  // ---------------------------------------------------------- admin: jobs
  adminListJobs(): Promise<Job[]>;
  saveJob(actor: Actor, input: JobInput, id?: string): Promise<Job>;
  deleteJob(actor: Actor, id: string): Promise<void>;

  // ---------------------------------------------------------- admin: notices
  adminListNotices(): Promise<Notice[]>;
  saveNotice(actor: Actor, input: NoticeInput, id?: string): Promise<Notice>;
  deleteNotice(actor: Actor, id: string): Promise<void>;

  // ---------------------------------------------------------- admin: people
  listApplications(stage?: ApplicationStage): Promise<Application[]>;
  getApplication(id: string): Promise<Application | null>;
  setApplicationStage(
    actor: Actor,
    id: string,
    stage: ApplicationStage,
    notes?: string,
    revision?: string,
    contact?: CandidateContact,
  ): Promise<void>;
  /** Removes the record and its CV for good, for a privacy request or expiry. */
  deleteApplication(actor: Actor, id: string): Promise<void>;
  /** A short-lived link. Never a public URL — the bucket is private. */
  cvDownloadUrl(id: string): Promise<string | null>;

  listEnquiries(handled?: boolean): Promise<Enquiry[]>;
  setEnquiryHandled(actor: Actor, id: string, handled: boolean): Promise<void>;
  deleteEnquiry(actor: Actor, id: string): Promise<void>;

  // ---------------------------------------------------------- admin: content
  getTeam(): Promise<TeamDirectory>;
  /** Write only if the prior revision still matches. */
  writeTeam(
    actor: Actor,
    team: TeamDirectory,
    change: TeamChange,
  ): Promise<void>;

  adminListCourses(): Promise<Course[]>;
  saveCourse(actor: Actor, input: CourseInput, id?: string): Promise<Course>;
  deleteCourse(actor: Actor, id: string): Promise<void>;

  adminListStories(): Promise<
    (Story & { published: boolean; consentRecorded: boolean })[]
  >;
  saveStory(actor: Actor, input: StoryInput, id?: string): Promise<void>;
  deleteStory(actor: Actor, id: string): Promise<void>;

  saveSettings(actor: Actor, input: SettingsInput): Promise<void>;

  adminListMedia(): Promise<(MediaAsset & { published: boolean })[]>;
  /** Returns the address of a newly uploaded picture. */
  saveMedia(
    actor: Actor,
    meta: MediaMeta,
    file: UploadedFile | null,
    id?: string,
  ): Promise<string | undefined>;
  deleteMedia(actor: Actor, id: string): Promise<void>;
  /** Stores a poster or document anyone may open, and returns its address. */
  uploadPublic(
    folder: "posters" | "attachments",
    file: UploadedFile,
  ): Promise<string>;

  adminListDestinations(): Promise<Destination[]>;
  saveDestination(
    actor: Actor,
    input: DestinationInput,
    id?: string,
  ): Promise<void>;
  deleteDestination(actor: Actor, id: string): Promise<void>;

  adminListTradeGroups(): Promise<TradeGroup[]>;
  saveTradeGroup(
    actor: Actor,
    input: TradeGroupInput,
    id?: string,
  ): Promise<void>;
  deleteTradeGroup(actor: Actor, id: string): Promise<void>;

  // ---------------------------------------------------------- admin: staff
  listStaff(): Promise<StaffMember[]>;
  getStaff(userId: string): Promise<StaffMember | null>;
  /** Creates the sign-in as well. Throws when the address is taken. */
  addStaff(
    actor: Actor,
    input: StaffInput & { email: string },
    password: string,
  ): Promise<void>;
  updateStaff(actor: Actor, id: string, input: StaffInput): Promise<void>;
  setStaffActive(actor: Actor, id: string, active: boolean): Promise<void>;
  /** `temporary` makes them choose their own the next time they sign in. */
  setStaffPassword(
    actor: Actor,
    id: string,
    password: string,
    temporary: boolean,
  ): Promise<void>;

  stats(): Promise<DashboardStats>;
}

/**
 * Reference numbers a candidate can read over the phone: MAI-YYYY-XXXXX.
 * No ambiguous characters, because these get dictated and written on paper.
 */
const ALPHABET = "ACDEFGHJKLMNPQRTUVWXY349";

export function newReference(now = new Date()): string {
  let tail = "";
  const bytes = new Uint8Array(12);
  crypto.getRandomValues(bytes);
  for (const byte of bytes) tail += ALPHABET[byte % ALPHABET.length];
  return `MAI-${now.getFullYear()}-${tail}`;
}

/** Shapes an employer requirement into the enquiry record's extra fields. */
export function manpowerExtra(
  input: ManpowerRequestInput,
): Record<string, string> {
  return {
    headcount: String(input.headcount),
    timeline: input.timeline,
    roles: input.roles,
    terms: input.terms,
  };
}

export function isManpower(
  input: EnquiryInput | ManpowerRequestInput,
): input is ManpowerRequestInput {
  return "company" in input;
}
