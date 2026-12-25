/**
 * Domain types shared by the pages, the forms and the server.
 *
 * These describe what the application works with, not what the database stores.
 * A repository turns rows into these; the pages never see a row.
 */

/** Top, left, bottom and right of a line, in thousandths of the picture. */
export type PictureBox = [number, number, number, number];

export type JobStatus = "draft" | "open" | "closing-soon" | "closed";

export type Job = {
  id: string;
  /** Loaded with the site and never saved by staff. See server/starter.ts. */
  starter?: boolean;
  slug: string;
  title: string;
  country: string;
  countrySlug: string;
  category: string;
  status: JobStatus;
  vacancies: number;
  summary: string;
  /** Present only where the employer approved publication. */
  employer?: string;
  /** Free text. Absent means "ask the office" — never an invented figure. */
  salary?: string;
  benefits: string[];
  qualifications: string[];
  experience: string;
  age?: string;
  hours: string;
  contract: string;
  documents: string[];
  interview: string;
  deadline?: string;
  deadlineDate?: string;
  categorySlug?: string;
  employerPublished?: boolean;
  publishedOn: string;
  posterUrl?: string;
  /** The words inside the poster. See server/pictures.ts. */
  words?: string;
  /** Where each line of `words` sits in the picture. */
  boxes?: PictureBox[];
  /** Destination photograph, resolved to a URL the browser can load. */
  img: string;
};

export type NoticeKind =
  | "Interview"
  | "Recruitment update"
  | "Deadline"
  | "Training"
  | "Office"
  | "Candidate instruction"
  | "Procedure change";

export type Notice = {
  id: string;
  /** Loaded with the site and never saved by staff. See server/starter.ts. */
  starter?: boolean;
  kind: NoticeKind;
  title: string;
  body: string;
  publishedOn: string;
  country?: string;
  relatedJob?: { label: string; slug: string };
  attachmentUrl?: string;
  /** The words inside the attachment. See server/pictures.ts. */
  words?: string;
  /** Where each line of `words` sits in the picture. */
  boxes?: PictureBox[];
  countrySlug?: string;
  publishOn?: string;
  expiresAt?: string;
};

export type Course = {
  id: string;
  /** Loaded with the site and never saved by staff. See server/starter.ts. */
  starter?: boolean;
  slug: string;
  title: string;
  description: string;
  skills: string[];
  eligibility?: string;
  duration?: string;
  location?: string;
  schedule?: string;
  nextIntake?: string;
  /** Absent unless the company approved a figure for publication. */
  fees?: string;
  certificate?: string;
  registration?: string;
};

export type Story = {
  id: string;
  name: string;
  country: string;
  occupation: string;
  story: string;
  mediaUrl?: string;
};

export type MediaCategory =
  | "office"
  | "management"
  | "recruitment"
  | "training_centre"
  | "training_session"
  | "events"
  | "success";

export type MediaAsset = {
  videoUrl?: string;
  id: string;
  category: MediaCategory;
  url: string;
  alt: string;
  caption?: string;
  /** The words inside the picture. See server/pictures.ts. */
  words?: string;
  /** Where each line of `words` sits in the picture. */
  boxes?: PictureBox[];
};

/** Where an application has reached. The candidate sees the label, not the key. */
export type ApplicationStage =
  | "received"
  | "under_review"
  | "shortlisted"
  | "interview"
  | "selected"
  | "documentation"
  | "ready_to_travel"
  | "closed";

export const stageLabel: Record<ApplicationStage, string> = {
  received: "Received",
  under_review: "Under review",
  shortlisted: "Shortlisted",
  interview: "Interview or trade test",
  selected: "Selected",
  documentation: "Documentation",
  ready_to_travel: "Ready to travel",
  closed: "Closed",
};

/** What a candidate is told when they look up their reference number. */
export const stageExplanation: Record<ApplicationStage, string> = {
  received:
    "Your CV and details are with us and your reference number is live.",
  under_review:
    "A recruitment officer is checking your trade, experience and documents against open circulars.",
  shortlisted:
    "You have been put forward to an employer for a specific circular.",
  interview:
    "You have been called for assessment. The date and place are in the notice and in the call you receive.",
  selected: "The employer has selected you. Documentation and clearance begin.",
  documentation: "Medical, contract, visa and BMET clearance are in progress.",
  ready_to_travel:
    "Everything is in order and your departure is being scheduled.",
  closed:
    "This application is closed. Call the office if you would like to be considered for something else.",
};

export type Application = {
  id: string;
  reference: string;
  fullName: string;
  phone: string;
  whatsapp?: string;
  email?: string;
  presentAddress: string;
  country?: string;
  category?: string;
  job?: { title: string; slug: string };
  education: string;
  experience: string;
  languages?: string;
  passportStatus: string;
  hasCv: boolean;
  stage: ApplicationStage;
  internalNotes?: string;
  submittedAt: string;
};

export type EnquiryKind = "candidate" | "employer";

export type Enquiry = {
  id: string;
  kind: EnquiryKind;
  name: string;
  email?: string;
  phone?: string;
  company?: string;
  position?: string;
  country?: string;
  category?: string;
  message: string;
  /** Employer requirements carry extra fields; they ride here. */
  extra: Record<string, string>;
  handled: boolean;
  receivedAt: string;
};

export type Destination = {
  id: string;
  name: string;
  slug: string;
  region: string;
  /** An ambition, not a destination with vacancies. */
  isTarget: boolean;
  active: boolean;
  trades: string[];
};

export type TradeGroup = {
  id: string;
  name: string;
  slug: string;
  roles: string[];
};

export type StaffRole =
  | "super_admin"
  | "recruitment_officer"
  | "content_editor"
  | "translation_reviewer";

export const roleLabel: Record<StaffRole, string> = {
  super_admin: "Super administrator",
  recruitment_officer: "Recruitment officer",
  content_editor: "Content editor",
  translation_reviewer: "Translation reviewer",
};

/** What each role is allowed to do, in one place so the UI and the server agree. */
export const rolePermissions: Record<
  StaffRole,
  {
    candidates: boolean;
    jobs: boolean;
    notices: boolean;
    content: boolean;
    staff: boolean;
    translations: boolean;
  }
> = {
  super_admin: {
    notices: true,
    candidates: true,
    jobs: true,
    content: true,
    staff: true,
    translations: true,
  },
  recruitment_officer: {
    notices: true,
    candidates: true,
    jobs: true,
    content: false,
    staff: false,
    translations: false,
  },
  content_editor: {
    notices: true,
    candidates: false,
    jobs: false,
    content: true,
    staff: false,
    translations: false,
  },
  translation_reviewer: {
    notices: false,
    candidates: false,
    jobs: false,
    content: false,
    staff: false,
    translations: true,
  },
};

export type StaffMember = {
  id: string;
  fullName: string;
  email?: string;
  role: StaffRole;
  active: boolean;
};

/** Bumped whenever the wording of the privacy notice changes. */
export const NOTICE_VERSION = "2026-12-25";
