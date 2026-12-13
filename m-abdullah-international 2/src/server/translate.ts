import { publishedCopy } from "./page-copy";
import bn from "./bn.json";
import ar from "./ar.json";
import pageStrings from "./page-strings.json";
import { translatableStrings } from "@/lib/strings";
import { repository } from "./db";
export function baseCopy(locale: string): Record<string, string> {
  return locale === "bn" ? bn : locale === "ar" ? ar : {};
}
export async function reviewSources(locale: string) {
  const [copy, jobs, notices, courses, media] = await Promise.all([
    dictionaryFor("en"),
    repository().listJobs({ includeClosed: true }),
    repository().listNotices(),
    repository().listCourses(),
    repository().listMedia(),
  ]);
  const publicText = [
    ...jobs.flatMap((j) => [
      j.title,
      j.summary,
      ...j.benefits,
      ...j.documents,
      ...j.qualifications,
      j.experience,
      j.hours,
      j.contract,
      j.interview,
    ]),
    ...notices.flatMap((n) => [n.title, n.body]),
    ...courses.flatMap((c) => [
      c.title,
      c.description,
      ...c.skills,
      c.eligibility,
      c.registration,
    ]),
    ...media.flatMap((m) => [m.caption, m.alt]),
  ];
  return [
    ...new Set([
      ...Object.keys(baseCopy(locale)),
      ...pageStrings,
      ...translatableStrings(),
      ...publicText,
      ...Object.values(copy),
    ]),
  ].filter((v): v is string =>
    Boolean(v && !isProtected(v) && !Object.hasOwn(copy, v)),
  );
}
/**
 * Automatic English to Bangla translation, cached and correctable.
 *
 * Nothing here translates on the fly during a render. Strings are translated
 * once, stored, and read back from the dictionary — so a page never waits on a
 * translation API, and a reviewer's correction beats the machine permanently.
 */

import { hasDatabase } from "./env";
import { serviceClient } from "./supabase";

const TRANSLATE_API_KEY = (() => {
  const value =
    typeof process !== "undefined"
      ? process.env?.["TRANSLATE_API_KEY"]
      : undefined;
  return value && value.length > 0 ? value : undefined;
})();

export const translationAvailable = Boolean(TRANSLATE_API_KEY);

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
  const select = (dict: Record<string, string>) =>
    locale === "en" ? publishedCopy(dict) : dict;
  const builtIn = baseCopy(locale);
  if (!hasDatabase) return select({ ...builtIn, ...memoryDictionary(locale) });

  const { data, error } = await serviceClient()
    .from("translations")
    .select("source, translated, corrected")
    .eq("locale", locale);
  if (error) return builtIn;

  const out: Record<string, string> = { ...builtIn };
  for (const row of data ?? []) {
    const value =
      (row.corrected as string | null) ?? (row.translated as string);
    if (value) out[row.source as string] = value;
  }
  return select(out);
}

export async function listEntries(locale: string): Promise<Entry[]> {
  if (!hasDatabase) {
    return Object.entries(memoryDictionary(locale)).map(
      ([source, translated]) => ({
        source,
        translated,
        reviewed: false,
      }),
    );
  }
  const { data } = await serviceClient()
    .from("translations")
    .select("source, translated, corrected")
    .eq("locale", locale)
    .order("source");
  return (data ?? []).map((row) => ({
    source: row.source as string,
    translated: (row.corrected as string | null) ?? (row.translated as string),
    reviewed: row.corrected !== null,
  }));
}

/** A reviewer's correction takes precedence over automatic translation. */
export async function correct(
  locale: string,
  source: string,
  corrected: string,
): Promise<void> {
  if (!hasDatabase) {
    memory(locale).set(source, corrected);
    return;
  }
  const { error } = await serviceClient()
    .from("translations")
    .upsert(
      { locale, source, translated: corrected, corrected },
      { onConflict: "locale,source" },
    );
  if (error) throw error;
}

/**
 * Translates whatever is missing and stores it. Returns how many were added,
 * so the dashboard can report progress rather than spinning silently.
 */
export async function translateMissing(
  locale: string,
  sources: string[],
): Promise<{ added: number; skipped: number; error?: string }> {
  const known = await dictionaryFor(locale);
  const todo = [
    ...new Set(
      sources.filter((text) => text && !known[text] && !isProtected(text)),
    ),
  ];
  const skipped = sources.length - todo.length;

  if (todo.length === 0) return { added: 0, skipped };
  if (!TRANSLATE_API_KEY) {
    return {
      added: 0,
      skipped,
      error:
        "No translation service is configured. Set TRANSLATE_API_KEY to a Google Cloud Translation key.",
    };
  }

  let added = 0;
  // The API caps a request; batches also mean one failure costs little.
  for (let i = 0; i < todo.length; i += 100) {
    const batch = todo.slice(i, i + 100);
    const translated = await callProvider(batch, locale);
    if (!translated || translated.length !== batch.length)
      return {
        added,
        skipped,
        error: "The translation service did not complete the batch.",
      };

    const rows = batch.map((source, index) => ({
      locale,
      source,
      translated: translated[index] ?? source,
      corrected: null,
    }));

    if (hasDatabase) {
      const { error } = await serviceClient()
        .from("translations")
        .upsert(rows, { onConflict: "locale,source", ignoreDuplicates: true });
      if (error) return { added, skipped, error: error.message };
    } else {
      for (const row of rows) memory(locale).set(row.source, row.translated);
    }
    added += rows.length;
  }

  return { added, skipped };
}

async function callProvider(
  texts: string[],
  target: string,
): Promise<string[] | null> {
  try {
    const response = await fetch(
      `https://translation.googleapis.com/language/translate/v2?key=${TRANSLATE_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          q: texts,
          source: "en",
          target,
          // Our strings are plain text; "html" would mangle apostrophes.
          format: "text",
        }),
      },
    );
    if (!response.ok) return null;
    const payload = (await response.json()) as {
      data?: { translations?: { translatedText: string }[] };
    };
    return payload.data?.translations?.map((t) => t.translatedText) ?? null;
  } catch {
    return null;
  }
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
