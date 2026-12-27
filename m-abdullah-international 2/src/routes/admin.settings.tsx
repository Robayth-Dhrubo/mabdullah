import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useState } from "react";

import { useAllowed } from "@/components/admin/access";
import { AdminPage, Panel } from "@/components/admin/shell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { pendingDetails } from "@/lib/contact";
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
  const editable = useAllowed("settings", "edit");
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  return (
    <AdminPage
      title="Contact details"
      area="settings"
      intro="Shown on the public contact page and in the footer."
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
            <div className="flex items-center gap-4 border-t pt-6">
              <button
                type="submit"
                disabled={busy}
                className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-8 font-semibold text-primary-foreground disabled:opacity-60"
              >
                {busy ? "Saving…" : "Save"}
              </button>
              {message ? (
                <p className="text-sm text-primary">{message}</p>
              ) : null}
            </div>
          )}
        </form>
      </Panel>

      <div className="mt-8 rounded-2xl border bg-card p-5 sm:p-7">
        <h2 className="font-display text-base font-semibold text-ink">
          Still to confirm with the office
        </h2>
        <ul className="mt-4 space-y-2">
          {pendingDetails.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 text-sm text-muted-foreground"
            >
              <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </AdminPage>
  );
}
