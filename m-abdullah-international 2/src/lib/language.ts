export const locales = ["en", "bn", "ar"] as const;
export type Locale = (typeof locales)[number];
export function preferredLanguage(headers: Headers): Locale {
  const choice = headers
    .get("cookie")
    ?.match(/(?:^|;\s*)mai_lang=(en|bn|ar)(?:;|$)/)?.[1];
  if (choice) return choice as Locale;
  const country = (
    headers.get("x-vercel-ip-country") ??
    headers.get("cf-ipcountry") ??
    ""
  ).toUpperCase();
  if (country === "BD") return "bn";
  if (
    "SA AE QA BH OM KW JO EG LY DZ MA TN IQ SY PS YE SD LB MR"
      .split(" ")
      .includes(country)
  )
    return "ar";
  const requested = (headers.get("accept-language") ?? "")
    .split(",")
    .map((item) => {
      const [tag, quality] = item.trim().toLowerCase().split(";");
      return {
        lang: tag?.split("-")[0],
        q: quality ? Number(quality.trim().replace(/^q=/, "")) : 1,
      };
    })
    .filter((item) => item.q > 0 && item.q <= 1)
    .sort((a, b) => b.q - a.q);
  for (const { lang } of requested)
    if (lang === "ar" || lang === "bn" || lang === "en") return lang;
  return "en";
}
export function localePath(path: string, locale: Locale): string {
  const match = path.match(/^([^?#]*)(.*)$/);
  const bare = (match?.[1] ?? path).replace(/^\/(bn|ar)(?=\/|$)/, "") || "/";
  const suffix = match?.[2] ?? "";
  return (
    (locale === "en" ? bare : "/" + locale + (bare === "/" ? "" : bare)) +
    suffix
  );
}
