/**
 * The tables on the company's own hosting, column by column.
 * `hosting/cpanel/tables.sql` creates them. The two must agree.
 *
 * MariaDB has no arrays, no true and false and no time zones, so every column
 * says what it holds and `encode` and `decode` translate. The rest of the
 * website sees the same values either way.
 */

export type Kind = "text" | "number" | "flag" | "json" | "time" | "date";

type Table = {
  columns: Record<string, Kind>;
  /** What makes a row unique, for saving over one that exists. */
  key: string[];
  /** Rows that note when they were last changed. */
  touch?: true;
};

const people = { created_by: "text", updated_by: "text" } as const;
const times = { created_at: "time", updated_at: "time" } as const;

export const TABLES: Record<string, Table> = {
  staff: {
    key: ["id"],
    columns: {
      id: "text",
      full_name: "text",
      job_title: "text",
      role: "text",
      permissions: "json",
      active: "flag",
      created_at: "time",
    },
  },
  countries: {
    key: ["id"],
    columns: {
      id: "text",
      name: "text",
      slug: "text",
      region: "text",
      is_target: "flag",
      active: "flag",
      trades: "json",
      image_path: "text",
      display_order: "number",
    },
  },
  job_categories: {
    key: ["id"],
    columns: {
      id: "text",
      name: "text",
      slug: "text",
      roles: "json",
      display_order: "number",
    },
  },
  jobs: {
    key: ["id"],
    touch: true,
    columns: {
      id: "text",
      slug: "text",
      title: "text",
      country_id: "text",
      category_id: "text",
      status: "text",
      vacancies: "number",
      summary: "text",
      employer_name: "text",
      employer_published: "flag",
      salary_text: "text",
      benefits: "json",
      qualifications: "json",
      experience: "text",
      age_range: "text",
      hours: "text",
      contract: "text",
      documents: "json",
      interview_details: "text",
      deadline: "date",
      poster_path: "text",
      published_at: "time",
      ...people,
      ...times,
    },
  },
  notices: {
    key: ["id"],
    touch: true,
    columns: {
      id: "text",
      kind: "text",
      title: "text",
      body: "text",
      country_id: "text",
      job_id: "text",
      attachment_path: "text",
      published_at: "time",
      expires_at: "time",
      ...people,
      ...times,
    },
  },
  applications: {
    key: ["id"],
    touch: true,
    columns: {
      id: "text",
      reference: "text",
      full_name: "text",
      phone: "text",
      whatsapp: "text",
      email: "text",
      present_address: "text",
      country_id: "text",
      category_id: "text",
      job_id: "text",
      education: "text",
      experience: "text",
      languages: "text",
      passport_status: "text",
      cv_path: "text",
      cv_size: "number",
      cv_mime: "text",
      consent_version: "text",
      consented_at: "time",
      stage: "text",
      internal_notes: "text",
      ...times,
    },
  },
  enquiries: {
    key: ["id"],
    columns: {
      id: "text",
      kind: "text",
      name: "text",
      email: "text",
      phone: "text",
      company: "text",
      position: "text",
      country_id: "text",
      category_id: "text",
      message: "text",
      payload: "json",
      handled: "flag",
      handled_by: "text",
      created_at: "time",
    },
  },
  training_courses: {
    key: ["id"],
    touch: true,
    columns: {
      id: "text",
      slug: "text",
      title: "text",
      description: "text",
      skills: "json",
      eligibility: "text",
      duration: "text",
      location: "text",
      schedule: "text",
      next_intake: "text",
      fees_text: "text",
      certificate: "text",
      registration: "text",
      published: "flag",
      display_order: "number",
      updated_by: "text",
      ...times,
    },
  },
  success_stories: {
    key: ["id"],
    touch: true,
    columns: {
      id: "text",
      display_name: "text",
      country_id: "text",
      occupation: "text",
      story: "text",
      media_path: "text",
      consent_recorded: "flag",
      consent_note: "text",
      published: "flag",
      display_order: "number",
      updated_by: "text",
      ...times,
    },
  },
  media_assets: {
    key: ["id"],
    columns: {
      id: "text",
      category: "text",
      file_path: "text",
      video_url: "text",
      alt_text: "text",
      caption: "text",
      provenance: "text",
      published: "flag",
      uploaded_by: "text",
      created_at: "time",
    },
  },
  site_settings: {
    key: ["key"],
    columns: {
      key: "text",
      value: "json",
      updated_by: "text",
      updated_at: "time",
    },
  },
  translations: {
    key: ["locale", "source"],
    columns: {
      locale: "text",
      source: "text",
      translated: "text",
      corrected: "text",
      updated_at: "time",
    },
  },
  audit_log: {
    key: ["id"],
    columns: {
      id: "number",
      actor: "text",
      action: "text",
      entity: "text",
      entity_id: "text",
      detail: "json",
      created_at: "time",
    },
  },
  rate_limits: {
    key: ["bucket", "window_start"],
    columns: { bucket: "text", window_start: "time", hits: "number" },
  },
};

/** The one link each table has to another, for reading both at once. */
export const LINKS: Record<string, string> = {
  countries: "country_id",
  job_categories: "category_id",
  jobs: "job_id",
};

/**
 * Uploaded files are saved without the site's own address, so nothing breaks
 * when the site moves from a test address to the company's domain.
 */
const HERE = "site:/files/";

function sqlTime(value: unknown): string {
  const text = String(value);
  const exact = text.match(
    /^(\d{4}-\d\d-\d\d)[T ](\d\d:\d\d:\d\d)(\.\d{1,6})?(?:Z|\+00(?::?00)?)$/,
  );
  // Kept to the microsecond: the portal compares it to notice a newer change.
  if (exact) return `${exact[1]} ${exact[2]}${exact[3] ?? ""}`;
  const time = new Date(text);
  if (Number.isNaN(time.getTime())) throw new Error("That is not a time.");
  return time.toISOString().replace("T", " ").replace("Z", "");
}

export function encode(kind: Kind, value: unknown, address: string) {
  if (value === null || value === undefined) return null;
  switch (kind) {
    case "number":
      return Number(value);
    case "flag":
      return value === true || value === "true" ? 1 : 0;
    case "time":
      return sqlTime(value);
    case "date":
      return String(value).slice(0, 10);
    case "json":
      return JSON.stringify(value).replaceAll(`${address}/files/`, HERE);
    case "text":
      return String(value).replaceAll(`${address}/files/`, HERE);
  }
}

export function decode(kind: Kind, value: unknown, address: string): unknown {
  if (value === null || value === undefined) return null;
  switch (kind) {
    case "number":
      return Number(value);
    case "flag":
      return Number(value) === 1;
    case "json": {
      const text = typeof value === "string" ? value : JSON.stringify(value);
      return JSON.parse(text.replaceAll(HERE, `${address}/files/`));
    }
    case "text":
      return String(value).replaceAll(HERE, `${address}/files/`);
    default:
      return String(value);
  }
}
