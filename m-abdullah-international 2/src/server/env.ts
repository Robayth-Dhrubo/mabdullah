/**
 * Server-only configuration.
 *
 * Values come from Lovable's Secrets, never from the repo. If the Supabase
 * variables are absent the application falls back to the in-memory store, so
 * a developer can run the whole site without credentials.
 */

import { isLocal } from "./local/host";

function read(name: string): string | undefined {
  // No address or key has a space in it. One copied by hand can pick up a line
  // break, which then stops every request.
  const value =
    typeof process !== "undefined"
      ? process.env?.[name]?.replace(/\s+/g, "")
      : undefined;
  return value && value.length > 0 ? value : undefined;
}

export const SUPABASE_URL = read("SUPABASE_URL");
export const SUPABASE_ANON_KEY = read("SUPABASE_ANON_KEY");
/** Bypasses row-level security. Must never reach the browser. */
export const SUPABASE_SERVICE_ROLE_KEY = read("SUPABASE_SERVICE_ROLE_KEY");

/** Where to email a new application or enquiry. Optional. */
export const OFFICE_NOTIFY_EMAIL = read("OFFICE_NOTIFY_EMAIL");
export const RESEND_API_KEY = read("RESEND_API_KEY");

/**
 * Automatic translation. On Vercel neither is needed: the site signs in to the
 * AI Gateway as itself. The key is for running it anywhere else.
 */
export const AI_GATEWAY_API_KEY = read("AI_GATEWAY_API_KEY");
export const AI_GATEWAY_URL =
  read("AI_GATEWAY_URL") ?? "https://ai-gateway.vercel.sh/v1";

/** Optional. Vercel sends it with the nightly run, which then refuses others. */
export const CRON_SECRET = read("CRON_SECRET");

/** On the company's own hosting both come with it. See `local/host.ts`. */
export const hasDatabase =
  isLocal || Boolean(SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY);
export const hasAuth = isLocal || Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

/** A one-line explanation for the dashboard when the database is missing. */
export const databaseStatus = isLocal
  ? "Connected to the company's own database."
  : hasDatabase
    ? "Connected to Supabase."
    : "No database configured. Running on the in-memory development store. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in Lovable Secrets.";
