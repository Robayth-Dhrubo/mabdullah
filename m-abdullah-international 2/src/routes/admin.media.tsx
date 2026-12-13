import { createFileRoute, useRouter } from "@tanstack/react-router";
import { ImageIcon, Trash2, Upload } from "lucide-react";
import { useState } from "react";

import { AdminPage, EmptyState, Panel } from "@/components/admin/shell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { MediaCategory } from "@/lib/domain";
import { awaitedMedia } from "@/lib/media";
import { adminDeleteMedia, adminGetMedia, adminSaveMedia } from "@/api/admin";

export const Route = createFileRoute("/admin/media")({
  loader: () => adminGetMedia(),
  component: MediaAdminPage,
});

const categories: { value: MediaCategory; label: string }[] = [
  { value: "office", label: "Office and company" },
  { value: "management", label: "Management team" },
  { value: "recruitment", label: "Recruitment activities" },
  { value: "training_centre", label: "Training centre" },
  { value: "training_session", label: "Training sessions" },
  { value: "events", label: "Company events" },
  { value: "success", label: "Candidate success stories" },
];

function MediaAdminPage() {
  const assets = Route.useLoaderData();
  const router = useRouter();
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  return (
    <AdminPage
      title="Photographs and video"
      intro="What appears in the public gallery. Nobody should appear in a photograph here without having agreed to it — that applies to staff, trainees and candidates alike."
    >
      <Panel>
        <form
          className="space-y-6 p-8"
          onSubmit={(event) => {
            event.preventDefault();
            const form = new FormData(event.currentTarget);
            const selected = form.get("file");
            if (selected instanceof File && selected.size > 4 * 1024 * 1024) {
              setMessage("Choose an image up to 4 MB.");
              return;
            }
            form.set(
              "published",
              form.get("published") === "on" ? "true" : "false",
            );
            setBusy(true);
            setMessage(null);
            void adminSaveMedia({ data: form })
              .then((result) => {
                setMessage(result.ok ? "Uploaded." : result.message);
                if (result.ok) {
                  event.currentTarget?.reset();
                  void router.invalidate();
                }
              })
              .finally(() => setBusy(false));
          }}
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <Label htmlFor="file">Image</Label>
              <Input
                id="file"
                name="file"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                required
                className="mt-2 cursor-pointer file:mr-4 file:rounded-full file:border-0 file:bg-secondary file:px-4 file:py-1.5 file:text-sm file:font-semibold file:text-primary"
              />
              <p className="mt-1.5 text-xs text-muted-foreground">
                Up to 4 MB. Use the original file, not a screenshot of it.
              </p>
            </div>
            <div>
              <Label htmlFor="category">Category</Label>
              <select
                id="category"
                name="category"
                className="mt-2 h-10 w-full rounded-md border border-input bg-background px-3 text-sm text-ink"
              >
                {categories.map((category) => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <Label htmlFor="alt">What the photograph shows</Label>
            <Input id="alt" name="alt" required className="mt-2" />
            <p className="mt-1.5 text-xs text-muted-foreground">
              Read aloud to visitors who cannot see the image, so describe it
              plainly: "Trainees welding in the centre workshop".
            </p>
          </div>

          <div>
            <Label htmlFor="caption">Caption</Label>
            <Input id="caption" name="caption" className="mt-2" />
          </div>

          <div className="flex items-center gap-3">
            <input
              id="published"
              name="published"
              type="checkbox"
              defaultChecked
              className="h-4 w-4 rounded border-input"
            />
            <Label htmlFor="published">Show in the public gallery</Label>
          </div>

          <div className="flex items-center gap-4 border-t pt-6">
            <button
              type="submit"
              disabled={busy}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-7 font-semibold text-primary-foreground disabled:opacity-60"
            >
              <Upload className="h-4 w-4" /> {busy ? "Uploading…" : "Upload"}
            </button>
            {message ? <p className="text-sm text-primary">{message}</p> : null}
          </div>
        </form>
      </Panel>

      <div className="mt-10">
        {assets.length === 0 ? (
          <EmptyState
            title="Nothing uploaded yet"
            body="The gallery shows a placeholder for each category until the first photographs arrive."
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {assets.map((asset) => (
              <article
                key={asset.id}
                className="overflow-hidden rounded-2xl border bg-card"
              >
                {asset.url ? (
                  <img
                    src={asset.url}
                    alt={asset.alt}
                    className="aspect-[4/3] w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[4/3] items-center justify-center bg-secondary">
                    <ImageIcon
                      className="h-7 w-7 text-muted-foreground/60"
                      strokeWidth={1.5}
                    />
                  </div>
                )}
                <div className="p-5">
                  <p className="text-sm font-medium text-ink">{asset.alt}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        asset.published
                          ? "bg-brand/15 text-ink"
                          : "bg-secondary text-muted-foreground"
                      }`}
                    >
                      {asset.published ? "Published" : "Hidden"}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        if (!confirm("Delete this photograph?")) return;
                        void adminDeleteMedia({ data: { id: asset.id } }).then(
                          () => router.invalidate(),
                        );
                      }}
                      aria-label="Delete photograph"
                      className="rounded-full p-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <div className="mt-8 rounded-2xl border bg-card p-7">
        <p className="font-display text-base font-semibold text-ink">
          Still to be supplied by the company
        </p>
        <ul className="mt-4 space-y-2">
          {awaitedMedia.map((item) => (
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
