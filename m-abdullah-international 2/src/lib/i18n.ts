import {
  createContext,
  createElement,
  useCallback,
  useContext,
  useMemo,
  type ReactNode,
} from "react";

import type { Locale } from "./language";
export { locales, localePath, type Locale } from "./language";
export const localeNames: Record<Locale, string> = {
  en: "English",
  bn: "বাংলা",
  ar: "العربية",
};

/** Bangla needs a different face; Latin text inside it still uses Manrope. */
export const localeFontClass: Record<Locale, string> = {
  en: "",
  bn: "font-bangla",
  ar: "font-arabic",
};

export type Dictionary = Record<string, string>;

type LocaleValue = {
  locale: Locale;
  dictionary: Dictionary;
};

const LocaleContext = createContext<LocaleValue>({
  locale: "en",
  dictionary: {},
});

// A change to English invalidates the old translation. Until the new phrase
// is reviewed, show the revised English instead of a stale translation.
export function localizedCopy(dictionary: Dictionary, changes: Dictionary) {
  const out = { ...dictionary };
  for (const [source, value] of Object.entries(changes)) {
    out[source] = Object.hasOwn(dictionary, value)
      ? dictionary[value] || value
      : value;
  }
  return out;
}
export function LocaleProvider({
  locale,
  dictionary,
  children,
}: {
  locale: Locale;
  dictionary: Dictionary;
  children: ReactNode;
}) {
  const parent = useContext(LocaleContext);
  const effective = useMemo(
    () =>
      locale === "en"
        ? dictionary
        : localizedCopy(dictionary, parent.dictionary),
    [locale, dictionary, parent],
  );
  const value = useMemo(
    () => ({
      locale,
      dictionary: {
        ...Object.fromEntries(
          Object.entries(effective).map(([k, v]) => [k.toLowerCase(), v]),
        ),
        ...effective,
      },
    }),
    [locale, effective],
  );
  return createElement(LocaleContext.Provider, { value }, children);
}

export function useLocale(): Locale {
  return useContext(LocaleContext).locale;
}

/**
 * Looks a string up in the dictionary, falling back to the English it was
 * given. A missing entry is a page that reads in English, never a blank or a
 * raw key — which is why the fallback is the source text itself.
 */
export function useT(): (text: string) => string {
  const { dictionary } = useContext(LocaleContext);
  return useCallback((text: string) => lookup(dictionary, text), [dictionary]);
}

/**
 * Deep-translates a plain data structure — the content modules are objects and
 * arrays of strings, so a page can localise its whole data set in one call
 * rather than wrapping every field.
 */
export function useLocalized<T>(value: T): T {
  const { dictionary } = useContext(LocaleContext);
  return useMemo(() => translateDeep(value, dictionary), [value, dictionary]);
}

export function translateDeep<T>(value: T, dictionary: Dictionary): T {
  if (typeof value === "string") {
    return lookup(dictionary, value) as T;
  }
  if (Array.isArray(value)) {
    return value.map((item) => translateDeep(item, dictionary)) as T;
  }
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value)) {
      // Keys that carry identity or a URL must survive translation untouched.
      out[key] = PASSTHROUGH_KEYS.has(key)
        ? item
        : translateDeep(item, dictionary);
    }
    return out as T;
  }
  return value;
}

/**
 * Fields that are addresses, identifiers or images, not prose.
 *
 * `name` is in here deliberately: a country's name is also how the flag is
 * looked up and how the forms derive their option values, so translating it
 * would break both. Country and trade names stay in English; their
 * descriptions, trades and roles translate.
 */
const PASSTHROUGH_KEYS = new Set([
  "id",
  "name",
  "slug",
  "countrySlug",
  "href",
  "to",
  "url",
  "img",
  "image",
  "imageUrl",
  "mediaUrl",
  "posterUrl",
  "videoUrl",
  "attachmentUrl",
  "code",
  "email",
  "address",
  "number",
  "phone",
  "licence",
]);

function lookup(dictionary: Dictionary, source: string): string {
  if (!source || typeof source !== "string") return source;
  if (Object.hasOwn(dictionary, source)) return dictionary[source] || source;
  const lower = source.toLowerCase();
  if (Object.hasOwn(dictionary, lower)) return dictionary[lower] || source;
  if (source.startsWith("Home / "))
    return source
      .split(" / ")
      .map((item) => lookup(dictionary, item))
      .join(" / ");
  return source;
}
import { localePath as localizedPath } from "./language";
export function useLocalPath() {
  const locale = useLocale();
  return useCallback((path: string) => localizedPath(path, locale), [locale]);
}
