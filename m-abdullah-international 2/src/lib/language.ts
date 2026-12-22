import { publicPaths } from "./sitemap";

// Only reviewed editions belong in search results. Other locales use the
// approved source, saved corrections and the device's available language packs.
export const locales = ["en", "bn", "ar"] as const;
export const localeNames = {
  en: "English",
  bn: "বাংলা",
  ar: "العربية",
  af: "Afrikaans",
  sq: "Shqip",
  am: "አማርኛ",
  hy: "Հայերեն",
  az: "Azərbaycanca",
  eu: "Euskara",
  be: "Беларуская",
  bs: "Bosanski",
  bg: "Български",
  my: "မြန်မာ",
  ca: "Català",
  zh: "简体中文",
  "zh-Hant": "繁體中文",
  hr: "Hrvatski",
  cs: "Čeština",
  da: "Dansk",
  nl: "Nederlands",
  et: "Eesti",
  fil: "Filipino",
  fi: "Suomi",
  fr: "Français",
  gl: "Galego",
  ka: "ქართული",
  de: "Deutsch",
  el: "Ελληνικά",
  gu: "ગુજરાતી",
  ha: "Hausa",
  he: "עברית",
  hi: "हिन्दी",
  hu: "Magyar",
  is: "Íslenska",
  ig: "Igbo",
  id: "Bahasa Indonesia",
  ga: "Gaeilge",
  it: "Italiano",
  ja: "日本語",
  kn: "ಕನ್ನಡ",
  kk: "Қазақша",
  km: "ខ្មែរ",
  ko: "한국어",
  ku: "Kurdî",
  ky: "Кыргызча",
  lo: "ລາວ",
  lv: "Latviešu",
  lt: "Lietuvių",
  mk: "Македонски",
  ms: "Bahasa Melayu",
  ml: "മലയാളം",
  mt: "Malti",
  mr: "मराठी",
  mn: "Монгол",
  ne: "नेपाली",
  no: "Norsk",
  or: "ଓଡ଼ିଆ",
  ps: "پښتو",
  fa: "فارسی",
  pl: "Polski",
  pt: "Português",
  pa: "ਪੰਜਾਬੀ",
  ro: "Română",
  ru: "Русский",
  sr: "Српски",
  si: "සිංහල",
  sk: "Slovenčina",
  sl: "Slovenščina",
  so: "Soomaali",
  es: "Español",
  sw: "Kiswahili",
  sv: "Svenska",
  ta: "தமிழ்",
  te: "తెలుగు",
  th: "ไทย",
  tr: "Türkçe",
  uk: "Українська",
  ur: "اردو",
  uz: "O‘zbek",
  vi: "Tiếng Việt",
  cy: "Cymraeg",
  yo: "Yorùbá",
  zu: "isiZulu",
} as const;
export type Locale = keyof typeof localeNames;
export const allLocales = Object.keys(localeNames) as Locale[];
export function isLocale(code: unknown): code is Locale {
  return typeof code === "string" && Object.hasOwn(localeNames, code);
}
export function direction(code: Locale) {
  return (["ar", "he", "fa", "ur", "ps"] as Locale[]).includes(code)
    ? "rtl"
    : "ltr";
}
export function urlLanguage(path: string): Locale | undefined {
  const code = path.split(/[/?#]/)[1];
  return isLocale(code) ? code : undefined;
}
export function localePath(path: string, locale: Locale): string {
  const [, pathOnly = "", suffix = ""] = path.match(/^([^?#]*)(.*)$/) ?? [];
  const old = urlLanguage(pathOnly);
  const bare = (old ? pathOnly.slice(old.length + 1) : pathOnly) || "/";
  return (
    (locale === "en" ? bare : "/" + locale + (bare === "/" ? "" : bare)) +
    suffix
  );
}
export function isPublicEntry(path: string) {
  const clean = path.replace(/\/$/, "") || "/";
  return (
    publicPaths.some((p) => p === clean) ||
    /^\/(countries|jobs|notices|training|success-stories)\/[^/.]+$/.test(clean)
  );
}
function supported(tag: string): Locale | undefined {
  const base = tag.split("-")[0]!;
  if (base === "zh" && /-(hant|tw|hk|mo)\b/.test(tag)) return "zh-Hant";
  if (base === "tl") return "fil";
  if (base === "nb" || base === "nn") return "no";
  if (base === "iw") return "he";
  if (base === "in") return "id";
  return isLocale(base) ? base : undefined;
}

// Country defaults, version 1. Territories without a local rule always use
// weighted browser preferences, then English. No geolocation request or IP log.
const regions: Record<string, Locale[]> = {};
function region(countries: string, ...local: Locale[]) {
  for (const country of countries.split(" ")) regions[country] = local;
}
region("BD", "bn");
region("SA AE QA BH OM KW JO EG LY DZ TN IQ SY PS YE SD LB MR EH", "ar");
region("MA DJ TD KM", "ar", "fr");
region("JP", "ja");
region("BR PT AO CV GW MZ ST TL", "pt");
region(
  "FR MC GA SN CI CG CD BF BJ GN ML NE TG RE GF GP MQ NC PF PM WF YT BL MF TF",
  "fr",
);
region("CA", "en", "fr");
region("ZA", "en", "zu", "af");
region("NG", "en", "ha", "yo", "ig");
region("BE", "nl", "fr", "de");
region("CH", "de", "fr", "it");
region("LU", "fr", "de");
region("DE AT LI", "de");
region("IT SM VA", "it");
region("NL SR", "nl");
region("ES", "es", "ca", "eu", "gl");
region("MX AR BO CL CO CR CU DO EC GT HN NI PA PE PR PY SV UY VE", "es");
region("GQ", "es", "fr", "pt");
region("AD", "ca", "es", "fr");
region("CN", "zh");
region("HK TW MO", "zh-Hant", "zh", "en");
region(
  "IN",
  "hi",
  "en",
  "bn",
  "ta",
  "te",
  "mr",
  "gu",
  "ml",
  "pa",
  "kn",
  "or",
  "ur",
);
region("PK", "ur", "en", "pa", "ps");
region("LK", "si", "ta", "en");
region("NP", "ne");
region("MY", "ms", "en", "zh", "ta");
region("BN", "ms");
region("SG", "en", "zh", "ms", "ta");
region("ID", "id");
region("PH", "fil", "en");
region("KR KP", "ko");
region("TH", "th");
region("VN", "vi");
region("MM", "my");
region("KH", "km");
region("LA", "lo");
region("TR", "tr");
region("GR", "el");
region("CY", "el", "tr");
region("IL", "he", "ar");
region("IR", "fa");
region("AF", "ps", "fa");
region("RU", "ru");
region("BY", "be", "ru");
region("UA", "uk", "ru");
region("KG", "ky", "ru");
region("KZ", "kk", "ru");
region("UZ", "uz", "ru");
region("RO MD", "ro");
region("RS ME", "sr");
region("BA", "bs", "hr", "sr");
region("HR", "hr");
region("LT", "lt");
region("LV", "lv");
region("EE", "et");
region("CZ", "cs");
region("PL", "pl");
region("BG", "bg");
region("MK", "mk");
region("AL XK", "sq");
region("HU", "hu");
region("SI", "sl");
region("SK", "sk");
region("MT", "mt", "en");
region("IS", "is");
region("SE AX", "sv");
region("FI", "fi", "sv");
region("DK", "da");
region("NO SJ", "no");
region("GE", "ka");
region("AM", "hy");
region("AZ", "az");
region("MN", "mn");
region("SO", "so");
region("ET", "am");
region("KE TZ", "sw", "en");
region("UG", "en", "sw");
region("CM", "fr", "en");
region("IE", "en", "ga");
region("GB", "en", "cy");
region("US", "en", "es");
region("AU NZ", "en");

export function preferredLanguage(headers: Headers): Locale {
  const choice = headers
    .get("cookie")
    ?.match(/(?:^|;\s*)mai_lang=([^;]+)/)?.[1];
  if (isLocale(choice)) return choice;
  const country = (headers.get("x-vercel-ip-country") ?? "")
    .trim()
    .toUpperCase();
  const requested = (headers.get("accept-language") ?? "")
    .split(",")
    .map((item) => {
      const [tag, quality] = item.trim().toLowerCase().split(";");
      return {
        lang: supported(tag!.trim()),
        q: quality ? Number(quality.trim().replace(/^q=/, "")) : 1,
      };
    })
    .filter((item) => item.lang && item.q > 0 && item.q <= 1)
    .sort((a, b) => b.q - a.q)
    .map((item) => item.lang!);
  const local = Object.hasOwn(regions, country) ? regions[country] : undefined;
  return (
    requested.find((lang) => local?.includes(lang)) ??
    local?.[0] ??
    requested[0] ??
    "en"
  );
}

export function saveLanguage(code: Locale) {
  document.cookie =
    "mai_lang=" +
    code +
    "; Path=/; Max-Age=31536000; SameSite=Lax" +
    (location.protocol === "https:" ? "; Secure" : "");
}
