import { keepsFacts } from "@/lib/device-translation";
import { isLocale, type Locale } from "@/lib/language";
import { z } from "zod";
import { reviewSources, baseCopy } from "@/server/translate";
const language = z.custom<Locale>(isLocale);
/**
 * Translation server functions.
 *
 * The dictionary is public (it is the words on the page). Filling it and
 * correcting it need access to Translations.
 */

import { createServerFn } from "@tanstack/react-start";

import type { Dictionary } from "@/lib/i18n";

import { requireStaff } from "@/server/auth";
import { forget, remembered } from "@/server/fresh";
import {
  translateMissing,
  translatorState,
  type TranslatorState,
} from "@/server/auto-translate";
import { rateLimit } from "@/server/rate-limit";
import {
  saveReviewed,
  dictionaryFor,
  type Entry,
  listEntries,
} from "@/server/translate";

export const getDictionary = createServerFn({ method: "GET" })
  .validator((input: { locale: string }) =>
    z.object({ locale: language }).parse(input),
  )
  .handler(async ({ data }): Promise<Dictionary> =>
    remembered("words:" + data.locale, () => dictionaryFor(data.locale)),
  );

/**
 * Public. Translates website text a page is missing, and nothing else: the
 * server ignores anything that is not already published on the site.
 */
export const translatePublicText = createServerFn({ method: "POST" })
  .validator((input: { locale: string; texts: string[] }) =>
    z
      .object({
        locale: language,
        texts: z.array(z.string().min(1).max(8000)).min(1).max(40),
      })
      .parse(input),
  )
  .handler(async ({ data }): Promise<{ on: boolean; copy: Dictionary }> => {
    try {
      await rateLimit("translate", 200, 60);
      return {
        on: true,
        copy: await translateMissing(data.locale, data.texts),
      };
    } catch {
      return { on: false, copy: {} };
    }
  });

export const getTranslatorState = createServerFn({ method: "GET" }).handler(
  async (): Promise<TranslatorState> => {
    await requireStaff("translations");
    return translatorState();
  },
);

export type TranslationStatus = {
  entries: Entry[];
  total: number;
  translated: number;
  reviewed: number;
};

export const getTranslationStatus = createServerFn({ method: "GET" })
  .validator((input: { locale: string }) =>
    z.object({ locale: language }).parse(input),
  )
  .handler(async ({ data }): Promise<TranslationStatus> => {
    await requireStaff("translations");
    const [sources, saved] = await Promise.all([
      reviewSources(data.locale),
      listEntries(data.locale),
    ]);
    const known = new Map(saved.map((entry) => [entry.source, entry]));
    const defaults = baseCopy(data.locale);
    const entries = sources.map(
      (source) =>
        known.get(source) ?? {
          source,
          translated: defaults[source] ?? "",
          reviewed: false,
        },
    );
    return {
      entries,
      total: entries.length,
      translated: entries.filter((entry) => entry.translated).length,
      reviewed: entries.filter((entry) => entry.reviewed).length,
    };
  });

// Only a reviewer may publish device-generated drafts. Recheck the currently
// published source under staff authentication before saving any edits.
export const publishTranslations = createServerFn({ method: "POST" })
  .validator(
    (input: {
      locale: string;
      entries: { source: string; corrected: string }[];
    }) =>
      z
        .object({
          locale: language,
          entries: z
            .array(
              z.object({
                source: z.string().min(1).max(8000),
                corrected: z.string().trim().min(1).max(12000),
              }),
            )
            .min(1)
            .max(20),
        })
        .parse(input),
  )
  .handler(async ({ data }): Promise<{ ok: boolean; message: string }> => {
    try {
      await requireStaff("translations", "edit");
      const published = new Set(await reviewSources(data.locale));
      for (const entry of data.entries) {
        if (!published.has(entry.source))
          return {
            ok: false,
            message: "The source has changed. Refresh before publishing.",
          };
        if (!keepsFacts(entry.source, entry.corrected))
          return {
            ok: false,
            message:
              "Keep all amounts, identifiers, contact details and placeholders exactly as in the source.",
          };
      }
      await saveReviewed(data.locale, data.entries);
      forget();
      return { ok: true, message: "Reviewed translations published." };
    } catch {
      return {
        ok: false,
        message: "Could not publish. Check your reviewer access and try again.",
      };
    }
  });
