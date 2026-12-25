import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/supabase-DpMUKd9S.js
/**
* Server-only configuration.
*
* Values come from Lovable's Secrets, never from the repo. If the Supabase
* variables are absent the application falls back to the in-memory store, so
* a developer can run the whole site without credentials.
*/
function read(name) {
	const value = typeof process !== "undefined" ? process.env?.[name] : void 0;
	return value && value.length > 0 ? value : void 0;
}
var SUPABASE_URL = read("SUPABASE_URL");
var SUPABASE_ANON_KEY = read("SUPABASE_ANON_KEY");
/** Bypasses row-level security. Must never reach the browser. */
var SUPABASE_SERVICE_ROLE_KEY = read("SUPABASE_SERVICE_ROLE_KEY");
/** Where to email a new application or enquiry. Optional. */
var OFFICE_NOTIFY_EMAIL = read("OFFICE_NOTIFY_EMAIL");
var RESEND_API_KEY = read("RESEND_API_KEY");
var hasDatabase = Boolean(SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY);
var hasAuth = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
/** A one-line explanation for the dashboard when the database is missing. */
var databaseStatus = hasDatabase ? "Connected to Supabase." : "No database configured — running on the in-memory development store. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in Lovable Secrets.";
/**
* Supabase clients. Server-only: importing this from a component is a bug.
*
* Two clients, deliberately:
*   - the service client bypasses row-level security and is how server
*     functions write. It never leaves the server.
*   - the anon client carries a signed-in member of staff's own token, so
*     row-level security applies to them. Used to verify who someone is.
*/
var service;
function serviceClient() {
	if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) throw new Error("Supabase is not configured on this deployment");
	service ??= createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, { auth: {
		persistSession: false,
		autoRefreshToken: false
	} });
	return service;
}
/** A client acting as the signed-in user, so their RLS policies apply. */
function userClient(accessToken) {
	if (!SUPABASE_URL || !SUPABASE_ANON_KEY) throw new Error("Supabase auth is not configured on this deployment");
	return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
		auth: {
			persistSession: false,
			autoRefreshToken: false
		},
		global: { headers: { Authorization: `Bearer ${accessToken}` } }
	});
}
function anonClient() {
	if (!SUPABASE_URL || !SUPABASE_ANON_KEY) throw new Error("Supabase auth is not configured on this deployment");
	return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, { auth: {
		persistSession: false,
		autoRefreshToken: false
	} });
}
//#endregion
export { databaseStatus as a, serviceClient as c, anonClient as i, userClient as l, RESEND_API_KEY as n, hasAuth as o, SUPABASE_URL as r, hasDatabase as s, OFFICE_NOTIFY_EMAIL as t };
