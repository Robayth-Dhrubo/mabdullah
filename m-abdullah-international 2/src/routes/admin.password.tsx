import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { adminChangePassword, adminSignOut } from "@/api/admin";
import logo from "@/assets/mabdullah-logo.png";
import { AdminPage, Panel } from "@/components/admin/shell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NEW_PASSWORD_MIN } from "@/lib/schemas";
import { useFormReady } from "@/lib/use-form-ready";

export const Route = createFileRoute("/admin/password")({
  component: PasswordPage,
});

function PasswordPage() {
  const { session } = Route.useRouteContext();
  const staff = session.staff!;

  if (!staff.mustChangePassword)
    return (
      <AdminPage
        title="Change password"
        intro="Changing it signs you out everywhere else."
      >
        <Panel>
          <PasswordForm email={staff.email} askCurrent />
        </Panel>
      </AdminPage>
    );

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
        <h1 className="mt-6 text-center font-display text-3xl font-semibold">
          Choose your password
        </h1>
        <p className="mt-3 text-center text-sm leading-relaxed text-muted-foreground">
          Welcome, {staff.fullName}. This replaces the temporary one, and only
          you will know it.
        </p>
        <div className="mt-6 rounded-2xl border bg-card">
          <PasswordForm email={staff.email} />
        </div>
        <button
          type="button"
          onClick={() =>
            void adminSignOut().then(() =>
              window.location.replace("/admin/login"),
            )
          }
          className="mx-auto mt-4 block min-h-11 text-sm font-semibold text-primary hover:underline"
        >
          Sign out
        </button>
      </div>
    </div>
  );
}

function PasswordForm({
  email,
  askCurrent = false,
}: {
  email: string | undefined;
  askCurrent?: boolean;
}) {
  const ready = useFormReady();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  return (
    <form
      method="post"
      className="space-y-5 p-6 sm:p-8"
      onSubmit={(event) => {
        event.preventDefault();
        const target = event.currentTarget;
        const form = new FormData(target);
        const password = String(form.get("password") ?? "");
        setError(null);
        setSaved(false);
        if (password !== form.get("confirmation")) {
          setError("The two new passwords are not the same.");
          return;
        }
        setBusy(true);
        void adminChangePassword({
          data: { current: String(form.get("current") ?? ""), password },
        })
          .then((result) => {
            if (!result.ok) setError(result.message);
            else if (askCurrent) {
              target.reset();
              setSaved(true);
            } else window.location.replace("/admin");
          })
          .catch(() => setError("That could not be saved. Please try again."))
          .finally(() => setBusy(false));
      }}
    >
      {/* Lets a password manager file the new one under the right account. */}
      <input
        type="email"
        name="username"
        autoComplete="username"
        value={email ?? ""}
        readOnly
        hidden
      />
      {askCurrent && (
        <Field
          name="current"
          label="Current password"
          complete="current-password"
          disabled={!ready}
        />
      )}
      <Field
        name="password"
        label="New password"
        complete="new-password"
        hint={`At least ${NEW_PASSWORD_MIN} characters. Three or four words are easy to remember.`}
        disabled={!ready}
      />
      <Field
        name="confirmation"
        label="New password again"
        complete="new-password"
        disabled={!ready}
      />
      {error && (
        <p
          role="alert"
          className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive"
        >
          {error}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={!ready || busy}
          className={`inline-flex h-11 items-center justify-center rounded-full bg-primary px-7 font-semibold text-primary-foreground disabled:opacity-60 ${askCurrent ? "" : "w-full"}`}
        >
          {busy ? "Saving…" : "Save password"}
        </button>
        {askCurrent && (
          <p role="status" className="text-sm text-primary">
            {saved && "Your new password is saved."}
          </p>
        )}
      </div>
    </form>
  );
}

function Field({
  name,
  label,
  complete,
  hint,
  disabled,
}: {
  name: string;
  label: string;
  complete: string;
  hint?: string;
  disabled: boolean;
}) {
  return (
    <div className="max-w-sm">
      <Label htmlFor={name}>{label}</Label>
      <Input
        id={name}
        name={name}
        type="password"
        autoComplete={complete}
        minLength={name === "current" ? undefined : NEW_PASSWORD_MIN}
        aria-describedby={hint ? name + "-hint" : undefined}
        required
        disabled={disabled}
        className="mt-2"
      />
      {hint && (
        <p id={name + "-hint"} className="mt-1.5 text-xs text-muted-foreground">
          {hint}
        </p>
      )}
    </div>
  );
}
