import type { Locale } from "./language";

/** `on` is false when the site's translator cannot be used at the moment. */
export type RemoteTranslation = { on: boolean; copy: Record<string, string> };

export async function translateRemotely(
  locale: Locale,
  texts: string[],
): Promise<RemoteTranslation> {
  try {
    // Loaded on demand: a page whose words are all known never needs it.
    const { translatePublicText } = await import("@/api/i18n");
    return await translatePublicText({ data: { locale, texts } });
  } catch {
    return { on: false, copy: {} };
  }
}
