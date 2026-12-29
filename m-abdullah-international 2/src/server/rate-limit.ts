/**
 * Spam protection for the public forms.
 *
 * Keyed by a hash of the submitter's address, never the address itself — there
 * is no reason to keep a log of who visited. Backed by the database where one
 * exists, so the limit holds across instances; by a per-instance map otherwise.
 */

import { getRequest, getRequestIP } from "@tanstack/react-start/server";

import { hasDatabase } from "./env";
import { isLocal } from "./local/host";
import { visitorAddress } from "./local/visitor";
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
 * Allows `limit` submissions per `windowMinutes` for one form and one address,
 * or for one `subject` whatever address it comes from. Throws TooManyRequests
 * when the caller is over it.
 */
export async function rateLimit(
  form: string,
  limit = 5,
  windowMinutes = 60,
  subject?: string,
): Promise<void> {
  let who = subject ?? "unknown";
  if (subject === undefined)
    try {
      who =
        (isLocal
          ? visitorAddress(getRequest())
          : getRequestIP({ xForwardedFor: true })) ?? "unknown";
    } catch {
      // No request context (a test, say). Fall through to the shared bucket.
    }

  const bucket = `${form}:${await hashed(who)}`;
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

  const allowed = await count(
    serviceClient(),
    bucket,
    new Date(windowStart).toISOString(),
    limit,
  );
  if (!allowed) throw new TooManyRequests(message);
}

/**
 * Counts one request, and says whether it is within the limit.
 *
 * Requests sent at the same moment all read the same number, so each may only
 * replace the number it read. Whoever loses reads again. Nobody gets through
 * uncounted, and a crowd that keeps colliding is over the limit anyway.
 */
export async function count(
  db: ReturnType<typeof serviceClient>,
  bucket: string,
  window_start: string,
  limit: number,
): Promise<boolean> {
  for (let attempt = 0; attempt < 8; attempt++) {
    const { data, error } = await db
      .from("rate_limits")
      .select("hits")
      .eq("bucket", bucket)
      .eq("window_start", window_start)
      .maybeSingle();
    if (error) throw error;
    if (!data) {
      const { error: taken } = await db
        .from("rate_limits")
        .insert({ bucket, window_start, hits: 1 });
      if (!taken) return true;
      if (taken.code !== "23505") throw taken; // anything but "already there"
      continue;
    }
    if (data.hits >= limit) return false;
    const { data: counted, error: failed } = await db
      .from("rate_limits")
      .update({ hits: data.hits + 1 })
      .eq("bucket", bucket)
      .eq("window_start", window_start)
      .eq("hits", data.hits)
      .select("hits");
    if (failed) throw failed;
    if (counted.length) return true;
  }
  return false;
}

/** Yesterday's counts are of no use to anybody. */
export async function clearOldLimits() {
  if (hasDatabase)
    await serviceClient()
      .from("rate_limits")
      .delete()
      .lt("window_start", new Date(Date.now() - 86_400_000).toISOString());
}
