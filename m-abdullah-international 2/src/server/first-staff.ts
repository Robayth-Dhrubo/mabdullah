import { z } from "zod";
import { serviceClient } from "./supabase";
import { hasAuth, hasDatabase, SUPABASE_URL } from "./env";
import { rateLimit } from "./rate-limit";

// Single, short-lived invitation. Only a digest is deployed. No password, email
// address or activation link is stored in the repository or the public bundle.
const invitationDigest =
  "2c943b9fdf7469de8ea84da2e2d2b3e7a1dacb2eae5a1a0afb77aecc5e9e971d";
export const invitationExpiry = "2026-12-16T00:00:00Z";
const inputSchema = z.object({
  email: z.string().trim().email().max(254).toLowerCase(),
  token: z.string().regex(/^[a-f0-9]{64}$/),
  password: z.string().min(12).max(128),
});
export async function matchesInvitation(
  token: string,
  email: string,
  now = Date.now(),
) {
  if (now >= Date.parse(invitationExpiry)) return false;
  const bytes = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(token + "|" + email),
  );
  return (
    Array.from(new Uint8Array(bytes), (n) =>
      n.toString(16).padStart(2, "0"),
    ).join("") === invitationDigest
  );
}
export async function activateFirstStaff(input: unknown): Promise<boolean> {
  const parsed = inputSchema.safeParse(input);
  if (
    !parsed.success ||
    !hasAuth ||
    !hasDatabase ||
    SUPABASE_URL !== "https://gkhvlvnarqmxnmainsub.supabase.co"
  )
    return false;
  const { email, password, token } = parsed.data;
  if (!(await matchesInvitation(token, email))) return false;
  await rateLimit("activate-staff", 5, 60);
  const db = serviceClient();
  const { count, error } = await db
    .from("staff")
    .select("id", { head: true, count: "exact" });
  if (error || count !== 0) return false;
  // The high-entropy link was delivered to this exact mailbox. Do not attach
  // privileges to an existing Auth account or use an address from user metadata.
  const { data, error: createError } = await db.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
  });
  if (createError || !data.user || data.user.email !== email) return false;
  const { error: staffError } = await db
    .from("staff")
    .insert({
      id: data.user.id,
      full_name: "Website administrator",
      role: "super_admin",
      active: true,
    });
  if (staffError) {
    console.error("Staff provisioning requires manual review");
    return false;
  }
  await db
    .from("audit_log")
    .insert({
      action: "staff.activated",
      actor: data.user.id,
      entity: "staff",
      entity_id: data.user.id,
    });
  return true;
}
