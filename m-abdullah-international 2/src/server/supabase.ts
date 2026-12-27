/**
 * Supabase clients. Server-only: importing this from a component is a bug.
 *
 * Two clients, deliberately:
 *   - the service client bypasses row-level security and is how server
 *     functions write. It never leaves the server.
 *   - the anon client carries a signed-in member of staff's own token, so
 *     row-level security applies to them. Used to verify who someone is.
 *
 * On the company's own hosting all three are the local database instead.
 */

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

import {
  SUPABASE_ANON_KEY,
  SUPABASE_SERVICE_ROLE_KEY,
  SUPABASE_URL,
} from "./env";
import { localClient } from "./local/client";
import { isLocal } from "./local/host";

let service: SupabaseClient | undefined;

export function serviceClient(): SupabaseClient {
  if (isLocal) return localClient();
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
    throw new Error("Supabase is not configured on this deployment");
  }
  service ??= createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return service;
}

/** A client acting as the signed-in user, so their RLS policies apply. */
export function userClient(accessToken: string): SupabaseClient {
  if (isLocal) return localClient();
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    throw new Error("Supabase auth is not configured on this deployment");
  }
  return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { headers: { Authorization: `Bearer ${accessToken}` } },
  });
}

export function anonClient(): SupabaseClient {
  if (isLocal) return localClient();
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    throw new Error("Supabase auth is not configured on this deployment");
  }
  return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
