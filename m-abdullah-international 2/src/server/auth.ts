/**
 * Who is asking, and what they are allowed to do.
 *
 * Staff sign in with Supabase Auth. The tokens live in httpOnly cookies, so a
 * script on the page cannot read them, and what somebody may open comes from the
 * `staff` table rather than from anything the browser sent.
 */

import {
  deleteCookie,
  getCookie,
  setCookie,
} from "@tanstack/react-start/server";

import { allows, type Area, type Level } from "@/lib/access";
import type { StaffMember } from "@/lib/domain";

import { repository } from "./db";
import { hasAuth, hasDatabase } from "./env";
import type { Actor } from "./repository";
import { anonClient, serviceClient, userClient } from "./supabase";

const ACCESS_COOKIE = "mai_at";
const REFRESH_COOKIE = "mai_rt";
const DEV_COOKIE = "mai_dev";
const devSessionToken = crypto.randomUUID();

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
  if (error && !error.status) {
    // The sign-in service was never reached: a setting, not the password.
    console.error("Sign-in could not reach Supabase:", error.message);
    return {
      ok: false,
      message: "Signing in is not working right now. Please try again later.",
    };
  }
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
    return {
      ...staff,
      ...(data.user.email ? { email: data.user.email } : {}),
      mustChangePassword:
        data.user.app_metadata?.["must_change_password"] === true,
    };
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
 * Every admin server function starts here. `area` names the part of the portal
 * being touched, or several when any one of them will do, so nobody reaches a
 * candidate's CV by calling the function directly. The menu hiding a link is
 * not the control.
 */
export async function requireStaff(
  area?: Area | Area[],
  level: Level = "view",
): Promise<StaffMember> {
  const staff = await currentStaff();
  if (!staff) throw new NotAuthorised("Please sign in.");
  if (staff.mustChangePassword)
    throw new NotAuthorised("Choose your own password first.");
  if (area && ![area].flat().some((one) => allows(staff, one, level)))
    throw new NotAuthorised(
      level === "edit"
        ? "You can look at this, but not change it."
        : "You do not have access to this part of the portal.",
    );
  return staff;
}

export function actorFor(staff: StaffMember): Actor {
  return { id: staff.id };
}

/** Whether these are the details somebody signs in with. */
export async function isPassword(
  email: string,
  password: string,
): Promise<boolean> {
  if (!hasAuth) return false;
  const { data } = await anonClient().auth.signInWithPassword({
    email,
    password,
  });
  return Boolean(data.session);
}
