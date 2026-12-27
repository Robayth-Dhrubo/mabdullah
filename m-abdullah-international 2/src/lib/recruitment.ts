import {
  stageLabel,
  type Application,
  type ApplicationStage,
  type Job,
} from "./domain";
import { officeDate, publicStatus } from "./publication";

export const stages = Object.keys(stageLabel) as ApplicationStage[];
export const activities = [
  "Call",
  "Interview",
  "Trade test",
  "Document check",
  "Travel check",
] as const;
export type FollowUp = {
  kind: (typeof activities)[number];
  day: string;
  time: string;
};

export function validDay(day: string) {
  const ms = Date.parse(day + "T00:00:00Z");
  return (
    /^\d{4}-\d{2}-\d{2}$/.test(day) &&
    Number.isFinite(ms) &&
    new Date(ms).toISOString().slice(0, 10) === day
  );
}

// A single, versioned last line in the private notes column. Older free text
// remains intact. Never put this in the applicant-facing tracking response.
const marker = "[MAI task v1] ";
export function reviewNotes(value = ""): {
  notes: string;
  task: FollowUp | null;
} {
  const index = value.lastIndexOf("\n") + 1;
  const last = value.slice(index);
  if (last.startsWith(marker)) {
    const [day, time, kind] = last.slice(marker.length).split("|");
    const activity = activities.find((a) => a === kind);
    if (
      day &&
      validDay(day) &&
      time &&
      /^([01]\d|2[0-3]):[0-5]\d$/.test(time) &&
      activity &&
      last === marker + [day, time, activity].join("|")
    ) {
      return {
        notes: value.slice(0, Math.max(0, index - 1)),
        task: { day, time, kind: activity },
      };
    }
  }
  return { notes: value, task: null };
}
export function saveNotes(notes: string, task: FollowUp | null) {
  const text = notes.trim();
  if (reviewNotes(text).task)
    throw new Error("Use Schedule to add a follow-up instead of a task code.");
  return task
    ? [text, marker + [task.day, task.time, task.kind].join("|")]
        .filter(Boolean)
        .join("\n")
    : text;
}

export function officeDay(offset = 0, now = Date.now()) {
  return officeDate(new Date(now + offset * 86400000).toISOString());
}
export function officeLabel(
  date: string,
  options: Intl.DateTimeFormatOptions = { day: "numeric", month: "short" },
) {
  return new Date(date).toLocaleDateString("en-GB", {
    ...options,
    timeZone: "Asia/Dhaka",
  });
}
export function closingSoon(job: Job, now = new Date()) {
  return (
    !!job.deadlineDate &&
    publicStatus(job.status, job.deadlineDate, now) === "closing-soon" &&
    job.deadlineDate <= officeDay(3, now.getTime())
  );
}

export type DeskEvent = {
  id: string;
  name: string;
  description: string;
  day: string;
  time: string;
  type: "application" | "job";
};
export function agenda(
  applications: Application[],
  jobs: Job[],
  today: string,
) {
  const events: DeskEvent[] = [];
  for (const a of applications) {
    const { task } = reviewNotes(a.internalNotes);
    if (task)
      events.push({
        id: a.id,
        name: a.fullName,
        description: task.kind,
        day: task.day,
        time: task.time,
        type: "application",
      });
  }
  for (const job of jobs) {
    if (
      job.deadlineDate &&
      job.deadlineDate >= today &&
      (job.status === "open" || job.status === "closing-soon")
    ) {
      events.push({
        id: job.slug,
        name: job.title,
        description: "Circular closes",
        day: job.deadlineDate,
        time: "23:59",
        type: "job",
      });
    }
  }
  return events.sort(
    (a, b) =>
      a.day.localeCompare(b.day) ||
      a.time.localeCompare(b.time) ||
      a.name.localeCompare(b.name),
  );
}

export type ReviewSearch = {
  view?: "pipeline";
  job?: string;
  stage?: ApplicationStage;
  candidate?: string;
  country?: string;
};
export function reviewSearch(input: Record<string, unknown>): ReviewSearch {
  const word = (value: unknown) =>
    typeof value === "string" && value.length <= 150 && value.length > 0;
  return {
    ...(input["view"] === "pipeline" ? { view: "pipeline" as const } : {}),
    ...(word(input["job"]) ? { job: input["job"] as string } : {}),
    ...(word(input["country"]) ? { country: input["country"] as string } : {}),
    ...(stages.includes(input["stage"] as ApplicationStage)
      ? { stage: input["stage"] as ApplicationStage }
      : {}),
    ...(word(input["candidate"])
      ? { candidate: input["candidate"] as string }
      : {}),
  };
}
export const general = "~general";
export const jobOf = (a: Application) => a.job?.slug ?? general;
export const titleOf = (a: Application) =>
  a.job?.title ?? a.category ?? "General registration";
export function matchApplications(
  rows: Application[],
  search: ReviewSearch,
  query: string,
) {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return rows.filter((a) => {
    if (
      (search.stage && a.stage !== search.stage) ||
      (search.job && jobOf(a) !== search.job) ||
      (search.country && a.country !== search.country)
    )
      return false;
    if (!terms.length) return true;
    const haystack = [
      a.fullName,
      a.reference,
      titleOf(a),
      a.country,
      a.category,
      a.phone,
      a.email,
    ]
      .join(" ")
      .toLowerCase();
    return terms.every((term) => haystack.includes(term));
  });
}
