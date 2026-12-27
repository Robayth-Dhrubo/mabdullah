import { useSiteSettings } from "@/lib/use-settings";
import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useState } from "react";

import {
  Editor,
  type EditorValues,
  type FieldSpec,
} from "@/components/admin/editor";
import { NewButton, Row, RowActions } from "@/components/admin/parts";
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
    hint: "Leave it empty to use the job title. Changing it later breaks links already shared.",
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
          slug:
            String(values["slug"] ?? "").trim() ||
            slugify(String(values["title"] ?? "")),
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
      title="Job circulars"
      area="jobs"
      intro="A draft stays private. A closed circular moves to the public archive."
      action={
        <NewButton onClick={() => setEditing("new")}>New circular</NewButton>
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
              <Row
                key={job.id}
                title={
                  <>
                    {job.title} {job.starter && <StarterTag />}
                  </>
                }
                detail={`${job.country} · ${job.category} · ${job.vacancies} vacancies`}
                tag={<JobStatusBadge status={job.status} />}
              >
                <RowActions
                  name={job.title}
                  question={`Delete "${job.title}"? This cannot be undone.`}
                  onEdit={() => setEditing(job)}
                  onDelete={() => adminDeleteJob({ data: { id: job.id } })}
                  onDeleted={() => void router.invalidate()}
                />
              </Row>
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
