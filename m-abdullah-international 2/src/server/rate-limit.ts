/**
 * Spam protection for the public forms.
 *
 * Keyed by a hash of the submitter's address, never the address itself — there
 * is no reason to keep a log of who visited. Backed by the database where one
 * exists, so the limit holds across instances; by a per-instance map otherwise.
 */

import { getRequestIP } from "@tanstack/react-start/server";

import { hasDatabase } from "./env";
import { serviceClient } from "./supabase";

const memory = new Map<string, { windowStart: number; hits: number }>();

async function hashed(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)]
    .slice(0, 12)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export class TooManyRequests extends Error {
  constructor(message: string) {
    super(message);
    this.name = "TooManyRequests";
  }
}

/**
 * Allows `limit` submissions per `windowMinutes` for one form and one address.
 * Throws TooManyRequests when the caller is over it.
 */
export async function rateLimit(
  form: string,
  limit = 5,
  windowMinutes = 60,
): Promise<void> {
  let ip = "unknown";
  try {
    ip = getRequestIP({ xForwardedFor: true }) ?? "unknown";
  } catch {
    // No request context (a test, say). Fall through to the shared bucket.
  }

  const bucket = `${form}:${await hashed(ip)}`;
  const windowMs = windowMinutes * 60 * 1000;
  const windowStart = Math.floor(Date.now() / windowMs) * windowMs;

  const message =
    "That is a lot of submissions in a short time. Please wait a little, or call the office.";

  if (!hasDatabase) {
    const entry = memory.get(bucket);
    if (!entry || entry.windowStart !== windowStart) {
      memory.set(bucket, { windowStart, hits: 1 });
      return;
    }
    entry.hits += 1;
    if (entry.hits > limit) throw new TooManyRequests(message);
    return;
  }

  const db = serviceClient();
  const windowIso = new Date(windowStart).toISOString();
  const { data } = await db
    .from("rate_limits")
    .select("hits")
    .eq("bucket", bucket)
    .eq("window_start", windowIso)
    .maybeSingle();

  const hits = (data?.hits ?? 0) + 1;
  if (hits > limit) throw new TooManyRequests(message);

  await db
    .from("rate_limits")
    .upsert(
      { bucket, window_start: windowIso, hits },
      { onConflict: "bucket,window_start" },
    );
}
