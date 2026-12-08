/**
 * Server-only configuration.
 *
 * Values come from Lovable's Secrets, never from the repo. If the Supabase
 * variables are absent the application falls back to the in-memory store, so
 * a developer can run the whole site without credentials.
 */

function read(name: string): string | undefined {
  const value =
    typeof process !== "undefined" ? process.env?.[name] : undefined;
  return value && value.length > 0 ? value : undefined;
}

export const SUPABASE_URL = read("SUPABASE_URL");
export const SUPABASE_ANON_KEY = read("SUPABASE_ANON_KEY");
/** Bypasses row-level security. Must never reach the browser. */
export const SUPABASE_SERVICE_ROLE_KEY = read("SUPABASE_SERVICE_ROLE_KEY");

/** Where to email a new application or enquiry. Optional. */
export const OFFICE_NOTIFY_EMAIL = read("OFFICE_NOTIFY_EMAIL");
export const RESEND_API_KEY = read("RESEND_API_KEY");

export const hasDatabase = Boolean(SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY);
export const hasAuth = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

/** A one-line explanation for the dashboard when the database is missing. */
export const databaseStatus = hasDatabase
  ? "Connected to Supabase."
  : "No database configured — running on the in-memory development store. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in Lovable Secrets.";
