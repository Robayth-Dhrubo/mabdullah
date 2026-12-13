import { useSiteSettings } from "@/lib/use-settings";
import { createFileRoute, useRouter } from "@tanstack/react-router";
import { Pencil, Plus, ShieldAlert, Trash2 } from "lucide-react";
import { useState } from "react";

import {
  Editor,
  type EditorValues,
  type FieldSpec,
} from "@/components/admin/editor";
import { toPayload } from "@/components/admin/to-payload";
import { AdminPage, EmptyState, Panel } from "@/components/admin/shell";
import { countries } from "@/lib/countries";
import { slugify } from "@/lib/utils";
import {
  adminDeleteStory,
  adminGetStories,
  adminSaveStory,
  type AdminStory,
} from "@/api/admin";

export const Route = createFileRoute("/admin/stories")({
  loader: () => adminGetStories(),
  component: StoriesAdminPage,
});

const fields: FieldSpec[] = [
  {
    kind: "text",
    name: "displayName",
    label: "Name to display",
    required: true,
    hint: "Whatever the candidate agreed to — a first name only is fine.",
  },
  {
    kind: "select",
    name: "countrySlug",
    label: "Destination",
    options: countries.map((country) => ({
      value: slugify(country.name),
      label: country.name,
    })),
  },
  {
    kind: "text",
    name: "mediaUrl",
    label: "Approved photo or video link",
    hint: "Optional HTTPS link covered by written consent.",
  },
  { kind: "text", name: "occupation", label: "Occupation" },
  {
    kind: "textarea",
    name: "story",
    label: "Their experience, in their own words",
    required: true,
    rows: 6,
  },
  {
    kind: "checkbox",
    name: "consentRecorded",
    label: "Written consent is on file",
    hint: "Tick only when you hold their permission to publish their name, words and photograph.",
  },
  {
    kind: "text",
    name: "consentNote",
    label: "Where the consent is recorded",
    hint: "For example: signed form dated 3 March, held in the office file.",
  },
  {
    kind: "checkbox",
    name: "published",
    label: "Show on the success stories page",
    hint: "Refused unless consent is recorded.",
  },
];

function StoriesAdminPage() {
  const stories = Route.useLoaderData();
  const { destinations, trades } = useSiteSettings();
  const editableFields = fields.map((field) =>
    field.kind === "select" &&
    (field.name === "countrySlug" || field.name === "categorySlug")
      ? {
          ...field,
          options: (field.name === "categorySlug"
            ? trades
            : destinations.filter((c) => !c.isTarget)
          ).map((c) => ({ value: c.slug, label: c.name })),
        }
      : field,
  );
  const router = useRouter();
  const [editing, setEditing] = useState<AdminStory | "new" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  const save = (values: EditorValues) => {
    setBusy(true);
    setError(null);
    setFieldErrors({});
    void adminSaveStory({
      data: {
        ...(editing && editing !== "new" ? { id: editing.id } : {}),
        values: {
          ...toPayload(values),
          occupation: String(values["occupation"] ?? ""),
          consentRecorded: values["consentRecorded"] === true,
          published: values["published"] === true,
        },
      },
    })
      .then((result) => {
        if (result.ok) {
          setEditing(null);
          void router.invalidate();
        } else {
          setError(result.message);
          setFieldErrors(result.fieldErrors ?? {});
        }
      })
      .finally(() => setBusy(false));
  };

  return (
    <AdminPage
      title="Success stories"
      intro="Accounts from candidates who went abroad through us."
      action={
        <button
          type="button"
          onClick={() => setEditing("new")}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 font-semibold text-primary-foreground"
        >
          <Plus className="h-4 w-4" /> New story
        </button>
      }
    >
      <div className="mb-6 flex items-start gap-4 rounded-2xl border border-gold/40 bg-gold/10 p-6">
        <ShieldAlert
          className="mt-0.5 h-5 w-5 shrink-0 text-gold"
          strokeWidth={1.75}
        />
        <p className="text-sm leading-relaxed text-ink">
          Never write a story on a candidate's behalf, and never publish one
          without their written permission. The form refuses to publish a story
          with no consent recorded, and so does the database — but the judgment
          is yours before either of them sees it.
        </p>
      </div>

      {stories.length === 0 ? (
        <EmptyState
          title="No stories yet"
          body="The public page explains that it is waiting on real, consented accounts rather than showing invented ones."
        />
      ) : (
        <Panel>
          <ul className="divide-y">
            {stories.map((story) => (
              <li
                key={story.id}
                className="flex flex-wrap items-center justify-between gap-4 px-6 py-5"
              >
                <div className="min-w-0">
                  <p className="font-display text-base font-semibold text-ink">
                    {story.name}
                  </p>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {[story.occupation, story.country]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      story.published
                        ? "bg-brand/15 text-ink"
                        : story.consentRecorded
                          ? "bg-secondary text-primary"
                          : "bg-gold/20 text-ink"
                    }`}
                  >
                    {story.published
                      ? "Published"
                      : story.consentRecorded
                        ? "Ready"
                        : "No consent on file"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setEditing(story)}
                    aria-label={`Edit ${story.name}`}
                    className="rounded-full p-2 text-muted-foreground hover:bg-secondary"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!confirm(`Delete the story from ${story.name}?`))
                        return;
                      void adminDeleteStory({ data: { id: story.id } }).then(
                        () => router.invalidate(),
                      );
                    }}
                    aria-label={`Delete ${story.name}`}
                    className="rounded-full p-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      )}

      {editing ? (
        <Editor
          title={editing === "new" ? "New success story" : "Edit story"}
          fields={editableFields}
          initial={
            editing === "new"
              ? {}
              : {
                  displayName: editing.name,
                  mediaUrl: editing.mediaUrl ?? "",
                  countrySlug: editing.countrySlug ?? "",
                  consentNote: editing.consentNote ?? "",
                  occupation: editing.occupation,
                  story: editing.story,
                  consentRecorded: editing.consentRecorded,
                  published: editing.published,
                }
          }
          error={error}
          fieldErrors={fieldErrors}
          busy={busy}
          onSubmit={save}
          onClose={() => setEditing(null)}
        />
      ) : null}
    </AdminPage>
  );
}
