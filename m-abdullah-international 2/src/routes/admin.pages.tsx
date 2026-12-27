import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { useAllowed } from "@/components/admin/access";
import { AdminPage, Panel } from "@/components/admin/shell";
import { adminGetPages, adminPublishPage } from "@/api/admin";
import { Label } from "@/components/ui/label";
import { NativeSelect } from "@/components/ui/native-select";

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
  const editable = useAllowed("pages", "edit");
  const dirty = text.trim() !== field.value;
  return (
    <AdminPage
      title="Page text"
      area="pages"
      intro="Change the English wording of the website, then check the other languages under Translations."
    >
      <Panel>
        <form
          method="post"
          className="space-y-6 p-5 sm:p-8"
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
                "Published. Review the translations for this revision.",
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
            <div className="mt-2">
              <NativeSelect
                id="section"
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
              </NativeSelect>
            </div>
          </div>
          <div className="space-y-2 rounded-xl bg-secondary p-5">
            <h2 className="font-sans text-xs text-muted-foreground">
              On the website now
            </h2>
            <p className="whitespace-pre-line break-words text-ink">
              {field.value}
            </p>
          </div>
          {editable && (
            <>
              <div>
                <Label htmlFor="copy">English text</Label>
                <textarea
                  id="copy"
                  required
                  maxLength={600}
                  rows={6}
                  className="mt-2 block w-full rounded-md border border-input bg-card p-4 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  value={text}
                  onChange={(e) => {
                    setDraft(e.target.value);
                    setMessage("");
                  }}
                  disabled={busy}
                />
                <p className="mt-1.5 text-xs text-muted-foreground">
                  {text.length} / 600 characters
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  disabled={busy || !dirty || !text.trim()}
                  className="h-11 rounded-full bg-primary px-6 font-semibold text-primary-foreground disabled:opacity-50"
                >
                  {busy ? "Publishing…" : "Publish text"}
                </button>
                <button
                  type="button"
                  disabled={busy || field.source === text}
                  className="h-11 rounded-full border px-5 text-sm font-semibold text-ink disabled:opacity-50"
                  onClick={() => {
                    setDraft(field.source);
                    setMessage("Original text loaded. Publish to restore it.");
                  }}
                >
                  Use the original text
                </button>
              </div>
              <p role="status" className="text-sm">
                {message}
              </p>
            </>
          )}
        </form>
      </Panel>
    </AdminPage>
  );
}
