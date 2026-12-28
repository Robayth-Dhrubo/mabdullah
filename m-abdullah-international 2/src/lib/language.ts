import { publicPaths } from "./sitemap";

// Only reviewed editions belong in search results. Other locales use the
// approved source, saved corrections and the device's available language packs.
export const locales = ["en", "bn", "ar"] as const;
/** The languages every page is written in. The others have the menus only. */
export const completeLocales = [
  ...locales,
  "hi",
  "ja",
  "it",
  "pt",
  "es",
  "de",
  "fr",
] as const;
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
  ak: "Akan",
  bm: "Bamanankan",
  bi: "Bislama",
  ny: "Chichewa",
  dv: "ދިވެހި",
  dz: "རྫོང་ཁ",
  fo: "Føroyskt",
  fj: "Na vosa vakaviti",
  kl: "Kalaallisut",
  gn: "Avañe’ẽ",
  ht: "Kreyòl ayisyen",
  rw: "Ikinyarwanda",
  rn: "Ikirundi",
  lb: "Lëtzebuergesch",
  mg: "Malagasy",
  mi: "Te reo Māori",
  pap: "Papiamentu",
  sm: "Gagana Samoa",
  "sr-Latn": "Srpski (latinica)",
  st: "Sesotho",
  tn: "Setswana",
  sn: "ChiShona",
  ss: "SiSwati",
  tg: "Тоҷикӣ",
  tet: "Tetun",
  ti: "ትግርኛ",
  tpi: "Tok Pisin",
  to: "Lea fakatonga",
  tk: "Türkmençe",
  wo: "Wolof",
  crs: "Kreol Seselwa",
  mfe: "Kreol Morisien",
  ln: "Lingála",
  lg: "Luganda",
  om: "Afaan Oromoo",
  xh: "isiXhosa",
} as const;
export type Locale = keyof typeof localeNames;
export const allLocales = Object.keys(localeNames) as Locale[];
export function isLocale(code: unknown): code is Locale {
  return typeof code === "string" && Object.hasOwn(localeNames, code);
}
export function direction(code: Locale) {
  return (["ar", "he", "fa", "ur", "ps", "dv"] as Locale[]).includes(code)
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
  // Canonicalize regional codes and legacy browser aliases (iw, in, tl).
  if (!tag || tag === "*" || tag.length > 64) return;
  try {
    const { language, script, region } = new Intl.Locale(
      tag.replaceAll("_", "-"),
    );
    if (
      language === "zh" &&
      (script === "Hant" ||
        (!script && ["TW", "HK", "MO"].includes(region ?? "")))
    )
      return "zh-Hant";
    if (
      language === "sr" &&
      (script === "Latn" || (!script && region === "ME"))
    )
      return "sr-Latn";
    if (language === "tl") return "fil";
    if (language === "nb" || language === "nn") return "no";
    return isLocale(language) ? language : undefined;
  } catch {
    return;
  }
}

