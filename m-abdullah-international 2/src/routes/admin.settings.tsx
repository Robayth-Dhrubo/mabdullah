import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useState } from "react";

import { useAllowed } from "@/components/admin/access";
import { AdminPage, Panel } from "@/components/admin/shell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { officeDirectory } from "@/lib/contact";
import { adminGetSettings, adminSaveSettings } from "@/api/admin";

export const Route = createFileRoute("/admin/settings")({
  loader: () => adminGetSettings(),
  component: SettingsAdminPage,
});

const fields = [
  {
    name: "whatsapp",
    label: "WhatsApp number",
    hint: "With the country code, such as +880.",
  },
  { name: "openingHours", label: "Opening hours" },
  { name: "mapsMain", label: "Google Maps link, Fakirapool office" },
  { name: "mapsSecond", label: "Google Maps link, Purana Paltan office" },
  { name: "facebook", label: "Facebook page" },
  { name: "instagram", label: "Instagram page" },
  { name: "linkedin", label: "LinkedIn page" },
  { name: "youtube", label: "YouTube channel" },
] as const;

function SettingsAdminPage() {
  const settings = Route.useLoaderData();
  const router = useRouter();
  const directory = officeDirectory(settings);
  const contacts = [
    {
      key: "phones",
      title: "Public phone numbers",
      type: "tel",
      lines: directory.phones.map((p) => ({ label: p.place, value: p.number })),
    },
    {
      key: "emails",
      title: "Public email addresses",
      type: "email",
      lines: directory.emails.map((e) => ({
        label: e.label,
        value: e.address,
      })),
    },
    {
      key: "addresses",
      title: "Office addresses",
      type: "text",
      lines: directory.offices.map((o) => ({
        label: o.label,
        value: o.address,
      })),
    },
  ];
  const editable = useAllowed("settings", "edit");
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  return (
    <AdminPage
      title="Contact details"
      area="settings"
      intro="Update the website’s public contact details. The first phone number is at the top of every page and behind every call button."
    >
      <Panel>
        <form
          method="post"
          className="space-y-6 p-5 sm:p-8"
          onSubmit={(event) => {
            event.preventDefault();
            const form = new FormData(event.currentTarget);
            const values = Object.fromEntries(
              fields.map((field) => [
                field.name,
                String(form.get(field.name) ?? ""),
              ]),
            );
            setBusy(true);
            setMessage(null);
            void adminSaveSettings({
              data: {
                ...values,
                directory: Object.fromEntries(
                  contacts.map((group) => [
                    group.key,
                    group.lines.map((_, i) =>
                      String(form.get(group.key + i) ?? ""),
                    ),
                  ]),
                ),
                retention: String(form.get("retention") ?? ""),
                retentionDays: Number(form.get("retentionDays")) || undefined,
                intakeApproved: form.has("intakeApproved"),
              },
            })
              .then((result) => {
                setMessage(
                  result.ok
                    ? "Saved."
                    : Object.entries(result.fieldErrors ?? {})
                        .map(([k, v]) => k + ": " + v)
                        .join(", ") || result.message,
                );
                if (result.ok) void router.invalidate();
              })
              .catch(() =>
                setMessage("That could not be saved. Please try again."),
              )
              .finally(() => setBusy(false));
          }}
        >
          {contacts.map(({ key, title, lines, type }) => (
            <fieldset key={key} className="min-w-0 space-y-4">
              <legend className="font-display text-xl font-semibold">
                {title}
              </legend>
              <div
                className={
                  "grid gap-4 " + (key === "addresses" ? "" : "sm:grid-cols-2")
                }
              >
                {lines.map(({ label, value }, i) => (
                  <div key={key + i} className="min-w-0">
                    <Label htmlFor={key + i}>
                      {label}
                      {lines.filter((l) => l.label === label).length > 1
                        ? " " +
                          (1 +
                            lines.slice(0, i).filter((l) => l.label === label)
                              .length)
                        : ""}
                    </Label>
                    <Input
                      className="mt-2"
                      id={key + i}
                      name={key + i}
                      type={type}
                      readOnly={!editable}
                      defaultValue={value}
                      required
                      maxLength={
                        type === "tel" ? 32 : type === "email" ? 254 : 350
                      }
                    />
                  </div>
                ))}
              </div>
            </fieldset>
          ))}
          <h2 className="border-t pt-5 font-display text-xl font-semibold">
            Hours, maps and social links
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {fields.map((field) => (
              <div key={field.name}>
                <Label htmlFor={field.name}>{field.label}</Label>
                <Input
                  id={field.name}
                  name={field.name}
                  readOnly={!editable}
                  defaultValue={settings[field.name] ?? ""}
                  className="mt-2"
                />
                {"hint" in field && field.hint ? (
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    {field.hint}
                  </p>
                ) : null}
              </div>
            ))}
          </div>

          {settings.canApprove && (
            <fieldset className="space-y-6 border-t pt-6">
              <legend className="float-start mb-6 w-full font-display text-xl font-semibold text-ink">
                Applications and enquiries
              </legend>
              <div className="clear-both">
                <Label htmlFor="retention">
                  How long CVs and enquiries are kept
                </Label>
                <Textarea
                  name="retention"
                  id="retention"
                  maxLength={600}
                  rows={4}
                  className="mt-2"
                  placeholder="How long they are kept, and what happens then."
                  defaultValue={settings.retention ?? ""}
                />
                <p className="mt-1.5 text-xs text-muted-foreground">
                  Candidates read these words in the{" "}
                  <a href="/privacy" target="_blank" className="underline">
                    privacy notice
                  </a>
                  .
                </p>
              </div>
              <div>
                <Label htmlFor="retentionDays">
                  Remind staff to review records after this many days
                </Label>
                <Input
                  id="retentionDays"
                  name="retentionDays"
                  type="number"
                  min={1}
                  max={3650}
                  defaultValue={settings.retentionDays ?? ""}
                  className="mt-2 sm:max-w-40"
                />
                <p className="mt-1.5 text-xs text-muted-foreground">
                  Nothing is deleted automatically.
                </p>
              </div>
              <label className="flex items-start gap-3 rounded-xl bg-secondary p-5 text-sm font-medium text-ink">
                <input
                  type="checkbox"
                  name="intakeApproved"
                  className="size-5 shrink-0 accent-primary"
                  defaultChecked={settings.intakeApproved ?? false}
                />
                Open the online forms. The company has approved the privacy
                notice and how long records are kept.
              </label>
            </fieldset>
          )}
          {editable && (
            <div className="sticky bottom-0 flex flex-wrap items-center gap-3 border-t bg-card py-3">
              <button
                type="submit"
                disabled={busy}
                className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-8 font-semibold text-primary-foreground disabled:opacity-60"
              >
                {busy ? "Saving…" : "Save"}
              </button>
              {message ? (
                <p
                  role="status"
                  className="min-w-0 flex-1 text-sm text-primary"
                >
                  {message}
                </p>
              ) : null}
            </div>
          )}
        </form>
      </Panel>
    </AdminPage>
  );
}
