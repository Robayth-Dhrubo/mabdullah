import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { adminSignIn, acceptStaffInvitation } from "@/api/admin";

export const Route = createFileRoute("/admin/login")({
  head: () => ({
    meta: [
      { title: "Staff sign in — M Abdullah International" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const router = useRouter();
  const [token, setToken] = useState("");
  const [activated, setActivated] = useState(false);
  useEffect(() => {
    const invite = new URLSearchParams(window.location.hash.slice(1)).get(
      "activate",
    );
    if (invite && /^[a-f0-9]{64}$/.test(invite)) {
      setToken(invite);
      window.history.replaceState(
        window.history.state,
        "",
        window.location.pathname,
      );
    }
  }, []);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  return (
    <div className="flex min-h-dvh items-center justify-center bg-surface px-6 py-16">
      <div className="w-full max-w-sm">
        <p className="font-display text-xl font-semibold text-ink">
          M Abdullah International
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          Staff dashboard. Candidate records are restricted — sign in with your
          own account, not a shared one.
        </p>

        {activated && (
          <p className="mt-6 rounded-xl bg-secondary p-4" role="status">
            Your administrator account is ready. Sign in with the password you
            just created.
          </p>
        )}
        {token && (
          <h1 className="mt-6 font-display text-2xl">
            Activate your administrator account
          </h1>
        )}
        <form
          key={token ? "activate" : "login"}
          className="mt-8 space-y-5 rounded-2xl border bg-card p-8"
          onSubmit={(event) => {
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
              void acceptStaffInvitation({
                data: {
                  token,
                  email: String(form.get("email") ?? ""),
                  password,
                },
              })
                .then((result) => {
                  if (result.ok) {
                    setToken("");
                    setActivated(true);
                  } else setError(result.message);
                })
                .catch(() =>
                  setError("Could not confirm activation. Try signing in."),
                )
                .finally(() => setBusy(false));
              return;
            }
            void adminSignIn({
              data: {
                email: String(form.get("email") ?? ""),
                password: String(form.get("password") ?? ""),
              },
            })
              .then((result) => {
                if (result.ok) {
                  void router.invalidate();
                  void router.navigate({ to: "/admin" });
                } else {
                  setError(result.message);
                }
              })
              .catch(() =>
                setError(
                  "Sign-in is temporarily unavailable. Please try again.",
                ),
              )
              .finally(() => setBusy(false));
          }}
        >
          <div>
            <Label htmlFor="email">Email address</Label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="username"
              required
              className="mt-2"
            />
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete={token ? "new-password" : "current-password"}
              minLength={token ? 12 : 8}
              required
              className="mt-2"
            />
          </div>

          {token && (
            <div>
              <p className="mb-3 text-sm">Use at least 12 characters.</p>
              <Label htmlFor="confirmation">Confirm password</Label>
              <Input
                type="password"
                name="confirmation"
                id="confirmation"
                className="mt-2"
                autoComplete="new-password"
                minLength={12}
                required
              />
            </div>
          )}
          {error ? (
            <p className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={busy}
            className="inline-flex h-11 w-full items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground disabled:opacity-60"
          >
            {busy ? "Please wait…" : token ? "Activate account" : "Sign in"}
          </button>
        </form>

        <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
          Accounts are created by a super administrator. If you cannot get in,
          ask the office rather than sharing someone else's login.
        </p>
      </div>
    </div>
  );
}
