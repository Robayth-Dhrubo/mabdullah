import { createFileRoute } from "@tanstack/react-router";

import { NotBuiltYet, PageShell } from "@/components/site/page-shell";

export const Route = createFileRoute("/apply")({
  head: () => ({
    meta: [
      { title: "Submit Your CV — M Abdullah International" },
      {
        name: "description",
        content:
          "Apply to a specific job circular or send a general application. CVs are stored privately.",
      },
    ],
  }),
  component: ApplyPage,
});

function ApplyPage() {
  return (
    <PageShell
      breadcrumb="Home / Submit Your CV"
      eyebrow="Submit your CV"
      title="Apply to a circular, or send a general application."
      intro="Your CV is stored privately and only authorised staff can open it. Your consent is recorded with every application."
    >
      <NotBuiltYet figmaFrame="12 Submit Your CV" />
    </PageShell>
  );
}
