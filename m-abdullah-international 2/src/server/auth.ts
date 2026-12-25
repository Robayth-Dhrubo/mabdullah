/**
 * Who is asking, and what they are allowed to do.
 *
 * Staff sign in with Supabase Auth. The tokens live in httpOnly cookies, so a
 * script on the page cannot read them, and the role comes from the `staff`
 * table rather than from anything the browser sent.
 */

import {
  deleteCookie,
  getCookie,
  setCookie,
} from "@tanstack/react-start/server";

import type { StaffMember } from "@/lib/domain";
import { rolePermissions } from "@/lib/domain";

import { repository } from "./db";
import { hasAuth, hasDatabase } from "./env";
import type { Actor } from "./repository";
import { anonClient, serviceClient, userClient } from "./supabase";

const ACCESS_COOKIE = "mai_at";
const REFRESH_COOKIE = "mai_rt";
const DEV_COOKIE = "mai_dev";
const devSessionToken = crypto.randomUUID();

/** Permission keys, mirroring `rolePermissions` in the domain module. */
export type Permission = keyof (typeof rolePermissions)["super_admin"];

function cookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env?.["NODE_ENV"] === "production",
    path: "/",
    maxAge,
  };
}

function devPassword(): string | undefined {
  const value = process.env?.["DEV_ADMIN_PASSWORD"];
  return value && value.length > 0 ? value : undefined;
}

/**
 * The development sign-in exists so the dashboard can be reviewed before the
 * database is provisioned. It is refused unless DEV_ADMIN_PASSWORD is set,
 * which keeps a deployment that is merely missing its Supabase secrets from
 * having an unprotected admin area.
 */
export function devLoginAvailable(): boolean {
  return (
    process.env["NODE_ENV"] === "development" &&
    !hasAuth &&
    !repository().persistent &&
    devPassword() !== undefined
  );
}

export type SignInResult = { ok: true } | { ok: false; message: string };

export async function signIn(
  email: string,
  password: string,
): Promise<SignInResult> {
  if (!hasAuth) {
    if (!devLoginAvailable()) {
      return {
        ok: false,
        message:
          "Sign-in is not available: this deployment has no Supabase credentials, and no development password is set.",
      };
    }
    if (password !== devPassword()) {
      return { ok: false, message: "That password is not correct." };
    }
    setCookie(DEV_COOKIE, devSessionToken, cookieOptions(60 * 60 * 8));
    return { ok: true };
  }

  const { data, error } = await anonClient().auth.signInWithPassword({
    email,
    password,
  });
  if (error || !data.session) {
    // Deliberately vague: a precise message tells an attacker which half was right.
    return { ok: false, message: "Those details were not recognised." };
  }

  const staff = await repository().getStaff(data.session.user.id);
  if (!staff || !staff.active) {
    return {
      ok: false,
      message: "That account is not an active member of staff.",
    };
  }

  setCookie(ACCESS_COOKIE, data.session.access_token, cookieOptions(60 * 60));
  setCookie(
    REFRESH_COOKIE,
    data.session.refresh_token,
    cookieOptions(60 * 60 * 24 * 14),
  );
  return { ok: true };
}

/** Ends the session on the server too, so a copied cookie stops working. */
export async function signOut(): Promise<void> {
  const token = getCookie(ACCESS_COOKIE);
  if (token && hasDatabase)
    await serviceClient()
      .auth.admin.signOut(token, "local")
      .catch(() => undefined);
  deleteCookie(ACCESS_COOKIE);
  deleteCookie(REFRESH_COOKIE);
  deleteCookie(DEV_COOKIE);
}

/** The signed-in member of staff, or null. Never throws. */
export async function currentStaff(): Promise<StaffMember | null> {
  if (!hasAuth) {
    if (!devLoginAvailable() || getCookie(DEV_COOKIE) !== devSessionToken)
      return null;
    return repository().getStaff("dev-super-admin");
  }

  const token = getCookie(ACCESS_COOKIE);
  if (token) {
    const staff = await staffForToken(token);
    if (staff) return staff;
  }

  // The access token lasts an hour; refresh rather than bounce someone to the
  // login page in the middle of reviewing an application.
  const refresh = getCookie(REFRESH_COOKIE);
  if (!refresh) return null;

  const { data, error } = await anonClient().auth.refreshSession({
    refresh_token: refresh,
  });
  if (error || !data.session) {
    await signOut();
    return null;
  }

  setCookie(ACCESS_COOKIE, data.session.access_token, cookieOptions(60 * 60));
  setCookie(
    REFRESH_COOKIE,
    data.session.refresh_token,
    cookieOptions(60 * 60 * 24 * 14),
  );
  return staffForToken(data.session.access_token);
}

async function staffForToken(token: string): Promise<StaffMember | null> {
  try {
    const { data, error } = await userClient(token).auth.getUser(token);
    if (error || !data.user) return null;
    const staff = await repository().getStaff(data.user.id);
    if (!staff || !staff.active) return null;
    return { ...staff, email: data.user.email ?? undefined } as StaffMember;
  } catch {
    return null;
  }
}

export class NotAuthorised extends Error {
  constructor(message = "Not authorised") {
    super(message);
    this.name = "NotAuthorised";
  }
}

/**
 * Every admin server function starts here. `permission` names the area being
 * touched, so a content editor cannot reach a candidate's CV by calling the
 * function directly — the dashboard hiding the link is not the control.
 */
export async function requireStaff(
  permission?: Permission,
): Promise<StaffMember> {
  const staff = await currentStaff();
  if (!staff) throw new NotAuthorised("Please sign in.");
  if (permission && !rolePermissions[staff.role][permission]) {
    throw new NotAuthorised(
      "Your role does not have access to this part of the dashboard.",
    );
  }
  return staff;
}

export function actorFor(staff: StaffMember): Actor {
  return { id: staff.id, role: staff.role };
}

export function can(
  staff: StaffMember | null,
  permission: Permission,
): boolean {
  return staff ? rolePermissions[staff.role][permission] : false;
}
