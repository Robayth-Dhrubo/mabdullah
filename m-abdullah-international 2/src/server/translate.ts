import type { completeLocales } from "@/lib/language";
import { countryNames, initialCopy } from "./initial-copy";
import { isPublicDestination } from "@/lib/publication";
import { stageLabel, stageExplanation } from "@/lib/domain";
import { readDate } from "@/lib/dates";
import { sourceLanguage } from "@/lib/device-translation";
import { publicTeam } from "./team";
import { publishedCopy } from "./page-copy";
import bn from "./bn.json";
import ar from "./ar.json";
import de from "./translations/de.json";
import es from "./translations/es.json";
import fr from "./translations/fr.json";
import hi from "./translations/hi.json";
import it from "./translations/it.json";
import ja from "./translations/ja.json";
import pt from "./translations/pt.json";
import pageStrings from "./page-strings.json";
import { translatableStrings } from "@/lib/strings";
import { repository } from "./db";
const complete = {
  bn,
  ar,
  de,
  es,
  fr,
  hi,
  it,
  ja,
  pt,
} satisfies Record<
  Exclude<(typeof completeLocales)[number], "en">,
  Record<string, string>
>;
export function baseCopy(locale: string): Record<string, string> {
  return {
    ...initialCopy(locale),
    ...(Object.hasOwn(complete, locale)
      ? complete[locale as keyof typeof complete]
      : {}),
  };
}
export async function reviewSources(locale: string) {
  const [
    copy,
    jobs,
    notices,
    courses,
    media,
    countries,
    trades,
    stories,
    team,
    settings,
    pictures,
  ] = await Promise.all([
    dictionaryFor("en"),
    repository().listJobs({ includeClosed: true }),
    repository().listNotices(),
    repository().listCourses(),
    repository().listMedia(),
    repository().adminListDestinations(),
    repository().adminListTradeGroups(),
    repository().listStories(),
    repository().getTeam(),
    repository().getSettings(),
    listEntries("picture"),
  ]);
  const shown = new Set([
    ...media.map((m) => m.url),
    ...jobs.map((j) => j.posterUrl),
    ...notices.map((n) => n.attachmentUrl),
  ]);
  const publicText = [
    ...jobs.flatMap((j) => [
      j.title,
      j.country,
      j.category,
      j.summary,
      ...j.benefits,
      ...j.documents,
      ...j.qualifications,
      j.experience,
      j.age,
      j.employer,
      j.salary,
      j.hours,
      j.contract,
      j.interview,
    ]),
    ...notices.flatMap((n) => [
      n.title,
      n.body,
      n.kind,
      n.country,
      n.relatedJob?.label,
    ]),
    ...courses.flatMap((c) => [
      c.title,
      c.description,
      ...c.skills,
      c.eligibility,
      c.registration,
      c.duration,
      c.location,
      c.schedule,
      c.certificate,
      c.nextIntake && !readDate(c.nextIntake) ? c.nextIntake : undefined,
    ]),
    ...countries
      .filter(isPublicDestination)
      .flatMap((c) => [c.name, c.region, ...c.trades]),
    ...trades.flatMap((t) => [t.name, ...t.roles]),
    ...publicTeam(team).flatMap((p) => [
      p.role,
      p.department,
      p.bio,
      p.education,
      p.highlight,
    ]),
    ...stories.flatMap((s) => [s.occupation, s.country, s.story]),
    settings.openingHours,
    settings.intakeApproved ? settings.retention : undefined,
    ...media.flatMap((m) => [m.caption, m.alt]),
    ...pictures
      .filter((p) => shown.has(p.source))
      .flatMap((p) => p.translated.split("\n")),
  ];
  return [
    ...new Set([
      ...publicText,
      ...Object.entries(copy)
        .filter(([source]) => sourceLanguage(source) === "en")
        .map(([, value]) => value),
      ...Object.keys(baseCopy("bn")).filter((key) => !countryNames.has(key)),
      ...Object.keys(baseCopy(locale)).filter((key) => !countryNames.has(key)),
      ...Object.values(stageLabel),
      ...Object.values(stageExplanation),
      ...pageStrings,
      ...translatableStrings(),
    ]),
  ].filter((v): v is string =>
    Boolean(
      v &&
      v.length <= 8000 &&
      !isProtected(v) &&
      (locale === "en" || !Object.hasOwn(copy, v)) &&
      (locale !== "en" || sourceLanguage(v) === "bn") &&
      (locale !== "bn" || sourceLanguage(v) !== "bn"),
    ),
  );
}
import { hasDatabase } from "./env";
import { serviceClient } from "./supabase";

