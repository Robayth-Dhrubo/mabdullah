import { countryLanguages, localeNames, type Locale } from "./language";

/**
 * Every place somebody may be reading from, by its ISO 3166-1 code: all 195
 * countries, and the territories with a post code of their own. The order is
 * that of the pictures in assets/flags-of-the-world.webp, 16 to a row.
 */
export const placeCodes = [
  "AD AE AF AG AI AL AM AO AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI",
  "BJ BL BM BN BO BQ BR BS BT BW BY BZ CA CC CD CF CG CH CI CK CL CM CN",
  "CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ",
  "FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GT GU GW GY HK",
  "HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM",
  "KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG",
  "MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI",
  "NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE",
  "RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX",
  "SY SZ TC TD TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG US UY UZ VA",
  "VC VE VG VI VN VU WF WS XK YE YT ZA ZM ZW",
].flatMap((row) => row.split(" "));

export type Place = {
  code: string;
  name: string;
  languages: readonly Locale[];
  /** Everything a visitor may type to find it, without accents. */
  search: string;
};

export const plain = (text: string) =>
  text
    .normalize("NFD")
    .replace(/(?<=\p{Script=Latin})\p{M}+/gu, "")
    .toLowerCase();

const names = (language: string, type: "region" | "language") => {
  try {
    return new Intl.DisplayNames([language], { type, fallback: "none" });
  } catch {
    return undefined;
  }
};

/** The places in the reader's own alphabet, each with the languages it reads. */
export function places(locale: Locale): Place[] {
  const own = names(locale, "region");
  const english = names("en", "region")!;
  const languages = [names(locale, "language"), names("en", "language")];
  const local = new Map<Locale, Intl.DisplayNames | undefined>();
  const list = placeCodes.map((code) => {
    const spoken = countryLanguages(code);
    const name = own?.of(code) ?? english.of(code) ?? code;
    const words = [name, english.of(code)];
    for (const language of spoken) {
      if (!local.has(language)) local.set(language, names(language, "region"));
      words.push(
        localeNames[language],
        local.get(language)?.of(code),
        ...languages.map((of) => of?.of(language)),
      );
    }
    return {
      code,
      name,
      languages: spoken,
      search: plain(words.filter(Boolean).join("\n")),
    };
  });
  return list.sort((a, b) => a.name.localeCompare(b.name, locale));
}
