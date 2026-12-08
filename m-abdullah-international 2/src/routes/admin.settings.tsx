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
            void adminSaveSettings({ data: values })
              .then((result) => {
                setMessage(result.ok ? "Saved." : result.message);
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
          Still marked as unconfirmed on the public site
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          Each of these is shown to visitors as pending. Filling it in above
          removes the caveat from the contact page.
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
