import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useState } from "react";

import { AdminPage, Panel } from "@/components/admin/shell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
    hint: "Once set, the WhatsApp buttons across the site start working.",
  },
  { name: "openingHours", label: "Opening hours" },
  { name: "mapsMain", label: "Google Maps link — Fakirapool office" },
  { name: "mapsSecond", label: "Google Maps link — Purana Paltan office" },
  { name: "facebook", label: "Facebook page" },
  { name: "linkedin", label: "LinkedIn page" },
  { name: "youtube", label: "YouTube channel" },
] as const;

function SettingsAdminPage() {
  const settings = Route.useLoaderData();
  const router = useRouter();
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  return (
    <AdminPage
      title="Contact details"
      intro="The details the office can change without a developer. Everything here appears on the public contact page."
    >
      <Panel>
        <form
          method="post"
          className="space-y-6 p-8"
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
                        .map(([k, v]) => k + " — " + v)
                        .join(", ") || result.message,
                );
                if (result.ok) void router.invalidate();
              })
              .finally(() => setBusy(false));
          }}
        >
          {fields.map((field) => (
            <div key={field.name}>
              <Label htmlFor={field.name}>{field.label}</Label>
              <Input
                id={field.name}
                name={field.name}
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

          {settings.canApprove && (
            <fieldset className="space-y-4 rounded-xl border p-5">
              <legend className="font-semibold">
                Applications and enquiries
              </legend>
              <Label htmlFor="retention">
                Company-approved retention terms for CVs and enquiries
              </Label>
              <textarea
                name="retention"
                id="retention"
                maxLength={600}
                className="w-full rounded-lg border p-3"
                placeholder="How long CVs and enquiries are kept, and what happens then. Candidates see this wording in the privacy notice."
                defaultValue={settings.retention ?? ""}
              />
              <Label htmlFor="retentionDays">
                Flag records for removal after this many days
              </Label>
              <Input
                id="retentionDays"
                name="retentionDays"
                type="number"
                min={1}
                max={3650}
                defaultValue={settings.retentionDays ?? ""}
              />
              <p className="text-sm">
                Review the{" "}
                <a href="/privacy" target="_blank" className="underline">
                  privacy notice
                </a>{" "}
                and agree on a review schedule before opening intake. Nothing is
                deleted automatically: staff remove flagged records from
                Applications and Enquiries.
              </p>
              <label className="flex items-start gap-3">
                <input
                  type="checkbox"
                  name="intakeApproved"
                  defaultChecked={settings.intakeApproved ?? false}
                />
                The company has approved the notice and retention terms. Enable
                public forms.
              </label>
            </fieldset>
          )}
          <div className="flex items-center gap-4 border-t pt-6">
            <button
              type="submit"
              disabled={busy}
              className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-8 font-semibold text-primary-foreground disabled:opacity-60"
            >
              {busy ? "Saving…" : "Save"}
            </button>
            {message ? <p className="text-sm text-primary">{message}</p> : null}
          </div>
        </form>
      </Panel>

      <div className="mt-8 rounded-2xl border bg-card p-7">
        <p className="font-display text-base font-semibold text-ink">
          Contact details to verify
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          Publish only verified contact information. Leave unavailable details
          blank.
        </p>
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
