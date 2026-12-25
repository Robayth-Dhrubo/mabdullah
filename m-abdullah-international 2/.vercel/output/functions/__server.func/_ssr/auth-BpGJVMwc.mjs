import { r as rolePermissions } from "./domain-94hlOmFx.mjs";
import { i as anonClient, l as userClient, o as hasAuth } from "./supabase-DpMUKd9S.mjs";
import { n as getCookie, s as setCookie$1, t as deleteCookie$1 } from "./request-response-CVNQYC0A.mjs";
import { t as repository } from "./ssr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-BpGJVMwc.js
/**
* Who is asking, and what they are allowed to do.
*
* Staff sign in with Supabase Auth. The tokens live in httpOnly cookies, so a
* script on the page cannot read them, and the role comes from the `staff`
* table rather than from anything the browser sent.
*/
var ACCESS_COOKIE = "mai_at";
var REFRESH_COOKIE = "mai_rt";
var DEV_COOKIE = "mai_dev";
var devSessionToken = crypto.randomUUID();
function cookieOptions(maxAge) {
	return {
		httpOnly: true,
		sameSite: "lax",
		secure: true,
		path: "/",
		maxAge
	};
}
function devPassword() {
	const value = process.env?.["DEV_ADMIN_PASSWORD"];
	return value && value.length > 0 ? value : void 0;
}
/**
* The development sign-in exists so the dashboard can be reviewed before the
* database is provisioned. It is refused unless DEV_ADMIN_PASSWORD is set,
* which keeps a deployment that is merely missing its Supabase secrets from
* having an unprotected admin area.
*/
function devLoginAvailable() {
	return false;
}
async function signIn(email, password) {
	if (!hasAuth) {
		if (!devLoginAvailable()) return {
			ok: false,
			message: "Sign-in is not available: this deployment has no Supabase credentials, and no development password is set."
		};
		if (password !== devPassword()) return {
			ok: false,
			message: "That password is not correct."
		};
		setCookie$1(DEV_COOKIE, devSessionToken, cookieOptions(28800));
		return { ok: true };
	}
	const { data, error } = await anonClient().auth.signInWithPassword({
		email,
		password
	});
	if (error || !data.session) return {
		ok: false,
		message: "Those details were not recognised."
	};
	const staff = await repository().getStaff(data.session.user.id);
	if (!staff || !staff.active) return {
		ok: false,
		message: "That account is not an active member of staff."
	};
	setCookie$1(ACCESS_COOKIE, data.session.access_token, cookieOptions(3600));
	setCookie$1(REFRESH_COOKIE, data.session.refresh_token, cookieOptions(1209600));
	return { ok: true };
}
function signOut() {
	deleteCookie$1(ACCESS_COOKIE);
	deleteCookie$1(REFRESH_COOKIE);
	deleteCookie$1(DEV_COOKIE);
}
/** The signed-in member of staff, or null. Never throws. */
async function currentStaff() {
	if (!hasAuth) {
		if (!devLoginAvailable() || getCookie(DEV_COOKIE) !== devSessionToken) return null;
		return repository().getStaff("dev-super-admin");
	}
	const token = getCookie(ACCESS_COOKIE);
	if (token) {
		const staff = await staffForToken(token);
		if (staff) return staff;
	}
	const refresh = getCookie(REFRESH_COOKIE);
	if (!refresh) return null;
	const { data, error } = await anonClient().auth.refreshSession({ refresh_token: refresh });
	if (error || !data.session) {
		signOut();
		return null;
	}
	setCookie$1(ACCESS_COOKIE, data.session.access_token, cookieOptions(3600));
	setCookie$1(REFRESH_COOKIE, data.session.refresh_token, cookieOptions(1209600));
	return staffForToken(data.session.access_token);
}
async function staffForToken(token) {
	try {
		const { data, error } = await userClient(token).auth.getUser(token);
		if (error || !data.user) return null;
		const staff = await repository().getStaff(data.user.id);
		if (!staff || !staff.active) return null;
		return {
			...staff,
			email: data.user.email ?? void 0
		};
	} catch {
		return null;
	}
}
var NotAuthorised = class extends Error {
	constructor(message = "Not authorised") {
		super(message);
		this.name = "NotAuthorised";
	}
};
/**
* Every admin server function starts here. `permission` names the area being
* touched, so a content editor cannot reach a candidate's CV by calling the
* function directly — the dashboard hiding the link is not the control.
*/
async function requireStaff(permission) {
	const staff = await currentStaff();
	if (!staff) throw new NotAuthorised("Please sign in.");
	if (permission && !rolePermissions[staff.role][permission]) throw new NotAuthorised("Your role does not have access to this part of the dashboard.");
	return staff;
}
function actorFor(staff) {
	return {
		id: staff.id,
		role: staff.role
	};
}
//#endregion
export { requireStaff as a, devLoginAvailable as i, actorFor as n, signIn as o, currentStaff as r, signOut as s, NotAuthorised as t };