// Every ISO 3166-1 code and XK, the main written language first. These are site
// defaults, not a list of active recruitment destinations.
const regions: Record<string, Locale[]> = Object.create(null);
function region(countries: string, ...local: Locale[]) {
  for (const country of countries.split(" ")) {
    if (regions[country])
      throw new Error("Duplicate country language rule: " + country);
    regions[country] = local;
  }
}
region("BD", "bn");
region("SA AE QA BH OM KW JO EG LY PS YE SD EH", "ar");
region("DZ MA TN LB MR TD KM", "ar", "fr");
region("DJ", "ar", "fr", "so");
region("IQ SY", "ar", "ku");
region("JP", "ja");
region("BR PT AO CV GW MZ ST", "pt");
region("FR MC GA CI BF GN TG RE GF GP MQ NC PF PM WF YT BL MF TF", "fr");
region("CG", "fr", "ln");
region("CD", "fr", "ln", "sw");
region("BJ", "fr", "yo");
region("NE", "fr", "ha");
region("CA", "en", "fr");
region("ZA", "en", "zu", "xh", "af", "st", "tn", "ss");
region("NG", "en", "ha", "yo", "ig");
region("BE", "nl", "fr", "de");
region("CH", "de", "fr", "it");
region("LU", "lb", "fr", "de");
region("DE AT LI", "de");
region("IT SM VA", "it");
region("NL SR", "nl");
region("ES", "es", "ca", "eu", "gl");
region("MX AR BO CL CO CR CU DO EC GT HN NI PA PE PR SV UY VE", "es");
region("PY", "es", "gn");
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
region("RS", "sr", "sr-Latn");
region("ME", "sr-Latn", "sr");
region("BA", "bs", "hr", "sr");
region("HR", "hr");
region("LT", "lt");
region("LV", "lv");
region("EE", "et");
region("CZ", "cs");
region("PL", "pl");
region("BG", "bg");
region("MK", "mk", "sq");
region("AL", "sq");
region("XK", "sq", "sr");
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
region("ET", "am", "om", "ti", "so");
region("KE TZ", "sw", "en");
region("UG", "en", "sw", "lg");
region("CM", "fr", "en");
region("IE", "en", "ga");
region("GB", "en", "cy");
region("US", "en", "es");
region("AU", "en");
region("NZ", "en", "mi");
region("BT", "dz", "en");
region("MV", "dv", "en");
region("TJ", "tg", "ru");
region("TM", "tk", "ru");
region("TL", "tet", "pt");
region("FO", "fo", "da");
region("GL", "kl", "da");
region("BV", "no");
region("AW BQ CW", "pap", "nl");
region("SX", "en", "nl");
region("HT", "ht", "fr");
region("BZ", "en", "es");
region("SN", "fr", "wo");
region("ML", "fr", "bm");
region("GH", "en", "ak");
region("MU", "fr", "en", "mfe");
region("SC", "fr", "en", "crs");
region("CF", "fr");
region("SS", "en", "ar");
region("RW", "rw", "en", "fr", "sw");
region("BI", "rn", "fr", "en");
region("ER", "ti", "ar");
region("MG", "mg", "fr");
region("MW", "ny", "en");
region("LS", "st", "en");
region("BW", "tn", "en");
region("SZ", "ss", "en");
region("ZW", "en", "sn");
region("NA", "en", "af", "tn");
region("ZM", "en", "ny");
region("GM", "en", "wo");
region("AS WS", "sm", "en");
region("TO", "to", "en");
region("VU", "bi", "en", "fr");
region("PG", "tpi", "en");
region("FJ", "en", "fj", "hi");
region("CC", "en", "ms");
region(
  "AI AQ AG BS BM BB CK CX KY DM FK FM GG GI GD GU GY HM IM IO JM JE KI KN LR LC MH MP MS NF NU NR PN PW GS SH SB SL TC TK TT TV UM VC VG VI",
  "en",
);

export function countryLanguages(code: string): readonly Locale[] {
  return regions[code.trim().toUpperCase()] ?? [];
}

/** The browser's supported languages, most wanted first. */
function browserLanguages(header: string) {
  const wanted: { lang: Locale; weight: number }[] = [];
  for (const item of header.split(",")) {
    const [tag, ...params] = item.trim().split(";");
    const lang = supported(tag!.trim());
    if (!lang) continue;
    const weight =
      params.length === 0
        ? 1
        : params.length === 1 &&
            /^\s*q\s*=\s*(?:1(?:\.0{0,3})?|0(?:\.\d{0,3})?|\.\d{1,3})\s*$/i.test(
              params[0]!,
            )
          ? Number(params[0]!.split("=")[1])
          : NaN;
    if (weight > 0) wanted.push({ lang, weight });
  }
  // Sorting is stable, so equal weights keep the browser's own order.
  wanted.sort((a, b) => b.weight - a.weight);
  return wanted.map(({ lang }) => lang);
}

/**
 * The language a visitor sees first, without being asked: the main language of
 * the country they are in, whatever their phone is set to. Hindi in India,
 * Japanese in Japan. A language they pick from the list wins from then on. The
 * browser's own language is only used when the country is unknown.
 */
export function preferredLanguage(
  headers: Headers,
  country = headers.get("x-vercel-ip-country"),
): Locale {
  const choice = headers
    .get("cookie")
    ?.match(/(?:^|;\s*)mai_lang=([^;]+)/)?.[1];
  if (isLocale(choice)) return choice;
  return (
    countryLanguages(country ?? "")[0] ??
    browserLanguages(headers.get("accept-language") ?? "")[0] ??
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
