/**
 * Validation, shared by the browser form and the server function behind it.
 *
 * One schema per operation, used in both places, so a rule can never be
 * enforced in the browser and forgotten on the server.
 */

import { z } from "zod";
import { phones, emails, offices } from "./contact";
import { activities, validDay } from "./recruitment";

import { type Access, areas, tidyAccess } from "./access";

const trimmed = (max: number) =>
  z.string().trim().max(max, `Use ${max} characters or fewer`);

const requiredText = (label: string, max = 500) =>
  z
    .string({ error: `${label} is required` })
    .trim()
    .min(1, `${label} is required`)
    .max(max, `Use ${max} characters or fewer`);

const chooseOne = { error: "Choose one from the list" };

/** Loose on purpose: candidates write numbers in several formats. */
const phone = z
  .string({ error: "Enter a phone number we can call" })
  .trim()
  .max(32, "Enter one phone number")
  .min(6, "Enter a phone number we can call")
  .regex(/^[+\d][\d\s\-()]*$/, "Use digits, spaces, + and - only");

const optionalPhone = z
  .union([phone, z.literal("")], { error: "Enter a phone number we can call" })
  .optional();

const email = z
  .string({ error: "Enter a valid email address" })
  .trim()
  .max(254, "Enter a valid email address")
  .email("Enter a valid email address");
const optionalEmail = z
  .union([email, z.literal("")], { error: "Enter a valid email address" })
  .optional();

/** Rejects a submission whose consent box was not ticked. */
const consent = z.literal(true, {
  error: "We cannot process an application without this",
});

export const CV_MAX_BYTES = 4 * 1024 * 1024;

export const CV_MIME_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
] as const;

// ------------------------------------------------------------------ public

export const applicationSchema = z.object({
  fullName: requiredText("Your full name", 120),
  phone,
  whatsapp: optionalPhone,
  email: optionalEmail,
  presentAddress: requiredText("Your present address", 400),
  countrySlug: trimmed(80).optional(),
  categorySlug: trimmed(80).optional(),
  /** Empty means a general registration rather than a specific circular. */
  jobSlug: trimmed(120).optional(),
  education: requiredText("Your educational qualifications", 1000),
  experience: requiredText("Your work experience", 2000),
  languages: trimmed(300).optional(),
  passportStatus: requiredText("Your passport status", 120),
  consent,
});

export type ApplicationInput = z.infer<typeof applicationSchema>;

export const enquirySchema = z.object({
  consent,
  name: requiredText("Your name", 120),
  phone,
  email: optionalEmail,
  countrySlug: trimmed(80).optional(),
  categorySlug: trimmed(80).optional(),
  message: requiredText("A message", 2000),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export const manpowerRequestSchema = z.object({
  consent,
  company: requiredText("Your company name", 160),
  contactName: requiredText("A contact person", 120),
  position: trimmed(120).optional(),
  email,
  phone,
  countrySlug: trimmed(80).optional(),
  categorySlug: requiredText("A trade group", 80),
  headcount: z.coerce
    .number()
    .int("Give a whole number")
    .min(1, "At least one worker")
    .max(10000, "Call the office for a requirement this size"),
  timeline: requiredText("When you need them", 80),
  roles: requiredText("The roles and skills required", 2000),
  terms: requiredText("Salary, benefits and contract terms", 2000),
  message: trimmed(2000).optional(),
});

export type ManpowerRequestInput = z.infer<typeof manpowerRequestSchema>;

export const statusLookupSchema = z.object({
  reference: trimmed(40)
    .min(6, "A reference number is at least six characters")
    .transform((value) => value.toUpperCase()),
});

// ------------------------------------------------------------------ admin

const slug = z
  .string({ error: "A web address is required" })
  .trim()
  .max(120, "Use 120 characters or fewer")
  .min(2, "A web address is required")
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "Use lowercase English letters, numbers and hyphens",
  );

const lines = z
  .string()
  .max(4000)
  .transform((value) =>
    value
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean),
  );

