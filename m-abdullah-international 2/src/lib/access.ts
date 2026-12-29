/**
 * What each person may open in the staff portal.
 *
 * Access belongs to the person, not to a job title. Every section of the portal
 * is one area, and somebody has no access to it, may view it, or may change it.
 * The menu, the pages and the server functions all read this file, and the
 * database repeats the same rules in `staff_can` (docs/backend/schema.sql).
 */

export const areaGroups = ["Recruitment", "Website", "Administration"] as const;

type AreaInfo = {
  label: string;
  group: (typeof areaGroups)[number];
  /** Said under the name when the name alone does not say enough. */
  note?: string;
  /** There is nothing to change here, so it is only ever opened or closed. */
  viewOnly?: true;
  /** No longer offered in the portal; kept so old records still read. */
  hidden?: true;
};

const info = {
  applications: {
    label: "Applications",
    group: "Recruitment",
    note: "Candidate details and private notes. Editors can correct contact details, change stages and manage follow-ups.",
  },
  cvs: {
    label: "Candidate CVs",
    group: "Recruitment",
    note: "Download the CV that came with an application.",
    viewOnly: true,
  },
  enquiries: {
    label: "Enquiries",
    group: "Recruitment",
    note: "Messages from candidates and employers.",
  },
  jobs: { label: "Job circulars", group: "Recruitment" },
  destinations: { label: "Destinations and trades", group: "Recruitment" },
  notices: { label: "Notices", group: "Website" },
  training: { label: "Training courses", group: "Website" },
  stories: { label: "Success stories", group: "Website" },
  media: { label: "Photos and video", group: "Website" },
  pages: {
    label: "Our Team",
    group: "Website",
    note: "Profiles, photos and reporting lines.",
  },
  settings: { label: "Contact details", group: "Website" },
  translations: { label: "Translations", group: "Website", hidden: true },
  staff: {
    label: "Staff and access",
    group: "Administration",
    note: "Add people and choose their access, never more than their own.",
  },
  audit: {
    label: "Audit history",
    group: "Administration",
    note: "Who changed or opened what.",
    viewOnly: true,
  },
} satisfies Record<string, AreaInfo>;

export type Area = keyof typeof info;
export type Level = "view" | "edit";
export type Access = Partial<Record<Area, Level>>;

export const areaInfo: Record<Area, AreaInfo> = info;
export const areas = Object.keys(info) as Area[];

export type AccessHolder = { administrator: boolean; access: Access };

/** The one question every page and every server function asks. */
export function allows(
  staff: AccessHolder,
  area: Area,
  level: Level = "view",
): boolean {
  if (staff.administrator) return true;
  const held = staff.access[area];
  return held === "edit" || (level === "view" && held === "view");
}

/**
 * Whether `giver` holds everything `other` holds. Somebody who looks after
 * staff accounts may only touch people they cover, or they could hand
 * themselves a new account that opens more than their own.
 */
export function covers(giver: AccessHolder, other: AccessHolder): boolean {
  if (giver.administrator) return true;
  if (other.administrator) return false;
  return areas.every((area) => {
    const level = other.access[area];
    return !level || allows(giver, area, level);
  });
}

/** Drops combinations that mean nothing, such as a CV without its application. */
export function tidyAccess(access: Access): Access {
  const tidy: Access = {};
  for (const area of areas) {
    const level = access[area];
    if (!level || (area === "cvs" && !access.applications)) continue;
    tidy[area] = areaInfo[area].viewOnly ? "view" : level;
  }
  return tidy;
}

/** As the database keeps it: `jobs:edit`, `audit:view`. */
export function toPermissions(access: Access): string[] {
  return Object.entries(tidyAccess(access)).map(
    ([area, level]) => area + ":" + level,
  );
}

export function fromPermissions(list: unknown): Access {
  const access: Access = {};
  if (!Array.isArray(list)) return access;
  for (const entry of list) {
    const [area, level] = String(entry).split(":");
    if (
      Object.hasOwn(info, area!) &&
      (level === "edit" || level === "view") &&
      access[area as Area] !== "edit"
    )
      access[area as Area] = level;
  }
  return tidyAccess(access);
}

const all = (level: Level, ...list: Area[]): Access =>
  Object.fromEntries(list.map((area) => [area, level]));

/** Starting points only. Every line can still be changed afterwards. */
export const accessPresets: { label: string; access: Access }[] = [
  {
    label: "Recruitment",
    access: tidyAccess(
      all(
        "edit",
        "applications",
        "cvs",
        "enquiries",
        "jobs",
        "destinations",
        "notices",
      ),
    ),
  },
  {
    label: "Website",
    access: all(
      "edit",
      "notices",
      "training",
      "stories",
      "media",
      "pages",
      "settings",
    ),
  },
];

/** One plain line for the staff list. */
export function describeAccess(staff: AccessHolder): string {
  if (staff.administrator) return "Full access";
  const names = (level: Level) =>
    areas
      .filter((area) => staff.access[area] === level)
      .map((area) => areaInfo[area].label)
      .join(", ");
  const change = names("edit");
  const view = names("view");
  return (
    [change && "Can change: " + change, view && "Can view: " + view]
      .filter(Boolean)
      .join(". ") || "No access yet"
  );
}
