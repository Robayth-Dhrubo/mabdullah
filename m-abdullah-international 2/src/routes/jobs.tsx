import { createFileRoute } from "@tanstack/react-router";

import { NotBuiltYet, PageShell } from "@/components/site/page-shell";

export const Route = createFileRoute("/jobs")({
  head: () => ({
    meta: [
      { title: "Job Circulars — M Abdullah International" },
      {
        name: "description",
        content:
          "Current overseas job circulars with terms, eligibility and application instructions.",
      },
    ],
  }),
  component: JobsPage,
});

function JobsPage() {
  return (
    <PageShell
      breadcrumb="Home / Job Circulars"
      eyebrow="Job circulars"
      title="Verified opportunities, published openly."
      intro="Read the full circular, download the approved poster and apply through the CV submission page."
    >
      <NotBuiltYet figmaFrame="05 Job Circulars" />
    </PageShell>
  );
}