/**
 * Strings a machine must not touch.
 *
 * The brief is explicit that salaries, dates, contact details and licence
 * numbers stay accurate across languages. A translator that renders "RL No.
 * 2205" into Bangla digits, or helpfully reformats a phone number, has
 * corrupted the one thing a candidate needs to verify us by.
 */
const PROTECTED = [
  /^\s*$/,
  /^.{0,1}$/, // single characters
  /^[\d\s+\-()./]+$/, // numbers, phone numbers, dates
  /^[\w.+-]+@[\w-]+\.[\w.]+$/, // email addresses
  /^https?:\/\//i, // links
  /^RL\s*No/i, // the recruitment licence
  /^[A-Z]{2,}(-\d+)*$/, // reference codes, IATA, ATAB, BMET
];

export function isProtected(text: string): boolean {
  return PROTECTED.some((pattern) => pattern.test(text.trim()));
}

export type Entry = {
  source: string;
  translated: string;
  reviewed: boolean;
};

/** Everything already known for a locale, as a lookup the page can embed. */
export async function dictionaryFor(
  locale: string,
): Promise<Record<string, string>> {
  const out: Record<string, string> = { ...baseCopy(locale) };
  for (const row of await listEntries(locale)) {
    if (row.translated) out[row.source] = row.translated;
  }
  if (locale !== "en") return out;
  return {
    ...publishedCopy(out),
    ...Object.fromEntries(
      Object.entries(out).filter(([key]) => sourceLanguage(key) === "bn"),
    ),
  };
}

export async function listEntries(locale: string): Promise<Entry[]> {
  if (!hasDatabase)
    return Object.entries(memoryDictionary(locale)).map(
      ([source, translated]) => ({ source, translated, reviewed: true }),
    );
  const rows: Entry[] = [];
  // PostgREST has a row limit. Read every page deterministically as the
  // catalogue grows beyond the first thousand published phrases.
  for (let start = 0; ;) {
    const { data, error } = await serviceClient()
      .from("translations")
      .select("source, translated, corrected")
      .eq("locale", locale)
      .order("source")
      .range(start, start + 499);
    if (error || !data?.length) break;
    rows.push(
      ...data.map((row) => ({
        source: row.source as string,
        translated: (row.corrected ?? row.translated) as string,
        reviewed: row.corrected !== null,
      })),
    );
    start += data.length;
    if (data.length < 500) break;
  }
  return rows;
}

/** A reviewer's correction takes precedence over automatic translation. */
export async function correct(
  locale: string,
  source: string,
  corrected: string,
): Promise<void> {
  await saveReviewed(locale, [{ source, corrected }]);
}

export async function saveReviewed(
  locale: string,
  entries: { source: string; corrected: string }[],
) {
  if (!hasDatabase) {
    for (const entry of entries)
      memory(locale).set(entry.source, entry.corrected);
    return;
  }
  const { error } = await serviceClient()
    .from("translations")
    .upsert(
      entries.map((entry) => ({
        ...entry,
        locale,
        translated: entry.corrected,
        updated_at: new Date().toISOString(),
      })),
      { onConflict: "locale,source" },
    );
  if (error) throw error;
}

/** Saves machine translations without touching a row that already exists. */
export async function saveAutomatic(
  locale: string,
  copy: Record<string, string>,
) {
  const entries = Object.entries(copy);
  if (!entries.length) return;
  if (!hasDatabase) {
    for (const [source, translated] of entries)
      memory(locale).set(source, translated);
    return;
  }
  const { error } = await serviceClient()
    .from("translations")
    .upsert(
      entries.map(([source, translated]) => ({ locale, source, translated })),
      { onConflict: "locale,source", ignoreDuplicates: true },
    );
  if (error) throw error;
}

/** Used only when no database is configured, so the dashboard still works. */
const stores = new Map<string, Map<string, string>>();

function memory(locale: string): Map<string, string> {
  let store = stores.get(locale);
  if (!store) {
    store = new Map();
    stores.set(locale, store);
  }
  return store;
}

function memoryDictionary(locale: string): Record<string, string> {
  return Object.fromEntries(memory(locale));
}
