/**
 * Example notices for development and tests. Production reads notices from the
 * database and never falls back to these.
 */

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
  kind: NoticeKind;
  title: string;
  publishedOn: string;
  body: string;
  country?: string;
  relatedJob?: { label: string; slug: string };
};

export const notices: Notice[] = [
  {
    id: "interview-schedule",
    kind: "Interview",
    title: "Interview and trade test schedule for construction trades",
    publishedOn: "1 December 2026",
    body: "Candidates shortlisted for the Saudi Arabia construction circular are called to the Dhaka office for a trade test. Bring your passport, your trade certificate if you hold one, and the reference number from your application. Arrive an hour before your slot.",
    country: "Saudi Arabia",
    relatedJob: {
      label: "Masons and carpenters for a building project",
      slug: "construction-mason-carpenter-saudi-arabia",
    },
  },
  {
    id: "deadline-reminder",
    kind: "Deadline",
    title: "Applications closing for heavy vehicle drivers",
    publishedOn: "1 December 2026",
    body: "The driver circular for the United Arab Emirates closes shortly. Applications received after the closing date cannot be forwarded to the employer. Candidates who have applied do not need to apply again.",
    country: "United Arab Emirates",
    relatedJob: {
      label: "Heavy vehicle and trailer drivers",
      slug: "heavy-vehicle-drivers-uae",
    },
  },
  {
    id: "beware-of-brokers",
    kind: "Candidate instruction",
    title: "Verify any circular issued in our name",
    publishedOn: "1 December 2026",
    body: "Every circular we recruit for appears on this website under licence RL No. 2205. If you are shown a circular in our name that is not listed here, or you are asked for money outside our offices, call the recruitment office before you pay anything. Always ask for a receipt.",
  },
  {
    id: "training-intake",
    kind: "Training",
    title: "Next intake at Raabed Technical Training Center",
    publishedOn: "1 December 2026",
    body: "Enrolment for the next trade intake at Raabed Technical Training Center is open. Course dates, fees and the registration procedure are published on the training page once confirmed.",
  },
];

export const noticeKinds: NoticeKind[] = [
  "Interview",
  "Recruitment update",
  "Deadline",
  "Training",
  "Office",
  "Candidate instruction",
  "Procedure change",
];
