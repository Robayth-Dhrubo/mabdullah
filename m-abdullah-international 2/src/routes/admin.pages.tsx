import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { AdminPage, Panel } from "@/components/admin/shell";
import { adminGetPages, adminPublishPage } from "@/api/admin";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/admin/pages")({
  loader: () => adminGetPages(),
  component: Pages,
});

function Pages() {
  const fields = Route.useLoaderData();
  const [id, setId] = useState(fields[0]!.id);
  const [draft, setDraft] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const field = fields.find((f) => f.id === id)!;
  const text = draft ?? field.value;
  const router = useRouter();
  const dirty = text.trim() !== field.value;
  return (
    <AdminPage
      title="Page content"
      intro="Edit the English text on the public website. Each change goes live when you publish. Review the Bangla and Arabic versions in Translations after each update."
    >
      <Panel>
        <form
          method="post"
          className="space-y-6 p-6 sm:p-8"
          onSubmit={async (e) => {
            e.preventDefault();
            if (!dirty || busy || !text.trim()) return;
            setBusy(true);
            setMessage("");
            try {
              const result = await adminPublishPage({
                data: { id, value: text },
              });
              if (!result.ok) {
                setMessage(result.fieldErrors?.["value"] || result.message);
                return;
              }
              await router.invalidate();
              setDraft(null);
              setMessage(
                "Published. Check both translations for this paragraph.",
              );
            } catch {
              setMessage(
                "Could not confirm the update. Reload to check the public text.",
              );
            } finally {
              setBusy(false);
            }
          }}
        >
          <div>
            <Label htmlFor="section">Page and section</Label>
            <select
              id="section"
              className="mt-2 block min-w-0 w-full rounded-md border bg-background p-3 text-sm"
              value={id}
              disabled={busy}
              onChange={(e) => {
                if (
                  dirty &&
                  !confirm("Discard the unsaved text in this section?")
                )
                  return;
                setId(e.target.value);
                setDraft(null);
                setMessage("");
              }}
            >
              {fields.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.label}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-2 rounded-xl bg-secondary p-5">
            <h2 className="text-sm font-semibold">Currently published</h2>
            <p className="break-words text-ink">{field.value}</p>
          </div>
          <div>
            <Label htmlFor="copy">English text</Label>
            <textarea
              id="copy"
              required
              maxLength={600}
              rows={6}
              className="mt-2 block w-full rounded-md border p-4"
              value={text}
              onChange={(e) => {
                setDraft(e.target.value);
                setMessage("");
              }}
              disabled={busy}
            />
            <p className="mt-2 text-sm text-muted-foreground">
              {text.length} / 600 characters
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              disabled={busy || !dirty || !text.trim()}
              className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground disabled:opacity-50"
            >
              {busy ? "Publishing…" : "Publish text"}
            </button>
            <button
              type="button"
              disabled={busy || field.source === text}
              className="text-sm underline disabled:opacity-50"
              onClick={() => {
                setDraft(field.source);
                setMessage("Original text loaded. Publish to restore it.");
              }}
            >
              Load original text
            </button>
          </div>
          <p role="status" className="text-sm">
            {message}
          </p>
        </form>
      </Panel>
    </AdminPage>
  );
}
