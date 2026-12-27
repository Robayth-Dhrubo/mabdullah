import { sourceLanguage } from "./device-translation";
import {
  useDeviceTranslation,
  useMissing,
  type DeviceTranslation,
} from "./use-device-translation";
import {
  createContext,
  createElement,
  useCallback,
  useContext,
  useMemo,
  useEffect,
  type ReactNode,
} from "react";

import type { Locale } from "./language";
export { locales, localePath, type Locale } from "./language";
export { localeNames } from "./language";

export type Dictionary = Record<string, string>;

type LocaleValue = {
  device: DeviceTranslation;
  changes: Dictionary;
  locale: Locale;
  dictionary: Dictionary;
};

const LocaleContext = createContext<LocaleValue>({
  locale: "en",
  device: { status: "idle" },
  changes: {},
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
  automatic = locale !== "en",
}: {
  locale: Locale;
  dictionary: Dictionary;
  children: ReactNode;
  automatic?: boolean;
}) {
  const parent = useContext(LocaleContext);
  const { copy, device } = useDeviceTranslation(locale, automatic);
  const changes = useMemo(
    () =>
      locale === "en"
        ? Object.fromEntries(
            Object.entries(dictionary).filter(
              ([source]) => sourceLanguage(source) === "en",
            ),
          )
        : {},
    [locale, dictionary],
  );
  const effective = useMemo(
    () =>
      locale === "en"
        ? localizedCopy({ ...copy, ...dictionary }, changes)
        : localizedCopy({ ...copy, ...dictionary }, parent.changes),
    [locale, dictionary, parent.changes, copy, changes],
  );
  const { request } = device;
  useEffect(() => {
    if (!request) return;
    for (const source of Object.values(
      locale === "en" ? changes : parent.changes,
    )) {
      if (!Object.hasOwn(dictionary, source)) request(source);
    }
  }, [request, parent.changes, dictionary, locale, changes]);
  const value = useMemo(
    () => ({
      locale,
      device,
      changes,
      dictionary: {
        // A component can compose two already-localized strings. Do not
        // feed their translations back into the English source queue.
        ...Object.fromEntries(Object.values(effective).map((v) => [v, v])),
        ...Object.fromEntries(
          Object.entries(effective).map(([k, v]) => [k.toLowerCase(), v]),
        ),
        ...effective,
      },
    }),
    [locale, effective, device, changes],
  );
  return createElement(LocaleContext.Provider, { value }, children);
}

export function useDeviceStatus() {
  return useContext(LocaleContext).device;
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
  const { dictionary, device } = useContext(LocaleContext);
  const missing = useMissing(device.request);
  return useCallback(
    (text: string) => lookup(dictionary, text, missing),
    [dictionary, missing],
  );
}

/**
 * Deep-translates a plain data structure — the content modules are objects and
 * arrays of strings, so a page can localise its whole data set in one call
 * rather than wrapping every field.
 */
export function useLocalized<T>(value: T): T {
  const { dictionary, device } = useContext(LocaleContext);
  const missing = useMissing(device.request);
  return useMemo(
    () => translateDeep(value, dictionary, missing),
    [value, dictionary, missing],
  );
}

export function translateDeep<T>(
  value: T,
  dictionary: Dictionary,
  missing?: (text: string) => void,
): T {
  if (typeof value === "string") {
    return lookup(dictionary, value, missing) as T;
  }
  if (Array.isArray(value)) {
    return value.map((item) => translateDeep(item, dictionary, missing)) as T;
  }
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value)) {
      // Keys that carry identity or a URL must survive translation untouched.
      out[key] = PASSTHROUGH_KEYS.has(key)
        ? item
        : translateDeep(item, dictionary, missing);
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
  "kind",
  "note",
  "value",
  "reference",
  "salary",
  "deadline",
  "publishedOn",
  "createdAt",
  "updatedAt",
  "employer",
  "passport",
  "status",
  "name",
  "slug",
  "countrySlug",
  "href",
  "to",
  "url",
  "img",
  "image",
  "photo",
  "imageUrl",
  "mediaUrl",
  "posterUrl",
  "videoUrl",
  "attachmentUrl",
  "code",
  "map",
  "email",
  "address",
  "number",
  "phone",
  "licence",
]);

function lookup(
  dictionary: Dictionary,
  source: string,
  missing?: (text: string) => void,
): string {
  if (!source || typeof source !== "string") return source;
  if (Object.hasOwn(dictionary, source)) {
    const value = dictionary[source] || source;
    return value;
  }
  const lower = source.toLowerCase();
  if (Object.hasOwn(dictionary, lower)) return dictionary[lower] || source;
  if (source.startsWith("Home / "))
    return source
      .split(" / ")
      .map((item) => lookup(dictionary, item, missing))
      .join(" / ");
  missing?.(source);
  return source;
}
import { localePath as localizedPath } from "./language";
export function useLocalPath() {
  const locale = useLocale();
  return useCallback((path: string) => localizedPath(path, locale), [locale]);
}
