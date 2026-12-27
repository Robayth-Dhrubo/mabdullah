import { createFileRoute, useRouter } from "@tanstack/react-router";
import { ImageIcon, Upload } from "lucide-react";
import { useState } from "react";

import { useAllowed } from "@/components/admin/access";
import { PictureWordsEditor } from "@/components/admin/file-field";
import { RowActions, Tag } from "@/components/admin/parts";
import { AdminPage, EmptyState, Panel } from "@/components/admin/shell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect } from "@/components/ui/native-select";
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
  const editable = useAllowed("media", "edit");
  const [editing, setEditing] = useState<(typeof assets)[number] | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  return (
    <AdminPage
      title="Photos and video"
      area="media"
      intro="The public gallery. Everybody in a photo must have agreed to appear."
    >
      {editable && (
        <Panel>
          <form
            method="post"
            key={editing?.id ?? "new"}
            id="media-form"
            className="scroll-mt-24 space-y-6 p-5 sm:p-8"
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
                  className="mt-2 cursor-pointer py-[0.3125rem] ps-1.5 text-sm leading-8 text-muted-foreground file:me-3 file:h-8 file:cursor-pointer file:rounded file:bg-secondary file:px-3 file:font-semibold file:text-primary"
                />
                <p className="mt-1.5 text-xs text-muted-foreground">
                  Up to 4 MB. Use the original file, not a screenshot of it.
                </p>
              </div>
              <div>
                <Label htmlFor="category">Category</Label>
                <div className="mt-2">
                  <NativeSelect
                    id="category"
                    name="category"
                    defaultValue={editing?.category ?? "office"}
                  >
                    {categories.map((category) => (
                      <option key={category.value} value={category.value}>
                        {category.label}
                      </option>
                    ))}
                  </NativeSelect>
                </div>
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
                Read aloud to visitors who cannot see it. For example: Trainees
                welding in the centre workshop.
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

            {editing && (
              <PictureWordsEditor key={editing.id} url={editing.url} />
            )}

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
                The video opens on its own website, such as YouTube.
              </p>
            </div>
            <div className="flex min-h-11 items-center gap-3">
              <input
                id="published"
                name="published"
                type="checkbox"
                defaultChecked={editing?.published ?? true}
                className="size-5 shrink-0 accent-primary"
              />
              <Label htmlFor="published">Show in the public gallery</Label>
            </div>

            <div className="flex flex-wrap items-center gap-4 border-t pt-6">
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
                  className="h-11 rounded-full border px-5 font-semibold text-ink"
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
      )}

      <div className={editable ? "mt-10" : ""}>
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
                    <Tag tone={asset.published ? "good" : "quiet"}>
                      {asset.published ? "Published" : "Hidden"}
                    </Tag>
                    {editable && (
                      <div className="-me-3">
                        <RowActions
                          name={asset.alt}
                          question="Remove this entry from the gallery? The image file stays in public storage."
                          onEdit={() => {
                            setEditing(asset);
                            setMessage(null);
                            document
                              .getElementById("media-form")
                              ?.scrollIntoView({ block: "start" });
                          }}
                          onDelete={() =>
                            adminDeleteMedia({ data: { id: asset.id } })
                          }
                          onDeleted={() => {
                            if (editing?.id === asset.id) setEditing(null);
                            void router.invalidate();
                          }}
                        />
                      </div>
                    )}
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
