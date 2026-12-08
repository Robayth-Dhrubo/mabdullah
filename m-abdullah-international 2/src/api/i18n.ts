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
  .validator((input: { locale: string }) => input)
  .handler(async ({ data }): Promise<Dictionary> => dictionaryFor(data.locale));

export type TranslationStatus = {
  entries: Entry[];
  total: number;
  translated: number;
  reviewed: number;
  serviceConfigured: boolean;
};

export const getTranslationStatus = createServerFn({ method: "GET" })
  .validator((input: { locale: string }) => input)
  .handler(async ({ data }): Promise<TranslationStatus> => {
    await requireStaff("translations");
    const entries = await listEntries(data.locale);
    return {
      entries,
      total: translatableStrings().length,
      translated: entries.length,
      reviewed: entries.filter((entry) => entry.reviewed).length,
      serviceConfigured: translationAvailable,
    };
  });

export const runTranslation = createServerFn({ method: "POST" })
  .validator((input: { locale: string }) => input)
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
  .validator(
    (input: { locale: string; source: string; corrected: string }) => input,
  )
  .handler(async ({ data }): Promise<{ ok: boolean; message?: string }> => {
    try {
      await requireStaff("translations");
    } catch {
      return { ok: false, message: "Your role cannot manage translations." };
    }
    await correct(data.locale, data.source, data.corrected);
    return { ok: true };
  });
