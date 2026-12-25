/**
 * The words inside pictures.
 *
 * A job poster or a notice is often a picture, and nobody can translate a
 * picture by reading the page around it. So the words are read out of it once,
 * kept beside the file, and translated like any other text. The picture itself
 * is never altered: a redrawn poster could show the wrong salary or licence.
 *
 * Rows live in the `translations` table under a language of their own, with the
 * picture's address as the source and its words as the translation.
 */

import { ask, gatewayToken, tidy, TranslatorOff } from "./auto-translate";
import { repository } from "./db";
import { listEntries, saveAutomatic } from "./translate";

export const PICTURE = "picture";

const isPdf = (url: string) => /\.pdf(?:[?#]|$)/i.test(url);
const isPicture = (url: string) => /\.(?:jpe?g|png|webp)(?:[?#]|$)/i.test(url);
export const isReadable = (url?: string) =>
  Boolean(url?.startsWith("https://") && (isPdf(url) || isPicture(url)));

/** What has been read so far, by picture address. */
export async function pictureWords(): Promise<Map<string, string>> {
  const rows = await listEntries(PICTURE);
  return new Map(rows.map((row) => [row.source, row.translated]));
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
  const { words } = await ask<{ words: string }>(
    token,
    [
      {
        role: "user",
        content: [
          {
            type: "text",
            text: "Copy out every word printed in this document, in its own language and in reading order, one line for each line. Copy numbers, dates, phone numbers and licence numbers exactly. Do not translate, describe, explain or add anything. If it holds no words, answer with an empty string.",
          },
          file,
        ],
      },
    ],
    { words: { type: "string" } },
  );
  const text = String(words ?? "")
    .split("\n")
    .map(tidy)
    .filter(Boolean)
    .join("\n")
    .slice(0, 8000);
  // An empty answer is saved too, so a plain photograph is read only once.
  await saveAutomatic(PICTURE, { [url]: text });
  return text;
}

/** After a save. Never fails it: the nightly run tries again. */
export async function readIfNew(url: string | undefined) {
  if (!url || !isReadable(url)) return;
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
