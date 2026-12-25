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
import { JobStatusBadge } from "@/components/site/job-status";
import { countries } from "@/lib/countries";
import type { Job } from "@/lib/domain";
import { workerCategories } from "@/lib/services";
import { slugify } from "@/lib/utils";
import { adminDeleteJob, adminGetJobs, adminSaveJob } from "@/api/admin";

export const Route = createFileRoute("/admin/jobs")({
  loader: () => adminGetJobs(),
  component: JobsAdminPage,
});

const LINE_FIELDS = ["benefits", "qualifications", "documents"];

const fields: FieldSpec[] = [
  { kind: "text", name: "title", label: "Job title", required: true },
  {
    kind: "text",
    name: "slug",
    label: "Web address",
    required: true,
    hint: "Lowercase words joined by hyphens. Changing it breaks any link already shared.",
  },
  {
    kind: "select",
    name: "countrySlug",
    label: "Destination",
    required: true,
    options: countries.map((country) => ({
      value: slugify(country.name),
      label: country.target ? `${country.name} (target market)` : country.name,
    })),
  },
  {
    kind: "select",
    name: "categorySlug",
    label: "Trade",
    required: true,
    options: workerCategories.map((category) => ({
      value: slugify(category.name),
      label: category.name,
    })),
  },
  {
    kind: "select",
    name: "status",
    label: "Status",
    required: true,
    options: [
      { value: "draft", label: "Draft (not visible to anyone)" },
      { value: "open", label: "Open" },
      { value: "closing-soon", label: "Closing soon" },
      { value: "closed", label: "Closed (moves to the archive)" },
    ],
  },
  { kind: "number", name: "vacancies", label: "Number of vacancies" },
  {
    kind: "textarea",
    name: "summary",
    label: "Short summary",
    required: true,
    rows: 2,
    hint: "One or two lines. This is what appears on the circular card.",
  },
  { kind: "text", name: "employer", label: "Employer name" },
  {
    kind: "checkbox",
    name: "employerPublished",
    label: "The employer has approved publishing their name",
    hint: "Leave unticked and the name stays internal, whatever is typed above.",
  },
  {
    kind: "text",
    name: "salary",
    label: "Salary",
    hint: "Only a figure the company has approved. Leave empty and the circular says to ask the office.",
  },
  { kind: "lines", name: "benefits", label: "Benefits", hint: "One per line." },
  {
    kind: "lines",
    name: "qualifications",
    label: "Qualifications required",
    hint: "One per line.",
  },
  { kind: "text", name: "experience", label: "Experience required" },
  { kind: "text", name: "age", label: "Age range" },
  { kind: "text", name: "hours", label: "Working hours" },
  { kind: "text", name: "contract", label: "Contract length" },
  {
    kind: "lines",
    name: "documents",
    label: "Documents to bring",
    hint: "One per line.",
  },
  { kind: "text", name: "interview", label: "Interview or trade test details" },
  {
    kind: "file",
    folder: "posters",
    name: "posterUrl",
    label: "Job poster",
    hint: "Optional. The approved poster, up to 4 MB. Anyone can open it.",
  },
  { kind: "date", name: "deadline", label: "Closing date" },
];

function JobsAdminPage() {
  const jobs = Route.useLoaderData();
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
  const [editing, setEditing] = useState<Job | "new" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  const save = (values: EditorValues) => {
    setBusy(true);
    setError(null);
    setFieldErrors({});
    void adminSaveJob({
      data: {
        ...(editing && editing !== "new" ? { id: editing.id } : {}),
        values: {
          ...toPayload(values, [...LINE_FIELDS]),
          employerPublished: values["employerPublished"] === true,
          vacancies: Number(values["vacancies"] ?? 0),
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

  const remove = (job: Job) => {
    if (!confirm(`Delete "${job.title}"? This cannot be undone.`)) return;
    void adminDeleteJob({ data: { id: job.id } }).then(() =>
      router.invalidate(),
    );
  };

  return (
    <AdminPage
      title="Job circulars"
      intro="Add, edit, publish and close vacancies. A draft is invisible; a closed circular moves to the public archive rather than disappearing."
      action={
        <button
          type="button"
          onClick={() => setEditing("new")}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 font-semibold text-primary-foreground"
        >
          <Plus className="h-4 w-4" /> New circular
        </button>
      }
    >
      {jobs.length === 0 ? (
        <EmptyState
          title="No circulars yet"
          body="Add the first vacancy and it appears on the public job circulars page as soon as you set it to open."
        />
      ) : (
        <Panel>
          <ul className="divide-y">
            {jobs.map((job) => (
              <li
                key={job.id}
                className="flex flex-wrap items-center justify-between gap-4 px-6 py-5"
              >
                <div className="min-w-0">
                  <p className="font-display text-base font-semibold text-ink">
                    {job.title} {job.starter && <StarterTag />}
                  </p>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {job.country} · {job.category} · {job.vacancies} vacancies
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <JobStatusBadge status={job.status} />
                  <button
                    type="button"
                    onClick={() => setEditing(job)}
                    aria-label={`Edit ${job.title}`}
                    className="rounded-full p-2 text-muted-foreground hover:bg-secondary"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => remove(job)}
                    aria-label={`Delete ${job.title}`}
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
          title={editing === "new" ? "New job circular" : "Edit circular"}
          description="Anything left empty is shown to candidates as 'ask the office' rather than guessed at."
          fields={editableFields}
          initial={
            editing === "new"
              ? { status: "draft", vacancies: 0 }
              : {
                  title: editing.title,
                  posterUrl: editing.posterUrl ?? "",
                  slug: editing.slug,
                  countrySlug: editing.countrySlug,
                  categorySlug:
                    editing.categorySlug || slugify(editing.category),
                  status: editing.status,
                  vacancies: editing.vacancies,
                  summary: editing.summary,
                  employer: editing.employer ?? "",
                  employerPublished:
                    editing.employerPublished ?? Boolean(editing.employer),
                  salary: editing.salary ?? "",
                  benefits: editing.benefits,
                  qualifications: editing.qualifications,
                  experience: editing.experience,
                  age: editing.age ?? "",
                  hours: editing.hours,
                  contract: editing.contract,
                  documents: editing.documents,
                  interview: editing.interview,
                  deadline: editing.deadlineDate ?? "",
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
