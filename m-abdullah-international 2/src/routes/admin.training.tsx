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
import type { Course } from "@/lib/domain";
import {
  adminDeleteCourse,
  adminGetCourses,
  adminSaveCourse,
} from "@/api/admin";

export const Route = createFileRoute("/admin/training")({
  loader: () => adminGetCourses(),
  component: TrainingAdminPage,
});

const fields: FieldSpec[] = [
  { kind: "text", name: "title", label: "Course title", required: true },
  { kind: "text", name: "slug", label: "Web address", required: true },
  { kind: "textarea", name: "description", label: "Description", rows: 4 },
  {
    kind: "lines",
    name: "skills",
    label: "Skills taught",
    hint: "One per line.",
  },
  { kind: "text", name: "eligibility", label: "Who can enrol" },
  { kind: "text", name: "duration", label: "Duration" },
  { kind: "text", name: "location", label: "Training location" },
  { kind: "text", name: "schedule", label: "Class schedule" },
  { kind: "text", name: "nextIntake", label: "Next intake" },
  {
    kind: "text",
    name: "fees",
    label: "Fees",
    hint: "Only if the company has approved the figure for publication. Leave empty otherwise.",
  },
  { kind: "text", name: "certificate", label: "Certificate awarded" },
  { kind: "textarea", name: "registration", label: "How to register", rows: 3 },
  {
    kind: "checkbox",
    name: "published",
    label: "Show on the training page",
    hint: "Leave unticked until the dates and fees are confirmed.",
  },
];

function TrainingAdminPage() {
  const courses = Route.useLoaderData();
  const router = useRouter();
  const [editing, setEditing] = useState<Course | "new" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  const save = (values: EditorValues) => {
    setBusy(true);
    setError(null);
    setFieldErrors({});
    void adminSaveCourse({
      data: {
        ...(editing && editing !== "new" ? { id: editing.id } : {}),
        values: {
          ...toPayload(values, ["skills"]),
          published: values["published"] === true,
          description: String(values["description"] ?? ""),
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
      title="Training courses"
      intro="Courses at Raabed Technical Training Center. A course stays hidden until you tick it as published, so an unconfirmed schedule never sends anyone to Dhaka for nothing."
      action={
        <button
          type="button"
          onClick={() => setEditing("new")}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 font-semibold text-primary-foreground"
        >
          <Plus className="h-4 w-4" /> New course
        </button>
      }
    >
      {courses.length === 0 ? (
        <EmptyState
          title="No courses yet"
          body="The training page currently lists the trade areas only. Add a course here and it appears with its dates and registration details."
        />
      ) : (
        <Panel>
          <ul className="divide-y">
            {courses.map((course) => (
              <li
                key={course.id}
                className="flex flex-wrap items-center justify-between gap-4 px-6 py-5"
              >
                <div className="min-w-0">
                  <p className="font-display text-base font-semibold text-ink">
                    {course.title} {course.starter && <StarterTag />}
                  </p>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {[course.duration, course.nextIntake]
                      .filter(Boolean)
                      .join(" · ") || "No dates set"}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditing(course)}
                    aria-label={`Edit ${course.title}`}
                    className="rounded-full p-2 text-muted-foreground hover:bg-secondary"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (!confirm(`Delete "${course.title}"?`)) return;
                      void adminDeleteCourse({ data: { id: course.id } }).then(
                        () => router.invalidate(),
                      );
                    }}
                    aria-label={`Delete ${course.title}`}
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
          title={editing === "new" ? "New course" : "Edit course"}
          fields={fields}
          initial={
            editing === "new"
              ? {}
              : {
                  title: editing.title,
                  slug: editing.slug,
                  description: editing.description,
                  skills: editing.skills,
                  eligibility: editing.eligibility ?? "",
                  duration: editing.duration ?? "",
                  location: editing.location ?? "",
                  schedule: editing.schedule ?? "",
                  nextIntake: editing.nextIntake ?? "",
                  fees: editing.fees ?? "",
                  certificate: editing.certificate ?? "",
                  registration: editing.registration ?? "",
                  published: true,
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
