/**
 * The words inside pictures.
 *
 * A job poster or a notice is often a picture, and nobody can translate a
 * picture by reading the page around it. So the words are read out of it once,
 * kept beside the file, and translated like any other text. The picture itself
 * file is never altered: the page lays the translation over it line by line, and
 * opening the picture shows what the office issued.
 *
 * Rows live in the `translations` table under two languages of their own, with
 * the picture's address as the source: its words, one line each, and the place
 * of each line.
 */

import type { PictureBox } from "@/lib/domain";

import { ask, gatewayToken, tidy, TranslatorOff } from "./auto-translate";
import { repository } from "./db";
import { AI_GATEWAY_API_KEY } from "./env";
import { isLocal } from "./local/host";
import { listEntries, saveAutomatic } from "./translate";

export const PICTURE = "picture";
const PLACES = "picture-places";

const isPdf = (url: string) => /\.pdf(?:[?#]|$)/i.test(url);
const isPicture = (url: string) => /\.(?:jpe?g|png|webp)(?:[?#]|$)/i.test(url);
export const isReadable = (url?: string) =>
  Boolean(url?.startsWith("https://") && (isPdf(url) || isPicture(url)));

/** What has been read so far, by picture address. */
export async function pictureWords(): Promise<Map<string, string>> {
  const rows = await listEntries(PICTURE);
  return new Map(rows.map((row) => [row.source, row.translated]));
}

export async function picturePlaces(): Promise<Map<string, PictureBox[]>> {
  const rows = await listEntries(PLACES);
  return new Map(rows.map((row) => [row.source, JSON.parse(row.translated)]));
}

/** A box in thousandths that has a size and lies inside the picture. */
export function isBox(value: unknown): value is PictureBox {
  if (!Array.isArray(value) || value.length !== 4) return false;
  const [top, left, bottom, right] = value;
  return (
    value.every((n) => Number.isFinite(n) && n >= 0 && n <= 1000) &&
    bottom - top >= 4 &&
    right - left >= 4
  );
}

export async function readPicture(
  url: string,
  token = gatewayToken(),
): Promise<string> {
  let file: unknown = { type: "image_url", image_url: { url } };
  if (isPdf(url)) {
    const response = await fetch(url, { signal: AbortSignal.timeout(20_000) });
    if (!response.ok) throw new Error("The document could not be opened.");
    const data = Buffer.from(await response.arrayBuffer()).toString("base64");
    file = {
      type: "file",
      file: { data, media_type: "application/pdf", filename: "poster.pdf" },
    };
  }
  const { lines } = await ask<{ lines: { text: string; box: unknown }[] }>(
    token,
    [
      {
        role: "user",
        content: [
          {
            type: "text",
            text: "Copy out every word printed in this document, in its own language and in reading order. Give one item for each printed line; a sentence that runs over several lines of the same size is one item. Copy numbers, dates, phone numbers and licence numbers exactly. Do not translate, describe, explain or add anything. The box of an item is [top, left, bottom, right], whole numbers from 0 to 1000 measured from the top left corner, drawn closely around all of its letters. If the document holds no words, give no items.",
          },
          file,
        ],
      },
    ],
    {
      lines: {
        type: "array",
        items: {
          type: "object",
          properties: {
            text: { type: "string" },
            box: { type: "array", items: { type: "integer" } },
          },
          required: ["text", "box"],
          additionalProperties: false,
        },
      },
    },
  );
  const found = (Array.isArray(lines) ? lines : [])
    .map(({ text, box }) => ({
      text: tidy(String(text ?? "").replace(/\s+/g, " ")),
      box,
    }))
    .filter(({ text }) => text)
    .slice(0, 200);
  const words = found.map(({ text }) => text).join("\n");
  if (words.length > 8000) throw new Error("Too many words in one picture.");
  // Saved first, so words never show without the places that go with them. One
  // wrong place spoils the picture, so then they are listed underneath instead.
  if (found.length && !isPdf(url) && found.every(({ box }) => isBox(box)))
    await saveAutomatic(PLACES, {
      [url]: JSON.stringify(found.map(({ box }) => box)),
    });
  // An empty answer is saved too, so a plain photograph is read only once.
  await saveAutomatic(PICTURE, { [url]: words });
  return words;
}

/** After a save. Never fails it: the nightly run tries again. */
export async function readIfNew(url: string | undefined) {
  if (!url || !isReadable(url)) return;
  // Without a translation service there is nobody to read it.
  if (isLocal && !AI_GATEWAY_API_KEY) return;
  try {
    if (!(await pictureWords()).has(url)) await readPicture(url);
  } catch (error) {
    console.error("Could not read a picture:", error);
  }
}

/** Reads every published picture that has not been read yet. */
export async function readNewPictures(
  token: string | undefined,
  deadline: number,
) {
  const [known, media, jobs, notices] = await Promise.all([
    pictureWords(),
    repository().listMedia(),
    repository().listJobs({ includeClosed: false }),
    repository().listNotices(),
  ]);
  const urls = [
    ...media.map((item) => item.url),
    ...jobs.map((job) => job.posterUrl),
    ...notices.map((notice) => notice.attachmentUrl),
  ];
  for (const url of new Set(urls)) {
    if (Date.now() >= deadline) return;
    if (!url || known.has(url) || !isReadable(url)) continue;
    try {
      await readPicture(url, token);
    } catch (error) {
      if (error instanceof TranslatorOff) throw error;
      console.error("Could not read a picture:", error);
    }
  }
}
