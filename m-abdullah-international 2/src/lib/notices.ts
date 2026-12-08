/**
 * Notices.
 *
 * SAMPLE DATA, as with the circulars. The shape follows the notice fields in
 * the architecture plan: title, publication date, body, related country or
 * category, optional attachment, related circular and an expiry date.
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

export const noticesAreSample = true;

export const notices: Notice[] = [
  {
    id: "interview-schedule",
    kind: "Interview",
    title: "Interview and trade test schedule — construction trades",
    publishedOn: "Sample notice",
    body: "Candidates shortlisted for the Saudi Arabia construction circular are called to the Dhaka office for a trade test. Bring your passport, your trade certificate if you hold one, and the reference number from your application. Arrive an hour before your slot.",
    country: "Saudi Arabia",
    relatedJob: {
      label: "Masons and carpenters — building project",
      slug: "construction-mason-carpenter-saudi-arabia",
    },
  },
  {
    id: "deadline-reminder",
    kind: "Deadline",
    title: "Applications closing — heavy vehicle drivers",
    publishedOn: "Sample notice",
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
    publishedOn: "Sample notice",
    body: "Every circular we recruit for appears on this website under licence RL No. 2205. If you are shown a circular in our name that is not listed here, or you are asked for money outside our offices, call the recruitment office before you pay anything. Always ask for a receipt.",
  },
  {
    id: "training-intake",
    kind: "Training",
    title: "Next intake — Raabed Technical Training Center",
    publishedOn: "Sample notice",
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
