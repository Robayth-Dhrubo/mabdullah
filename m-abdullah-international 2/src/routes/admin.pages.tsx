import { createFileRoute, useBlocker, useRouter } from "@tanstack/react-router";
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
  const [query, setQuery] = useState("");
  const [id, setId] = useState(fields[0]!.id);
  const [draft, setDraft] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const field = fields.find((f) => f.id === id)!;
  const text = draft ?? field.value;
  const router = useRouter();
  const editable = useAllowed("pages", "edit");
  const dirty = text.trim() !== field.value;
  useBlocker({
    disabled: !dirty,
    shouldBlockFn: () =>
      busy || !confirm("Leave without publishing your changes?"),
  });
  const results = fields.filter((f) =>
    [f.label, f.value, f.source]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  const pick = (next: string) => {
    if (dirty && !confirm("Discard the unsaved text in this section?")) return;
    setId(next);
    setDraft(null);
    setMessage("");
    setQuery("");
  };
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
            <Label htmlFor="find-copy">Find a section by page or wording</Label>
            <input
              type="search"
              id="find-copy"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  if (results.length === 1) pick(results[0]!.id);
                }
              }}
              disabled={busy}
              placeholder="Search published text, steps or FAQs"
              className="mt-2 h-11 w-full rounded-md border px-3 md:text-sm"
            />
            {query && (
              <div className="mt-2 max-h-60 divide-y overflow-y-auto rounded-lg border">
                {results.length ? (
                  results.map((f) => (
                    <button
                      key={f.id}
                      disabled={busy}
                      type="button"
                      onClick={() => pick(f.id)}
                      className="block w-full px-3 py-3 text-start text-sm hover:bg-secondary"
                    >
                      <strong>{f.label}</strong>
                      <span className="block truncate text-muted-foreground">
                        {f.value}
                      </span>
                    </button>
                  ))
                ) : (
                  <p className="p-3 text-sm">No sections match this text.</p>
                )}
              </div>
            )}
          </div>
          <div>
            <Label htmlFor="section">Page and section</Label>
            <div className="mt-2">
              <NativeSelect
                id="section"
                value={id}
                disabled={busy}
                onChange={(e) => pick(e.target.value)}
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
