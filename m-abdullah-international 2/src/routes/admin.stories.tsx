import { useSiteSettings } from "@/lib/use-settings";
import { createFileRoute, useRouter } from "@tanstack/react-router";
import { ShieldAlert } from "lucide-react";
import { useState } from "react";

import {
  Editor,
  type EditorValues,
  type FieldSpec,
} from "@/components/admin/editor";
import { NewButton, Row, RowActions, Tag } from "@/components/admin/parts";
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
    hint: "Whatever the candidate agreed to. A first name only is fine.",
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
      .catch(() => setError("That could not be saved. Please try again."))
      .finally(() => setBusy(false));
  };

  return (
    <AdminPage
      title="Success stories"
      area="stories"
      intro="Accounts from candidates who went abroad through us."
      action={
        <NewButton onClick={() => setEditing("new")}>New story</NewButton>
      }
    >
      <div className="mb-6 flex items-start gap-4 rounded-2xl bg-gold/15 p-5">
        <ShieldAlert
          className="mt-0.5 h-5 w-5 shrink-0 text-gold"
          strokeWidth={1.75}
        />
        <p className="text-sm leading-relaxed text-ink">
          Publish only a candidate's own words, with their written permission. A
          story with no consent recorded cannot be published.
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
              <Row
                key={story.id}
                title={story.name}
                detail={[story.occupation, story.country]
                  .filter(Boolean)
                  .join(" · ")}
                tag={
                  story.published ? (
                    <Tag tone="good">Published</Tag>
                  ) : story.consentRecorded ? (
                    <Tag>Ready</Tag>
                  ) : (
                    <Tag tone="warn">No consent on file</Tag>
                  )
                }
              >
                <RowActions
                  name={story.name}
                  question={`Delete the story from ${story.name}? This cannot be undone.`}
                  onEdit={() => setEditing(story)}
                  onDelete={() => adminDeleteStory({ data: { id: story.id } })}
                  onDeleted={() => void router.invalidate()}
                />
              </Row>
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
          onClose={() => {
            setEditing(null);
            setError(null);
            setFieldErrors({});
          }}
        />
      ) : null}
    </AdminPage>
  );
}
