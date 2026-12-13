import { z } from "zod";
import { reviewSources, baseCopy } from "@/server/translate";
const language = z.enum(["bn", "ar"]);
/**
 * Translation server functions.
 *
 * The dictionary is public (it is the words on the page). Filling it and
 * correcting it belong to the translation reviewer.
 */

import { createServerFn } from "@tanstack/react-start";

import type { Dictionary } from "@/lib/i18n";
import { translatableStrings } from "@/lib/strings";
import { requireStaff } from "@/server/auth";
import {
  correct,
  dictionaryFor,
  type Entry,
  listEntries,
  translateMissing,
  translationAvailable,
} from "@/server/translate";

export const getDictionary = createServerFn({ method: "GET" })
  .validator((input: { locale: string }) =>
    z.object({ locale: language }).parse(input),
  )
  .handler(async ({ data }): Promise<Dictionary> => dictionaryFor(data.locale));

export type TranslationStatus = {
  entries: Entry[];
  total: number;
  translated: number;
  reviewed: number;
  serviceConfigured: boolean;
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
      serviceConfigured: translationAvailable,
    };
  });

export const runTranslation = createServerFn({ method: "POST" })
  .validator((input: { locale: string }) =>
    z.object({ locale: language }).parse(input),
  )
  .handler(async ({ data }): Promise<{ ok: boolean; message: string }> => {
    try {
      await requireStaff("translations");
    } catch {
      return { ok: false, message: "Your role cannot manage translations." };
    }
    const result = await translateMissing(data.locale, translatableStrings());
    if (result.error) return { ok: false, message: result.error };
    return {
      ok: true,
      message:
        result.added === 0
          ? "Everything is already translated."
          : `Translated ${result.added} new ${result.added === 1 ? "phrase" : "phrases"}.`,
    };
  });

export const saveCorrection = createServerFn({ method: "POST" })
  .validator((input: { locale: string; source: string; corrected: string }) =>
    z
      .object({
        locale: language,
        source: z.string().min(1).max(4000),
        corrected: z.string().trim().min(1).max(8000),
      })
      .parse(input),
  )
  .handler(async ({ data }): Promise<{ ok: boolean; message?: string }> => {
    try {
      await requireStaff("translations");
    } catch {
      return { ok: false, message: "Your role cannot manage translations." };
    }
    if (!(await reviewSources(data.locale)).includes(data.source))
      return { ok: false, message: "Source no longer published." };
    try {
      await correct(data.locale, data.source, data.corrected);
    } catch {
      return { ok: false, message: "Could not save the correction." };
    }
    return { ok: true };
  });
