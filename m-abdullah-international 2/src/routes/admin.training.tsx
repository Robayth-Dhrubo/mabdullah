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
import type { Course } from "@/lib/domain";
import { slugify } from "@/lib/utils";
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
  {
    kind: "text",
    name: "slug",
    label: "Web address",
    hint: "Leave it empty to use the course title.",
  },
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
          slug:
            String(values["slug"] ?? "").trim() ||
            slugify(String(values["title"] ?? "")),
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
      .catch(() => setError("That could not be saved. Please try again."))
      .finally(() => setBusy(false));
  };

  return (
    <AdminPage
      title="Training courses"
      area="training"
      intro="Courses at Raabed Technical Training Center. A course stays hidden until you tick it as published."
      action={
        <NewButton onClick={() => setEditing("new")}>New course</NewButton>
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
              <Row
                key={course.id}
                title={
                  <>
                    {course.title} {course.starter && <StarterTag />}
                  </>
                }
                detail={
                  [course.duration, course.nextIntake]
                    .filter(Boolean)
                    .join(" · ") || "No dates set"
                }
              >
                <RowActions
                  name={course.title}
                  question={`Delete "${course.title}"? This cannot be undone.`}
                  onEdit={() => setEditing(course)}
                  onDelete={() =>
                    adminDeleteCourse({ data: { id: course.id } })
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
