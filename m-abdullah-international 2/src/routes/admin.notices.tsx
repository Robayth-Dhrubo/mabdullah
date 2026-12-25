import { useSiteSettings } from "@/lib/use-settings";
import { createFileRoute, useRouter } from "@tanstack/react-router";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";

import {
  Editor,
  type EditorValues,
  type FieldSpec,
} from "@/components/admin/editor";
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
      .finally(() => setBusy(false));
  };

  return (
    <AdminPage
      title="Notices"
      intro="Interview calls, closing dates, training intakes and anything candidates need to act on. Give a notice an expiry date and it removes itself."
      action={
        <button
          type="button"
          onClick={() => setEditing("new")}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 font-semibold text-primary-foreground"
        >
          <Plus className="h-4 w-4" /> New notice
        </button>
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
              <li key={notice.id} className="flex gap-4 px-6 py-5">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">
                      {notice.kind}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {notice.publishedOn}
                    </span>
                  </div>
                  <p className="mt-2 font-display text-base font-semibold text-ink">
                    {notice.title} {notice.starter && <StarterTag />}
                  </p>
                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                    {notice.body}
                  </p>
                </div>
                <div className="flex shrink-0 items-start gap-2">
                  <button
                    type="button"
                    onClick={() => setEditing(notice)}
                    aria-label={`Edit ${notice.title}`}
                    className="rounded-full p-2 text-muted-foreground hover:bg-secondary"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!confirm(`Delete "${notice.title}"?`)) return;
                      void adminDeleteNotice({ data: { id: notice.id } }).then(
                        () => router.invalidate(),
                      );
                    }}
                    aria-label={`Delete ${notice.title}`}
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
          onClose={() => setEditing(null)}
        />
      ) : null}
    </AdminPage>
  );
}