export const approvedLink = z
  .union(
    [
      z.literal(""),
      z
        .string()
        .trim()
        .max(500)
        .url()
        .startsWith("https://", "Use a full https:// link.")
        .refine((url) => {
          try {
            const parsed = new URL(url);
            return (
              !parsed.username && !parsed.password && Boolean(parsed.hostname)
            );
          } catch {
            return false;
          }
        }, "Use a public link without login details."),
    ],
    { error: "Use a full link that starts with https://" },
  )
  .optional();

export const mediaInputSchema = z.object({
  category: z.enum(
    [
      "office",
      "management",
      "recruitment",
      "training_centre",
      "training_session",
      "events",
      "success",
    ],
    chooseOne,
  ),
  alt: requiredText("An image description", 300),
  caption: trimmed(600).optional(),
  videoUrl: approvedLink,
  published: z.boolean(),
});

export const jobInputSchema = z.object({
  posterUrl: approvedLink,
  slug,
  title: requiredText("A job title", 200),
  countrySlug: requiredText("A destination", 80),
  categorySlug: requiredText("A trade", 80),
  status: z.enum(["draft", "open", "closing-soon", "closed"], chooseOne),
  vacancies: z.coerce
    .number({ error: "Enter a number" })
    .int("Give a whole number")
    .min(0, "Enter 0 or more")
    .max(100000, "That number is too large"),
  summary: requiredText("A short summary", 500),
  employer: trimmed(200).optional(),
  /** Unticked keeps the employer's name off the public circular. */
  employerPublished: z.boolean().default(false),
  salary: trimmed(300).optional(),
  benefits: lines,
  qualifications: lines,
  experience: trimmed(500).default(""),
  age: trimmed(80).optional(),
  hours: trimmed(300).default(""),
  contract: trimmed(300).default(""),
  documents: lines,
  interview: trimmed(500).default(""),
  deadline: trimmed(40).optional(),
});

export type JobInput = z.infer<typeof jobInputSchema>;

export const noticeInputSchema = z.object({
  attachmentUrl: approvedLink,
  kind: z.enum(
    [
      "Interview",
      "Recruitment update",
      "Deadline",
      "Training",
      "Office",
      "Candidate instruction",
      "Procedure change",
    ],
    chooseOne,
  ),
  title: requiredText("A notice title", 200),
  body: requiredText("The notice text", 4000),
  countrySlug: trimmed(80).optional(),
  jobSlug: trimmed(120).optional(),
  publish: z.boolean().default(true),
  publishOn: trimmed(10).optional(),
  expiresAt: trimmed(40).optional(),
});

export type NoticeInput = z.infer<typeof noticeInputSchema>;

export const courseInputSchema = z.object({
  slug,
  title: requiredText("A course title", 200),
  description: trimmed(2000).default(""),
  skills: lines,
  eligibility: trimmed(500).optional(),
  duration: trimmed(120).optional(),
  location: trimmed(200).optional(),
  schedule: trimmed(300).optional(),
  nextIntake: trimmed(120).optional(),
  /** Left empty unless the company approved the figure for publication. */
  fees: trimmed(200).optional(),
  certificate: trimmed(200).optional(),
  registration: trimmed(500).optional(),
  published: z.boolean().default(false),
});

export type CourseInput = z.infer<typeof courseInputSchema>;

export const storyInputSchema = z
  .object({
    mediaUrl: approvedLink,
    displayName: requiredText("The name to display", 120),
    countrySlug: trimmed(80).optional(),
    occupation: trimmed(160).default(""),
    story: requiredText("The candidate's own words", 3000),
    consentRecorded: z.boolean().default(false),
    consentNote: trimmed(500).optional(),
    published: z.boolean().default(false),
  })
  .refine((value) => !value.published || value.consentRecorded, {
    path: ["published"],
    message: "A story cannot be published until consent is recorded",
  });

export type StoryInput = z.infer<typeof storyInputSchema>;

export const destinationInputSchema = z.object({
  name: requiredText("A country name", 120),
  slug,
  region: requiredText("A region", 80),
  isTarget: z.boolean().default(false),
  active: z.boolean().default(true),
  trades: lines,
});

export type DestinationInput = z.infer<typeof destinationInputSchema>;

export const tradeGroupInputSchema = z.object({
  name: requiredText("A trade group name", 120),
  slug,
  roles: lines,
});

