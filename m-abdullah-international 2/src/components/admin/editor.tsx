import { useEffect, useState } from "react";

import { useEditable } from "@/components/admin/access";
import { FileField } from "@/components/admin/file-field";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect } from "@/components/ui/native-select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";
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

  // Take the person straight to the first answer that needs another look.
  useEffect(() => {
    const first = fields.find((field) => fieldErrors?.[field.name]);
    if (first) document.getElementById("field-" + first.name)?.focus();
    // Only a new set of problems should move the cursor.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fieldErrors]);

  const editable = useEditable();
  const [changed, setChanged] = useState(false);
  const set = (name: string, value: string | number | boolean) => {
    setChanged(true);
    setValues((previous) => ({ ...previous, [name]: value }));
  };
  const close = () => {
    if (changed && !confirm("Close without saving your changes?")) return;
    onClose();
  };

  return (
    <Sheet open onOpenChange={(open) => !open && !busy && close()}>
      <SheetContent
        side="right"
        {...(description ? {} : { "aria-describedby": undefined })}
        className="flex h-dvh w-full flex-col gap-0 bg-card p-0 sm:max-w-2xl"
      >
        <div className="border-b py-5 pe-16 ps-5 sm:ps-7">
          <SheetTitle className="font-display text-xl">
            {editable ? title : title.replace(/^Edit/, "View")}
          </SheetTitle>
          {description ? (
            <SheetDescription className="mt-1">{description}</SheetDescription>
          ) : null}
        </div>

        <form
          method="post"
          className="flex min-h-0 flex-1 flex-col"
          onSubmit={(event) => {
            event.preventDefault();
            onSubmit(values);
          }}
        >
          <div className="min-h-0 flex-1 overflow-y-auto px-5 py-6 sm:px-7">
            <fieldset
              disabled={!editable}
              // Somebody who may only look still has to be able to read it.
              className="min-w-0 space-y-6 [&_:disabled]:cursor-default [&_:disabled]:opacity-100"
            >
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
                          className="size-5"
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
                          {field.kind === "textarea" ||
                          field.kind === "lines" ? (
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
                            <NativeSelect
                              id={id}
                              value={String(values[field.name] ?? "")}
                              onChange={(event) =>
                                set(field.name, event.target.value)
                              }
                            >
                              <option value="">Select one</option>
                              {field.options.map((option) => (
                                <option key={option.value} value={option.value}>
                                  {option.label}
                                </option>
                              ))}
                            </NativeSelect>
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
            </fieldset>
          </div>

          <div className="border-t px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-7">
            {error ? (
              <p
                role="alert"
                className="mb-4 rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive"
              >
                {error}
              </p>
            ) : null}
            <div className="flex gap-3">
              {editable && (
                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex h-11 flex-1 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground disabled:opacity-60"
                >
                  {busy ? "Saving…" : submitLabel}
                </button>
              )}
              <button
                type="button"
                onClick={close}
                className="inline-flex h-11 items-center justify-center rounded-full border px-6 font-semibold text-ink"
              >
                {editable ? "Cancel" : "Close"}
              </button>
            </div>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  );
}
