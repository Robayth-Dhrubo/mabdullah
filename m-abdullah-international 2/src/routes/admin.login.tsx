import { useFormReady } from "@/lib/use-form-ready";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import logo from "@/assets/mabdullah-logo.png";
import { Input } from "@/components/ui/input";
import { ArrowLeft } from "lucide-react";
import { Label } from "@/components/ui/label";
import { adminSignIn, acceptStaffInvitation } from "@/api/admin";

export const Route = createFileRoute("/admin/login")({
  head: () => ({
    meta: [
      { title: "Staff sign in | M Abdullah International" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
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
  const ready = useFormReady();
  const [busy, setBusy] = useState(false);

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-surface px-5 py-12">
      <div className="w-full max-w-sm">
        <img
          src={logo}
          alt="M Abdullah International"
          width={88}
          height={88}
          className="mx-auto size-22"
        />

        {activated && (
          <p className="mt-6 rounded-xl bg-secondary p-4" role="status">
            Your administrator account is ready. Sign in with the password you
            just created.
          </p>
        )}
        <h1 className="mt-6 text-center font-display text-3xl font-semibold">
          {token ? "Activate your administrator account" : "Staff sign in"}
        </h1>
        <noscript>Please enable JavaScript to sign in.</noscript>
        <form
          method="post"
          key={token ? "activate" : "login"}
          className="mt-6 space-y-5 rounded-2xl border bg-card p-6 sm:p-8"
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
                  window.location.replace("/admin");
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
              disabled={!ready}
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
              disabled={!ready}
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
                disabled={!ready}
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
            <p
              role="alert"
              className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive"
            >
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={!ready || busy}
            className="inline-flex h-12 w-full items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground disabled:opacity-60"
          >
            {busy ? "Please wait…" : token ? "Activate account" : "Sign in"}
          </button>
        </form>

        <p className="mt-6 text-center text-xs leading-relaxed text-muted-foreground">
          Use your own account. If you cannot get in, ask your administrator.
        </p>
        <a
          href="/"
          className="mx-auto mt-4 flex min-h-11 w-fit items-center gap-2 text-sm font-semibold text-primary hover:underline"
        >
          <ArrowLeft aria-hidden className="size-4" /> Back to the website
        </a>
      </div>
    </div>
  );
}
