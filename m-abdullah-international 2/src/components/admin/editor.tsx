import { X } from "lucide-react";
import { useState } from "react";

import { FileField } from "@/components/admin/file-field";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export type FieldSpec =
  | {
      kind: "text";
      suggestions?: string[];
      name: string;
      label: string;
      hint?: string;
      required?: boolean;
    }
  | {
      kind: "number";
      name: string;
      label: string;
      hint?: string;
      required?: boolean;
    }
  | { kind: "date"; name: string; label: string; hint?: string }
  | {
      kind: "textarea";
      name: string;
      label: string;
      hint?: string;
      rows?: number;
      required?: boolean;
    }
  /** One item per line, stored as an array. */
  | { kind: "lines"; name: string; label: string; hint?: string }
  | {
      kind: "select";
      name: string;
      label: string;
      hint?: string;
      required?: boolean;
      options: { value: string; label: string }[];
    }
  /** A poster or document: upload it, or paste a link to it. */
  | {
      kind: "file";
      name: string;
      label: string;
      hint?: string;
      folder: "posters" | "attachments";
    }
  | { kind: "checkbox"; name: string; label: string; hint?: string };

export type EditorValues = Record<string, string | number | boolean | string[]>;

/**
 * One form component for every record type in the dashboard, driven by a field
 * list. The server re-validates everything with the same Zod schema the public
 * forms use, so this is about typing less, not about trusting the browser.
 */
export function Editor({
  title,
  description,
  fields,
  initial,
  submitLabel = "Save",
  error,
  fieldErrors,
  busy,
  onSubmit,
  onClose,
}: {
  title: string;
  description?: string;
  fields: FieldSpec[];
  initial?: EditorValues;
  submitLabel?: string;
  error?: string | null;
  fieldErrors?: Record<string, string>;
  busy?: boolean;
  onSubmit: (values: EditorValues) => void;
  onClose: () => void;
}) {
  const [values, setValues] = useState<EditorValues>(() => {
    const start: EditorValues = {};
    for (const field of fields) {
      const given = initial?.[field.name];
      if (field.kind === "checkbox") start[field.name] = given === true;
      else if (field.kind === "lines")
        start[field.name] = Array.isArray(given)
          ? given.join("\n")
          : (given ?? "");
      else start[field.name] = (given as string | number) ?? "";
    }
    return start;
  });

  const set = (name: string, value: string | number | boolean) =>
    setValues((previous) => ({ ...previous, [name]: value }));

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-ink/40">
      <div className="flex h-full w-full max-w-2xl flex-col bg-card shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b px-7 py-5">
          <div>
            <h2 className="font-display text-xl font-semibold text-ink">
              {title}
            </h2>
            {description ? (
              <p className="mt-1 text-sm text-muted-foreground">
                {description}
              </p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-full p-2 text-muted-foreground hover:bg-secondary"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form
          method="post"
          className="flex min-h-0 flex-1 flex-col"
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit(values);
          }}
        >
          <div className="min-h-0 flex-1 space-y-6 overflow-y-auto px-7 py-6">
            {fields.map((field) => {
              const problem = fieldErrors?.[field.name];
              const id = `field-${field.name}`;
              return (
                <div key={field.name}>
                  {field.kind === "checkbox" ? (
                    <div className="flex items-start gap-3">
                      <Checkbox
                        id={id}
                        checked={values[field.name] === true}
                        onCheckedChange={(next) =>
                          set(field.name, next === true)
                        }
                        className="mt-0.5"
                      />
                      <div>
                        <Label htmlFor={id}>{field.label}</Label>
                        {field.hint ? (
                          <p className="mt-1 text-xs text-muted-foreground">
                            {field.hint}
                          </p>
                        ) : null}
                      </div>
                    </div>
                  ) : (
                    <>
                      <Label htmlFor={id}>
                        {field.label}
                        {"required" in field && field.required ? (
                          <span className="ml-1 text-primary">*</span>
                        ) : null}
                      </Label>
                      <div className="mt-2">
                        {field.kind === "textarea" || field.kind === "lines" ? (
                          <Textarea
                            id={id}
                            rows={
                              field.kind === "lines" ? 5 : (field.rows ?? 4)
                            }
                            value={String(values[field.name] ?? "")}
                            onChange={(event) =>
                              set(field.name, event.target.value)
                            }
                          />
                        ) : field.kind === "file" ? (
                          <FileField
                            id={id}
                            folder={field.folder}
                            value={String(values[field.name] ?? "")}
                            onChange={(url) => set(field.name, url)}
                          />
                        ) : field.kind === "select" ? (
                          <select
                            id={id}
                            value={String(values[field.name] ?? "")}
                            onChange={(event) =>
                              set(field.name, event.target.value)
                            }
                            className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-ink"
                          >
                            <option value="">Select one</option>
                            {field.options.map((option) => (
                              <option key={option.value} value={option.value}>
                                {option.label}
                              </option>
                            ))}
                          </select>
                        ) : (
                          <>
                            <Input
                              id={id}
                              list={
                                field.kind === "text" && field.suggestions
                                  ? id + "-suggestions"
                                  : undefined
                              }
                              type={
                                field.kind === "number"
                                  ? "number"
                                  : field.kind === "date"
                                    ? "date"
                                    : "text"
                              }
                              value={String(values[field.name] ?? "")}
                              onChange={(event) =>
                                set(field.name, event.target.value)
                              }
                            />
                            {field.kind === "text" && field.suggestions && (
                              <datalist id={id + "-suggestions"}>
                                {field.suggestions.map((label) => (
                                  <option key={label} value={label} />
                                ))}
                              </datalist>
                            )}
                          </>
                        )}
                      </div>
                      {field.hint ? (
                        <p className="mt-1.5 text-xs text-muted-foreground">
                          {field.hint}
                        </p>
                      ) : null}
                    </>
                  )}
                  {problem ? (
                    <p className="mt-1.5 text-xs font-medium text-destructive">
                      {problem}
                    </p>
                  ) : null}
                </div>
              );
            })}
          </div>

          <div className="border-t px-7 py-5">
            {error ? (
              <p className="mb-4 rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
                {error}
              </p>
            ) : null}
            <div className="flex gap-3">
              <button
                type="submit"
                disabled={busy}
                className="inline-flex h-11 flex-1 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground disabled:opacity-60"
              >
                {busy ? "Saving…" : submitLabel}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-11 items-center justify-center rounded-full border px-6 font-semibold text-ink"
              >
                Cancel
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
