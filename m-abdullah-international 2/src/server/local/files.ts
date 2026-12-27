/**
 * Uploaded files on the company's own hosting.
 *
 * They sit in one private folder outside the public one, so nothing opens by
 * guessing its address. Pictures and posters are handed out at /files/. A CV is
 * handed out only through a link this server signed in the last five minutes.
 */

import { localHost } from "./host";

/** The only folders there are. Anything else does not exist. */
const PUBLIC = ["posters", "media", "attachments"];
const PRIVATE = ["cvs"];

const TYPES: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  pdf: "application/pdf",
};

const failed = (message: string) => ({ data: null, error: new Error(message) });

/** Where a file is kept, or null when the name tries to leave its folder. */
async function place(bucket: string, key: string): Promise<string | null> {
  if (![...PUBLIC, ...PRIVATE].includes(bucket)) return null;
  if (
    key.length > 300 ||
    !key
      .split("/")
      .every((part) => /^[\w.-]+$/.test(part) && !/^\.+$/.test(part))
  )
    return null;
  const { join } = await import("node:path");
  return join(localHost().files, bucket, ...key.split("/"));
}

async function signature(key: string, until: number): Promise<string> {
  const { createHmac } = await import("node:crypto");
  return createHmac("sha256", localHost().secret)
    .update(`cvs/${key}|${until}`)
    .digest("hex");
}

export function storage(bucket: string) {
  return {
    async upload(key: string, bytes: Uint8Array) {
      const path = await place(bucket, key);
      if (!path) return failed("That file name is not allowed.");
      const { mkdir, writeFile } = await import("node:fs/promises");
      const { dirname } = await import("node:path");
      try {
        await mkdir(dirname(path), { recursive: true, mode: 0o700 });
        await writeFile(path, bytes, { flag: "wx", mode: 0o600 });
        return { data: { path: key }, error: null };
      } catch (error) {
        console.error("A file could not be saved:", error);
        return failed("The file could not be saved. Please try again.");
      }
    },
    async remove(keys: string[]) {
      const { unlink } = await import("node:fs/promises");
      for (const key of keys) {
        const path = await place(bucket, key);
        if (!path) return failed("That file name is not allowed.");
        try {
          await unlink(path);
        } catch (error) {
          // Already gone is what was asked for.
          if ((error as { code?: string }).code !== "ENOENT") {
            console.error("A file could not be deleted:", error);
            return failed("The file could not be deleted. Please try again.");
          }
        }
      }
      return { data: keys.map((name) => ({ name })), error: null };
    },
    getPublicUrl(key: string) {
      return {
        data: { publicUrl: `${localHost().address}/files/${bucket}/${key}` },
      };
    },
    async createSignedUrl(key: string, seconds: number) {
      const path = await place(bucket, key);
      const { access } = await import("node:fs/promises");
      if (!path) return failed("That file name is not allowed.");
      try {
        await access(path);
      } catch {
        return failed("That file is no longer there.");
      }
      const until = Math.floor(Date.now() / 1000) + seconds;
      const signedUrl = `${localHost().address}/files/${bucket}/${key}?until=${until}&signature=${await signature(key, until)}`;
      return { data: { signedUrl }, error: null };
    },
  };
}

async function signed(key: string, query: URLSearchParams): Promise<boolean> {
  const until = Number(query.get("until"));
  const given = query.get("signature") ?? "";
  if (!Number.isSafeInteger(until) || until < Date.now() / 1000) return false;
  const { timingSafeEqual } = await import("node:crypto");
  const expected = Buffer.from(await signature(key, until));
  const offered = Buffer.from(given);
  return (
    offered.length === expected.length && timingSafeEqual(offered, expected)
  );
}

/** Answers everything under /files/. */
export async function serveFile(request: Request): Promise<Response> {
  const missing = () =>
    new Response("Not found", {
      status: 404,
      headers: { "cache-control": "no-store", "content-type": "text/plain" },
    });
  if (request.method !== "GET" && request.method !== "HEAD") return missing();
  const url = new URL(request.url);
  const [, , bucket = "", ...rest] = url.pathname.split("/");
  const key = rest.join("/");
  const path = await place(bucket, key);
  if (!path) return missing();
  const isPrivate = PRIVATE.includes(bucket);
  if (isPrivate && !(await signed(key, url.searchParams))) return missing();

  const { readFile } = await import("node:fs/promises");
  let bytes: Uint8Array<ArrayBuffer>;
  try {
    bytes = new Uint8Array(await readFile(path));
  } catch {
    return missing();
  }
  const ending = key.split(".").pop()!.toLowerCase();
  const type = TYPES[ending];
  const headers = new Headers({
    "content-type": isPrivate || !type ? "application/octet-stream" : type,
    "content-length": String(bytes.byteLength),
    "x-content-type-options": "nosniff",
  });
  // Whatever is inside a file, it can never act as a page of this site. Browsers
  // refuse to show a PDF under this rule, and a PDF is never read as a page.
  if (type !== "application/pdf" || isPrivate)
    headers.set("content-security-policy", "default-src 'none'; sandbox");
  if (isPrivate) {
    headers.set("cache-control", "private, no-store");
    headers.set("x-robots-tag", "noindex, nofollow");
    headers.set("referrer-policy", "no-referrer");
    headers.set("content-disposition", `attachment; filename="cv.${ending}"`);
  } else {
    // Every upload gets a name of its own, so a copy never goes out of date.
    headers.set("cache-control", "public, max-age=31536000, immutable");
    if (!type) headers.set("content-disposition", "attachment");
  }
  return new Response(request.method === "HEAD" ? null : bytes, { headers });
}
