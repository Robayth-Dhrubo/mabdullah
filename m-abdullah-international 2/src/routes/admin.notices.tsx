import { useSiteSettings } from "@/lib/use-settings";
import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useState } from "react";

import {
  Editor,
  type EditorValues,
  type FieldSpec,
} from "@/components/admin/editor";
import { NewButton, Row, RowActions, Tag } from "@/components/admin/parts";
import { toPayload } from "@/components/admin/to-payload";
import {
  AdminPage,
  EmptyState,
  Panel,
  StarterTag,
} from "@/components/admin/shell";
import { countries } from "@/lib/countries";
import type { Notice } from "@/lib/domain";
import { noticeKinds } from "@/lib/notices";
import { slugify } from "@/lib/utils";
import {
  adminDeleteNotice,
  adminGetNotices,
  adminSaveNotice,
} from "@/api/admin";

export const Route = createFileRoute("/admin/notices")({
  loader: () => adminGetNotices(),
  component: NoticesAdminPage,
});

const fields: FieldSpec[] = [
  {
    kind: "select",
    name: "kind",
    label: "Type of notice",
    required: true,
    options: noticeKinds.map((kind) => ({ value: kind, label: kind })),
  },
  { kind: "text", name: "title", label: "Title", required: true },
  {
    kind: "textarea",
    name: "body",
    label: "Notice text",
    required: true,
    rows: 6,
  },
  {
    kind: "select",
    name: "countrySlug",
    label: "Related destination",
    options: countries.map((country) => ({
      value: slugify(country.name),
      label: country.name,
    })),
  },
  {
    kind: "text",
    name: "jobSlug",
    label: "Related circular",
    hint: "The web address of the circular, if this notice is about one.",
  },
  {
    kind: "file",
    folder: "attachments",
    name: "attachmentUrl",
    label: "Attachment",
    hint: "Optional. The approved picture or PDF, up to 4 MB. Anyone can open it.",
  },
  {
    kind: "checkbox",
    name: "publish",
    label: "Publish on the chosen day, or now if blank",
    hint: "Unticked saves it without showing it on the website.",
  },
  {
    kind: "date",
    name: "publishOn",
    label: "Publication date (Dhaka)",
  },
  {
    kind: "date",
    name: "expiresAt",
    label: "Remove automatically on",
    hint: "Leave empty to keep it up until you remove it.",
  },
];

function NoticesAdminPage() {
  const notices = Route.useLoaderData();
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
  const [editing, setEditing] = useState<Notice | "new" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  const save = (values: EditorValues) => {
    setBusy(true);
    setError(null);
    setFieldErrors({});
    void adminSaveNotice({
      data: {
        ...(editing && editing !== "new" ? { id: editing.id } : {}),
        values: { ...toPayload(values), publish: values["publish"] === true },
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
      title="Notices"
      area="notices"
      intro="Interview calls, closing dates and training intakes. A notice with an expiry date removes itself."
      action={
        <NewButton onClick={() => setEditing("new")}>New notice</NewButton>
      }
    >
      {notices.length === 0 ? (
        <EmptyState
          title="No notices yet"
          body="Publish one and it appears at the top of the public notices page."
        />
      ) : (
        <Panel>
          <ul className="divide-y">
            {notices.map((notice) => (
              <Row
                key={notice.id}
                title={
                  <>
                    {notice.title} {notice.starter && <StarterTag />}
                  </>
                }
                detail={
                  <>
                    <span className="line-clamp-2">{notice.body}</span>
                    <span className="mt-1 block text-xs">
                      {notice.publishedOn}
                    </span>
                  </>
                }
                tag={<Tag>{notice.kind}</Tag>}
              >
                <RowActions
                  name={notice.title}
                  question={`Delete "${notice.title}"? This cannot be undone.`}
                  onEdit={() => setEditing(notice)}
                  onDelete={() =>
                    adminDeleteNotice({ data: { id: notice.id } })
                  }
                  onDeleted={() => void router.invalidate()}
                />
              </Row>
            ))}
          </ul>
        </Panel>
      )}

      {editing ? (
        <Editor
          title={editing === "new" ? "New notice" : "Edit notice"}
          fields={editableFields}
          initial={
            editing === "new"
              ? { kind: "Interview", publish: true }
              : {
                  kind: editing.kind,
                  title: editing.title,
                  attachmentUrl: editing.attachmentUrl ?? "",
                  body: editing.body,
                  jobSlug: editing.relatedJob?.slug ?? "",
                  publish: Boolean(editing.publishOn),
                  publishOn: editing.publishOn ?? "",
                  expiresAt: editing.expiresAt ?? "",
                  countrySlug: editing.countrySlug ?? "",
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
