import type { Locale } from "./language";

export type DeviceSession = {
  translate: (input: string) => Promise<string>;
  destroy: () => void;
};
type Options = { sourceLanguage: string; targetLanguage: string };
type BrowserTranslator = {
  availability: (
    options: Options,
  ) => Promise<"unavailable" | "downloadable" | "downloading" | "available">;
  create: (options: Options) => Promise<DeviceSession>;
};
function api() {
  return (globalThis as typeof globalThis & { Translator?: BrowserTranslator })
    .Translator;
}
export function sourceLanguage(text: string) {
  return /[\u0980-\u09ff]/.test(text) ? "bn" : "en";
}
export function availability(from: string, to: Locale) {
  return (
    api()?.availability({ sourceLanguage: from, targetLanguage: to }) ??
    Promise.resolve("unavailable" as const)
  );
}
export async function startSession(from: string, to: Locale) {
  const bridge = api();
  if (!bridge) throw new Error("No on-device translator");
  return bridge.create({ sourceLanguage: from, targetLanguage: to });
}

// Preserve contact details, dates, pay, licence numbers, IDs and template fields
// verbatim, even inside a sentence. Only prose is passed to the language model.
const token =
  /(https?:\/\/[^\s]+|[\w.+-]+@[\w.-]+\.[\w-]+|\{[\w-]+\}|M Abdullah International|RL\s*(?:No\.?)?[\s#-]*2205|\b[A-Z]{2,}(?:[-/][\w-]+)+\b|\b(?:SAR(?! China)|BDT|QAR|AED|KWD|USD|OMR|BHD|MYR|EUR|GBP|JPY|CAD|JOD|RON|RSD|LYD|KGS)\b|[$€£¥৳]|[+]?\p{N}+(?:[ ,.:/–-]+\p{N}+)*%?|\b(?:BMET|BAIRA|IATA|ATAB|GCC|CVs?|PDF|JPG|PNG|DOCX|MB|RL)\b)/gu;
export function protectedParts(text: string) {
  return text
    .split(token)
    .filter((_, i) => i % 2 === 1)
    .map((value) => (value === "CVs" ? "CV" : value));
}
export function keepsFacts(text: string, translated: string) {
  const expected = protectedParts(text).sort();
  const actual = protectedParts(translated).sort();
  return (
    expected.length === actual.length &&
    actual.every((value, i) => expected[i] === value)
  );
}
// The first digit of each script a translation may write its numbers in.
const zeros = [
  0x0660, 0x06f0, 0x0966, 0x09e6, 0x0a66, 0x0ae6, 0x0b66, 0x0be6, 0x0c66,
  0x0ce6, 0x0d66, 0x0e50, 0x0ed0, 0x0f20, 0x1040, 0x17e0,
];
const westernDigits = (text: string) =>
  text.replace(/\p{Nd}/gu, (digit) => {
    const code = digit.codePointAt(0)!;
    const zero = zeros.find((first) => code >= first && code < first + 10);
    return zero === undefined ? digit : String(code - zero);
  });

// Numbers a sentence may spell out. Many languages write these as digits: "two
// years" is 2年 in Japanese, and "14 January" is 1月14日.
const spelled = new Map<string, string>();
[
  "one|first|january|jan|এক",
  "two|second|february|feb|দুই",
  "three|third|march|mar|তিন",
  "four|fourth|april|apr|চার",
  "five|fifth|may|পাঁচ",
  "six|sixth|june|jun|ছয়",
  "seven|seventh|july|jul|সাত",
  "eight|eighth|august|aug|আট",
  "nine|ninth|september|sep|sept|নয়",
  "ten|tenth|october|oct|দশ",
  "eleven|november|nov|এগারো",
  "twelve|december|dec|বারো",
].forEach((words, i) =>
  words.split("|").forEach((word) => spelled.set(word, String(i + 1))),
);

function numbersIn(text: string) {
  return (
    (
      text
        // 1,200 and 1.200 and 1 200 are the same amount.
        .replace(
          /(\p{N})[,.'’٬\u00a0\u202f ](?=\p{N}{3}(?!\p{N}))/gu,
          (_, digit) => digit,
        )
        .match(/\p{N}+/gu) ?? []
    ).map((n) => (n.length === 2 ? n.replace(/^0/, "") : n))
  );
}

/**
 * The same promise as `keepsFacts` for a full translation: figures, money,
 * contacts and names survive. How a number is punctuated may follow the
 * language, and an everyday abbreviation such as CV may become the word people
 * actually use. A number nobody published is never accepted.
 */
export function keepsNumbers(text: string, translated: string) {
  const [source, result] = [westernDigits(text), westernDigits(translated)];
  const names = (value: string) =>
    protectedParts(value)
      .filter(
        (part) =>
          !/^(?:CV|PDF|JPG|PNG|DOCX|MB|GCC)$/.test(part) &&
          !/^[+\p{N} ,.:/%–-]+$/u.test(part),
      )
      .sort()
      .join("\n");
  if (names(source) !== names(result)) return false;

  const given = numbersIn(result);
  const evening = new Set(
    [...source.matchAll(/(\d{1,2})(?::\d\d)?\s*p\.?m\b/gi)].map((m) => m[1]!),
  );
  for (const number of numbersIn(source)) {
    let at = given.indexOf(number);
    // 6 pm is 18:00 in much of the world.
    if (at < 0 && evening.has(number))
      at = given.indexOf(String((Number(number) % 12) + 12));
    if (at < 0) return false;
    given.splice(at, 1);
  }
  const words = source.toLowerCase().match(/[\p{L}\p{M}]+/gu) ?? [];
  const allowed = words.flatMap((word) => spelled.get(word) ?? []);
  if (evening.size) allowed.push("0", "0"); // 10:00 to 18:00
  return given.every((number) => {
    const at = allowed.indexOf(number);
    if (at >= 0) allowed.splice(at, 1);
    return at >= 0;
  });
}
export function canTranslate(text: string, locale: Locale) {
  if (
    !text ||
    text.length > 8000 ||
    [
      "Fast Fly",
      "Raabed Technical Training Center",
      "Mahbub Technical Services Est.",
    ].includes(text) ||
    /\.(pdf|docx?|png|jpg|jpeg|webp)$/i.test(text) ||
    /^(?:\/|https?:|mailto:|tel:|data:|#)/i.test(text.trim())
  )
    return false;
  if (sourceLanguage(text) === locale) return false;
  return text
    .split(token)
    .some((part, i) => i % 2 === 0 && /[A-Za-z\u0980-\u09ff]{2,}/.test(part));
}
export async function translatePhrase(source: string, session: DeviceSession) {
  const parts = source.split(token);
  for (let i = 0; i < parts.length; i += 2) {
    const piece = parts[i]!;
    const plain = piece.trim();
    if (!/[A-Za-z\u0980-\u09ff]{2,}/.test(plain)) continue;
    const translated = (await session.translate(plain)).trim();
    if (!translated) throw new Error("Empty translation");
    parts[i] = piece.replace(plain, () => translated);
  }
  const output = parts.join("");
  if (!keepsFacts(source, output))
    throw new Error("Translation changed a protected value");
  return output;
}
