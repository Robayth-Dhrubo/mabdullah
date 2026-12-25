const months =
  "January February March April May June July August September October November December".split(
    " ",
  );

/** Reads "24 December 2026", the one way dates are published on this site. */
export function readDate(value: string): Date | null {
  const [, day, month, year] =
    /^(\d{1,2}) ([A-Z][a-z]+) (\d{4})$/.exec(value.trim()) ?? [];
  const index = months.indexOf(month ?? "");
  if (index < 0) return null;
  const date = new Date(Date.UTC(Number(year), index, Number(day)));
  return date.getUTCDate() === Number(day) ? date : null;
}

/**
 * The same day with the month named in the reader's language. The calendar and
 * the digits never change, so it always matches the circular on paper.
 */
export function formatDate(
  date: Date,
  locale: string,
  options: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "long",
    year: "numeric",
  },
): string {
  const settings = {
    ...options,
    timeZone: "UTC",
    calendar: "gregory",
    numberingSystem: "latn",
  };
  const language = locale === "en" ? "en-GB" : locale;
  // A language this browser cannot write dates in would silently fall back to
  // the browser's own language, which may be neither one the reader knows.
  const known = Intl.DateTimeFormat.supportedLocalesOf(language).length > 0;
  return new Intl.DateTimeFormat(known ? language : "en-GB", settings).format(
    date,
  );
}
