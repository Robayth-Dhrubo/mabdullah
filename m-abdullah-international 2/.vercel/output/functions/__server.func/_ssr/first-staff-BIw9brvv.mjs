import { c as objectType, l as stringType } from "../_libs/zod.mjs";
import { c as serviceClient, o as hasAuth, r as SUPABASE_URL, s as hasDatabase } from "./supabase-DpMUKd9S.mjs";
import { f as rateLimit } from "./schemas-CFX8wqBX.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/first-staff-BIw9brvv.js
var invitationDigest = "2c943b9fdf7469de8ea84da2e2d2b3e7a1dacb2eae5a1a0afb77aecc5e9e971d";
var inputSchema = objectType({
	email: stringType().trim().email().max(254).toLowerCase(),
	token: stringType().regex(/^[a-f0-9]{64}$/),
	password: stringType().min(12).max(128)
});
async function matchesInvitation(token, email, now = Date.now()) {
	if (now >= Date.parse("2026-12-16T00:00:00Z")) return false;
	const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token + "|" + email));
	return Array.from(new Uint8Array(bytes), (n) => n.toString(16).padStart(2, "0")).join("") === invitationDigest;
}
async function activateFirstStaff(input) {
	const parsed = inputSchema.safeParse(input);
	if (!parsed.success || !hasAuth || !hasDatabase || SUPABASE_URL !== "https://gkhvlvnarqmxnmainsub.supabase.co") return false;
	const { email, password, token } = parsed.data;
	if (!await matchesInvitation(token, email)) return false;
	await rateLimit("activate-staff", 5, 60);
	const db = serviceClient();
	const { count, error } = await db.from("staff").select("id", {
		head: true,
		count: "exact"
	});
	if (error || count !== 0) return false;
	const { data, error: createError } = await db.auth.admin.createUser({
		email,
		password,
		email_confirm: true
	});
	if (createError || !data.user || data.user.email !== email) return false;
	const { error: staffError } = await db.from("staff").insert({
		id: data.user.id,
		full_name: "Website administrator",
		role: "super_admin",
		active: true
	});
	if (staffError) {
		console.error("Staff provisioning requires manual review");
		return false;
	}
	await db.from("audit_log").insert({
		action: "staff.activated",
		actor: data.user.id,
		entity: "staff",
		entity_id: data.user.id
	});
	return true;
}
//#endregion
export { activateFirstStaff };
