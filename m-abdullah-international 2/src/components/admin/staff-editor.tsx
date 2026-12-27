import { KeyRound, UserCheck, UserX } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import {
  adminAddStaff,
  adminResetStaffPassword,
  adminSetStaffActive,
  adminUpdateStaff,
  type WriteResult,
} from "@/api/admin";
import { AccessPicker } from "@/components/admin/access-picker";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import type { Access } from "@/lib/access";
import type { StaffMember } from "@/lib/domain";

export type SignInDetails = {
  fullName: string;
  email: string;
  password: string;
};

/** One person: who they are, what they may open, and their account. */
export function StaffEditor({
  member,
  giver,
  onSaved,
  onPassword,
  onClose,
}: {
  member: StaffMember | "new";
  giver: StaffMember;
  onSaved: (message: string) => void;
  /** A temporary password exists now, and this is the only time it is known. */
  onPassword: (details: SignInDetails) => void;
  onClose: () => void;
}) {
  const known = member === "new" ? null : member;
  const [fullName, setFullName] = useState(known?.fullName ?? "");
  const [jobTitle, setJobTitle] = useState(known?.jobTitle ?? "");
  const [email, setEmail] = useState("");
  const [administrator, setAdministrator] = useState(
    known?.administrator ?? false,
  );
  const [access, setAccess] = useState<Access>(known?.access ?? {});
  const [changed, setChanged] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [problems, setProblems] = useState<Record<string, string>>({});

  const touch =
    <T,>(set: (value: T) => void) =>
    (value: T) => {
      setChanged(true);
      set(value);
    };
  // Take the person straight to the first answer that needs another look.
  useEffect(() => {
    const first = ["fullName", "jobTitle", "email"].find(
      (name) => problems[name],
    );
    if (first) document.getElementById("staff-" + first)?.focus();
  }, [problems]);
  const close = () => {
    if (changed && !confirm("Close without saving your changes?")) return;
    onClose();
  };

  const run = async <T extends { ok: true }>(
    work: () => Promise<T | Extract<WriteResult, { ok: false }>>,
    then: (result: T) => void,
  ) => {
    setBusy(true);
    setError(null);
    setProblems({});
    try {
      const result = await work();
      if (result.ok) then(result);
      else {
        setError(result.message);
        setProblems(result.fieldErrors ?? {});
      }
    } catch {
      setError("That could not be saved. Refresh the page and check.");
    } finally {
      setBusy(false);
    }
  };

  const save = (event: FormEvent) => {
    event.preventDefault();
    const name = fullName.trim() || "This person";
    if (administrator && !known?.administrator) {
      if (
        !confirm(
          `Give ${name} full access? They can open every CV, change the website and manage staff.`,
        )
      )
        return;
    } else if (
      !administrator &&
      access.cvs &&
      !known?.administrator &&
      !known?.access.cvs &&
      !confirm(`${name} will be able to open candidate CVs. Continue?`)
    )
      return;
    const fields = {
      fullName,
      jobTitle,
      administrator,
      access: administrator ? {} : access,
    };
    if (known)
      void run(
        () => adminUpdateStaff({ data: { id: known.id, ...fields } }),
        () => onSaved(`Saved. ${name} has the new access now.`),
      );
    else
      void run(
        () => adminAddStaff({ data: { ...fields, email } }),
        ({ password }) =>
          onPassword({
            fullName: name,
            email: email.trim().toLowerCase(),
            password,
          }),
      );
  };

  const suspend = () => {
    if (!known) return;
    const question = known.active
      ? `Suspend ${known.fullName}? They lose access straight away. You can undo this later.`
      : `Let ${known.fullName} sign in again?`;
    if (!confirm(question)) return;
    void run(
      () =>
        adminSetStaffActive({ data: { id: known.id, active: !known.active } }),
      () =>
        onSaved(
          known.active
            ? `${known.fullName} is suspended.`
            : `${known.fullName} can sign in again.`,
        ),
    );
  };

  const reset = () => {
    if (!known) return;
    if (
      !confirm(
        `Give ${known.fullName} a new temporary password? The old one stops working.`,
      )
    )
      return;
    void run(
      () => adminResetStaffPassword({ data: { id: known.id } }),
      ({ password }) =>
        onPassword({
          fullName: known.fullName,
          email: known.email ?? "",
          password,
        }),
    );
  };

  const accountButton =
    "inline-flex h-11 items-center gap-2 rounded-full border bg-card px-5 text-sm font-semibold text-ink transition-colors hover:border-primary/40 disabled:opacity-50";

  return (
    <Sheet open onOpenChange={(open) => !open && !busy && close()}>
      <SheetContent
        side="right"
        aria-describedby={undefined}
        className="flex h-dvh w-full flex-col gap-0 bg-card p-0 sm:max-w-2xl"
      >
        <div className="border-b py-5 pe-16 ps-5 sm:ps-7">
          <SheetTitle className="font-display text-xl">
            {known ? known.fullName : "Add staff"}
          </SheetTitle>
          {known?.email && (
            <p className="mt-1 break-words text-sm text-muted-foreground">
              {known.email}
            </p>
          )}
        </div>

        <form
          method="post"
          noValidate
          className="flex min-h-0 flex-1 flex-col"
          onSubmit={save}
        >
          <div className="min-h-0 flex-1 overflow-y-auto px-5 py-6 sm:px-7">
            <div className="grid gap-6 sm:grid-cols-2">
              <TextField
                name="fullName"
                label="Full name"
                value={fullName}
                onChange={touch(setFullName)}
                problem={problems["fullName"]}
              />
              <TextField
                name="jobTitle"
                label="Job title (optional)"
                value={jobTitle}
                onChange={touch(setJobTitle)}
                problem={problems["jobTitle"]}
              />
              {!known && (
                <TextField
                  name="email"
                  type="email"
                  label="Email"
                  hint="They sign in with this. Nothing is sent to it."
                  value={email}
                  onChange={touch(setEmail)}
                  problem={problems["email"]}
                />
              )}
            </div>

            <h3 className="mt-9 font-display text-lg font-semibold text-ink">
              What they can open
            </h3>
            {giver.administrator && (
              <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-2xl bg-secondary p-5">
                <input
                  type="checkbox"
                  checked={administrator}
                  onChange={(event) =>
                    touch(setAdministrator)(event.target.checked)
                  }
                  className="size-5 shrink-0 accent-primary"
                />
                <span className="text-sm">
                  <span className="block font-semibold text-ink">
                    Full access
                  </span>
                  <span className="mt-0.5 block text-muted-foreground">
                    Everything, including staff and CVs. For one or two people.
                  </span>
                </span>
              </label>
            )}
            {!administrator && (
              <div className="mt-5">
                <AccessPicker
                  value={access}
                  giver={giver}
                  onChange={touch(setAccess)}
                />
              </div>
            )}

            {known && (
              <section className="mt-9 border-t pt-7">
                <h3 className="font-display text-lg font-semibold text-ink">
                  Account
                </h3>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={reset}
                    className={accountButton}
                  >
                    <KeyRound aria-hidden className="size-4" /> New temporary
                    password
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={suspend}
                    className={accountButton}
                  >
                    {known.active ? (
                      <UserX aria-hidden className="size-4" />
                    ) : (
                      <UserCheck aria-hidden className="size-4" />
                    )}
                    {known.active ? "Suspend" : "Let back in"}
                  </button>
                </div>
              </section>
            )}
          </div>

          <div className="border-t px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-7">
            {error && (
              <p
                role="alert"
                className="mb-4 rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive"
              >
                {error}
              </p>
            )}
            <div className="flex gap-3">
              <button
                type="submit"
                disabled={busy || (known !== null && !changed)}
                className="inline-flex h-11 flex-1 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground disabled:opacity-60"
              >
                {busy ? "Saving…" : known ? "Save" : "Create account"}
              </button>
              <button
                type="button"
                onClick={close}
                className="inline-flex h-11 items-center justify-center rounded-full border px-6 font-semibold text-ink"
              >
                Cancel
              </button>
            </div>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  );
}

function TextField({
  name,
  label,
  hint,
  type = "text",
  value,
  onChange,
  problem,
}: {
  name: string;
  label: string;
  hint?: string;
  type?: "text" | "email";
  value: string;
  onChange: (value: string) => void;
  problem?: string | undefined;
}) {
  const id = "staff-" + name;
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type={type}
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(problem)}
        aria-describedby={hint || problem ? id + "-note" : undefined}
        className="mt-2"
      />
      {(problem || hint) && (
        <p
          id={id + "-note"}
          className={`mt-1.5 text-xs ${problem ? "font-medium text-destructive" : "text-muted-foreground"}`}
        >
          {problem ?? hint}
        </p>
      )}
    </div>
  );
}
