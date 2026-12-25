import { createFileRoute, useRouter } from "@tanstack/react-router";
import { ImageIcon, Trash2, Upload } from "lucide-react";
import { useState } from "react";

import { PictureWordsEditor } from "@/components/admin/file-field";
import { AdminPage, EmptyState, Panel } from "@/components/admin/shell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { MediaCategory } from "@/lib/domain";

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
  const [editing, setEditing] = useState<(typeof assets)[number] | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  return (
    <AdminPage
      title="Photographs and video"
      intro="What appears in the public gallery. Nobody should appear in a photograph here without having agreed to it. That applies to staff, trainees and candidates alike."
    >
      <Panel>
        <form
          method="post"
          key={editing?.id ?? "new"}
          id="media-form"
          className="space-y-6 p-8"
          onSubmit={(event) => {
            event.preventDefault();
            const target = event.currentTarget;
            const form = new FormData(target);
            if (editing) form.set("id", editing.id);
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
                setMessage(
                  result.ok
                    ? "Saved."
                    : Object.values(result.fieldErrors ?? {})[0] ||
                        result.message,
                );
                if (result.ok) {
                  target.reset();
                  setEditing(null);
                  void router.invalidate();
                }
              })
              .catch(() =>
                setMessage(
                  "Could not confirm the upload. Check the gallery before retrying.",
                ),
              )
              .finally(() => setBusy(false));
          }}
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <Label htmlFor="file">
                {editing
                  ? "Replacement image (optional)"
                  : "Photo or video cover"}
              </Label>
              <Input
                id="file"
                name="file"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                required={!editing}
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
                defaultValue={editing?.category ?? "office"}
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
            <Input
              id="alt"
              name="alt"
              defaultValue={editing?.alt}
              required
              maxLength={300}
              className="mt-2"
            />
            <p className="mt-1.5 text-xs text-muted-foreground">
              Read aloud to visitors who cannot see the image, so describe it
              plainly: "Trainees welding in the centre workshop".
            </p>
          </div>

          <div>
            <Label htmlFor="caption">Caption</Label>
            <Input
              id="caption"
              name="caption"
              defaultValue={editing?.caption}
              maxLength={600}
              className="mt-2"
            />
          </div>

          {editing && <PictureWordsEditor key={editing.id} url={editing.url} />}

          <div>
            <Label htmlFor="videoUrl">Approved video link (optional)</Label>
            <Input
              id="videoUrl"
              type="url"
              name="videoUrl"
              defaultValue={editing?.videoUrl}
              maxLength={500}
              placeholder="https://"
              className="mt-2"
            />
            <p className="mt-2 text-xs text-muted-foreground">
              This opens the video on its host. Upload only media cleared for
              public use. Hiding an item removes it from the gallery, but its
              image URL remains public.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <input
              id="published"
              name="published"
              type="checkbox"
              defaultChecked={editing?.published ?? true}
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
              <Upload className="h-4 w-4" />{" "}
              {busy ? "Saving…" : editing ? "Save changes" : "Upload"}
            </button>
            {editing && (
              <button
                type="button"
                disabled={busy}
                onClick={() => {
                  setEditing(null);
                  setMessage(null);
                }}
              >
                Cancel
              </button>
            )}
            {message ? (
              <p role="status" className="text-sm text-primary">
                {message}
              </p>
            ) : null}
          </div>
        </form>
      </Panel>

      <div className="mt-10">
        {assets.length === 0 ? (
          <EmptyState
            title="Nothing uploaded yet"
            body="Approved photos and linked videos will appear here."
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
                      disabled={busy}
                      className="text-sm font-semibold text-primary"
                      onClick={() => {
                        setEditing(asset);
                        setMessage(null);
                        document
                          .getElementById("media-form")
                          ?.scrollIntoView({ block: "start" });
                      }}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (
                          !confirm(
                            "Remove this entry from the gallery? The image file will remain in public storage.",
                          )
                        )
                          return;
                        void adminDeleteMedia({ data: { id: asset.id } }).then(
                          (result) => {
                            if (!result.ok) {
                              setMessage(result.message);
                              return;
                            }
                            if (editing?.id === asset.id) setEditing(null);
                            void router.invalidate();
                          },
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
    </AdminPage>
  );
}