export type TradeGroupInput = z.infer<typeof tradeGroupInputSchema>;

const accessSchema = z
  .partialRecord(z.enum(areas), z.enum(["view", "edit"]))
  .transform((access) => tidyAccess(access as Access));

export const staffInputSchema = z.object({
  fullName: requiredText("A name", 120),
  jobTitle: trimmed(80),
  administrator: z.boolean(),
  access: accessSchema,
});

export type StaffInput = z.infer<typeof staffInputSchema>;

export const newStaffSchema = staffInputSchema.extend({
  email: email.toLowerCase(),
});

export const NEW_PASSWORD_MIN = 12;

export const changePasswordSchema = z.object({
  current: z.string().max(200).default(""),
  password: z
    .string()
    .min(NEW_PASSWORD_MIN, `Use at least ${NEW_PASSWORD_MIN} characters`)
    // The sign-in service reads no further than this.
    .refine((value) => new TextEncoder().encode(value).length <= 72, {
      error: "Use a shorter password",
    }),
});

export type CandidateContact = Pick<
  ApplicationInput,
  "phone" | "whatsapp" | "email" | "presentAddress"
>;

export const stageUpdateSchema = z.object({
  id: trimmed(64).min(1),
  stage: z.enum(
    [
      "received",
      "under_review",
      "shortlisted",
      "interview",
      "selected",
      "documentation",
      "ready_to_travel",
      "closed",
    ],
    chooseOne,
  ),
  internalNotes: trimmed(2000).optional(),
  contact: applicationSchema
    .pick({ phone: true, whatsapp: true, email: true, presentAddress: true })
    .strict()
    .optional(),
  revision: z.string().datetime({ offset: true }).optional(),
  followUp: z
    .object({
      day: z.string().refine(validDay, "Choose a valid day."),
      time: z
        .string()
        .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Choose a valid time."),
      kind: z.enum(activities),
    })
    .nullable()
    .optional(),
});

export const loginSchema = z.object({
  email,
  password: z.string().min(8, "At least eight characters"),
});

/** Office contact details, editable without a deploy. */
export const settingsSchema = z.object({
  directory: z
    .object({
      phones: z
        .array(
          phone.refine(
            (n) => n.replace(/\D/g, "").length >= 6,
            "Enter a complete phone number",
          ),
        )
        .length(phones.length),
      emails: z.array(email).length(emails.length),
      addresses: z
        .array(trimmed(350).min(1, "Enter the office address"))
        .length(offices.length),
    })
    .optional(),
  retention: trimmed(600).optional(),
  /** Days before the dashboard flags a record for removal. */
  retentionDays: z.number().int().min(1).max(3650).optional(),
  intakeApproved: z.boolean().optional(),
  whatsapp: trimmed(32).optional(),
  openingHours: trimmed(300).optional(),
  mapsMain: approvedLink,
  mapsSecond: approvedLink,
  facebook: approvedLink,
  instagram: approvedLink,
  linkedin: approvedLink,
  youtube: approvedLink,
});

export type SettingsInput = z.infer<typeof settingsSchema>;

// Public team profiles are independent of staff accounts and permissions.
const teamId = z.string().regex(/^[a-z0-9-]{1,64}$/, "Choose a team member.");
export const teamFields = z.strictObject({
  name: requiredText("Full name", 120),
  role: requiredText("Role", 120),
  reportsTo: teamId.nullable(),
  department: trimmed(120),
  bio: trimmed(1200),
  education: trimmed(300),
  highlight: trimmed(300),
  email: z.union([email, z.literal("")], {
    error: "Enter a valid work email.",
  }),
  phone: z.union([phone, z.literal("")], {
    error: "Enter a valid work number.",
  }),
  published: z.boolean(),
});
export const teamTarget = z.strictObject({
  revision: z.uuid().nullable(),
  id: teamId,
});

// One imported office profile has no confirmed title yet.
export const teamRecord = teamFields.extend({
  id: teamId,
  role: trimmed(120),
  // null refers to a bundled portrait, resolved afresh after each build.
  photo: approvedLink.unwrap().nullable(),
});
export const teamDocument = z.strictObject({
  revision: z.uuid(),
  members: z.array(teamRecord),
});
