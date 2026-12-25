import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { h as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as useFormReady } from "./use-form-ready-DHUFYCrU.mjs";
import { t as Input } from "./input-BY5p6LtC.mjs";
import { t as Label } from "./label-De9MH1fh.mjs";
import { I as adminSignIn, t as acceptStaffInvitation } from "./admin-Kg4HPn2H.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin.login-CbI9HwsP.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function LoginPage() {
	const [token, setToken] = (0, import_react.useState)("");
	const [activated, setActivated] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const invite = new URLSearchParams(window.location.hash.slice(1)).get("activate");
		if (invite && /^[a-f0-9]{64}$/.test(invite)) {
			setToken(invite);
			window.history.replaceState(window.history.state, "", window.location.pathname);
		}
	}, []);
	const [error, setError] = (0, import_react.useState)(null);
	const ready = useFormReady();
	const [busy, setBusy] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-dvh items-center justify-center bg-surface px-6 py-16",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-xl font-semibold text-ink",
					children: "M Abdullah International"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: "Staff dashboard. Candidate records are restricted — sign in with your own account, not a shared one."
				}),
				activated && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 rounded-xl bg-secondary p-4",
					role: "status",
					children: "Your administrator account is ready. Sign in with the password you just created."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-6 font-display text-2xl",
					children: token ? "Activate your administrator account" : "Staff sign in"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("noscript", { children: "Please enable JavaScript to sign in." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					method: "post",
					className: "mt-8 space-y-5 rounded-2xl border bg-card p-8",
					onSubmit: (event) => {
						event.preventDefault();
						const form = new FormData(event.currentTarget);
						setBusy(true);
						setError(null);
						if (token) {
							const password = String(form.get("password") ?? "");
							if (password !== form.get("confirmation")) {
								setError("Passwords do not match.");
								setBusy(false);
								return;
							}
							acceptStaffInvitation({ data: {
								token,
								email: String(form.get("email") ?? ""),
								password
							} }).then((result) => {
								if (result.ok) {
									setToken("");
									setActivated(true);
								} else setError(result.message);
							}).catch(() => setError("Could not confirm activation. Try signing in.")).finally(() => setBusy(false));
							return;
						}
						adminSignIn({ data: {
							email: String(form.get("email") ?? ""),
							password: String(form.get("password") ?? "")
						} }).then((result) => {
							if (result.ok) window.location.replace("/admin");
							else setError(result.message);
						}).catch(() => setError("Sign-in is temporarily unavailable. Please try again.")).finally(() => setBusy(false));
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "email",
							children: "Email address"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							disabled: !ready,
							id: "email",
							name: "email",
							type: "email",
							autoComplete: "username",
							required: true,
							className: "mt-2"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "password",
							children: "Password"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							disabled: !ready,
							id: "password",
							name: "password",
							type: "password",
							autoComplete: token ? "new-password" : "current-password",
							minLength: token ? 12 : 8,
							required: true,
							className: "mt-2"
						})] }),
						token && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-3 text-sm",
								children: "Use at least 12 characters."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "confirmation",
								children: "Confirm password"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								disabled: !ready,
								type: "password",
								name: "confirmation",
								id: "confirmation",
								className: "mt-2",
								autoComplete: "new-password",
								minLength: 12,
								required: true
							})
						] }),
						error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							role: "alert",
							className: "rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive",
							children: error
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "submit",
							disabled: !ready || busy,
							className: "inline-flex h-11 w-full items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground disabled:opacity-60",
							children: busy ? "Please wait…" : token ? "Activate account" : "Sign in"
						})
					]
				}, token ? "activate" : "login"),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-xs leading-relaxed text-muted-foreground",
					children: "Accounts are created by a super administrator. If you cannot get in, ask the office rather than sharing someone else's login."
				})
			]
		})
	});
}
//#endregion
export { LoginPage as component };
