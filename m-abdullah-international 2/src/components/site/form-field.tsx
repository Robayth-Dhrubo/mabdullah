import { useT as useTranslate, useLocalPath } from "@/lib/i18n";
import type { ReactNode } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

/** Label, control and optional hint, laid out the same way on every form. */
export function Field({
  id,
  label,
  hint,
  required,
  children,
}: {
  id: string;
  label: string;
  hint?: string | undefined;
  required?: boolean | undefined;
  children: ReactNode;
}) {
  const tr = useTranslate();
  return (
    <div>
      <Label htmlFor={id}>
        {tr(label)}
        {required ? <span className="ml-1 text-primary">*</span> : null}
      </Label>
      <div className="mt-2">{children}</div>
      {hint ? (
        <p className="mt-1.5 text-xs text-muted-foreground">{tr(hint)}</p>
      ) : null}
    </div>
  );
}

export function TextField({
  id,
  label,
  hint,
  required,
  type = "text",
  placeholder,
  autoComplete,
}: {
  id: string;
  label: string;
  hint?: string | undefined;
  required?: boolean | undefined;
  type?: string | undefined;
  placeholder?: string | undefined;
  autoComplete?: string | undefined;
}) {
  const tr = useTranslate();
  return (
    <Field id={id} label={label} hint={hint} required={required}>
      <Input
        id={id}
        name={id}
        type={type}
        required={required}
        placeholder={placeholder ? tr(placeholder) : undefined}
        autoComplete={autoComplete}
      />
    </Field>
  );
}

export type SelectOption = string | { value: string; label: string };

export function SelectField({
  id,
  label,
  options,
  hint,
  required,
  placeholder = "Select one",
  defaultValue = "",
}: {
  id: string;
  label: string;
  /** A bare string is used as both the value and the label. */
  options: SelectOption[];
  defaultValue?: string;
  hint?: string | undefined;
  required?: boolean | undefined;
  placeholder?: string | undefined;
}) {
  const tr = useTranslate();
  return (
    <Field id={id} label={label} hint={hint} required={required}>
      <select
        id={id}
        name={id}
        required={required}
        defaultValue={defaultValue}
        className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <option value="" disabled={required}>
          {tr(placeholder)}
        </option>
        {options.map((option) => {
          const value = typeof option === "string" ? option : option.value;
          const text = typeof option === "string" ? option : option.label;
          return (
            <option key={value} value={value}>
              {tr(text)}
            </option>
          );
        })}
      </select>
    </Field>
  );
}

export function TextAreaField({
  id,
  label,
  hint,
  required,
  rows = 5,
  placeholder,
}: {
  id: string;
  label: string;
  hint?: string | undefined;
  required?: boolean | undefined;
  rows?: number | undefined;
  placeholder?: string | undefined;
}) {
  const tr = useTranslate();
  return (
    <Field id={id} label={label} hint={hint} required={required}>
      <Textarea
        id={id}
        name={id}
        rows={rows}
        required={required}
        placeholder={placeholder ? tr(placeholder) : undefined}
      />
    </Field>
  );
}

/** Shown after a form is submitted while the backend is not connected. */
export function NotConnectedYet({ what }: { what: string }) {
  const localPath = useLocalPath();
  const tr = useTranslate();
  return (
    <div className="rounded-2xl border border-gold/35 bg-gold/10 p-8">
      <p className="font-display text-lg font-semibold text-ink">
        {tr("Nothing was sent")}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-ink">
        {what}{" "}
        {tr(
          "is built and validated, but it is not connected to the office yet — the backend that receives it is the next slice of work. Until it is live, please call or visit an office so nothing of yours is lost.",
        )}
      </p>
      <a
        href={localPath("/contact")}
        className="mt-5 inline-flex font-semibold text-primary hover:underline"
      >
        {tr("Office numbers and addresses")}
      </a>
    </div>
  );
}
