import {
  createContext,
  createElement,
  useCallback,
  useContext,
  useMemo,
  type ReactNode,
} from "react";

export const locales = ["en", "bn"] as const;
export type Locale = (typeof locales)[number];

export const localeNames: Record<Locale, string> = {
  en: "English",
  bn: "বাংলা",
};

/** Bangla needs a different face; Latin text inside it still uses Manrope. */
export const localeFontClass: Record<Locale, string> = {
  en: "",
  bn: "font-bangla",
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

export function LocaleProvider({
  locale,
  dictionary,
  children,
}: {
  locale: Locale;
  dictionary: Dictionary;
  children: ReactNode;
}) {
  const value = useMemo(() => ({ locale, dictionary }), [locale, dictionary]);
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
  return useCallback((text: string) => dictionary[text] ?? text, [dictionary]);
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
    return (dictionary[value] ?? value) as T;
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
  "attachmentUrl",
  "code",
  "email",
  "address",
  "number",
  "phone",
  "licence",
]);

/** Swaps the locale on a path: /jobs <-> /bn/jobs. */
export function localePath(path: string, locale: Locale): string {
  const bare = path.replace(/^\/bn(?=\/|$)/, "") || "/";
  if (locale === "en") return bare;
  return bare === "/" ? "/bn" : `/bn${bare}`;
}
