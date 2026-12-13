import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useState } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { adminSignIn } from "@/api/admin";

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

        <form
          className="mt-8 space-y-5 rounded-2xl border bg-card p-8"
          onSubmit={(event) => {
            event.preventDefault();
            const form = new FormData(event.currentTarget);
            setBusy(true);
            setError(null);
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
              autoComplete="current-password"
              required
              className="mt-2"
            />
          </div>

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
            {busy ? "Signing in…" : "Sign in"}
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
