import { createFileRoute } from "@tanstack/react-router";

import { NotBuiltYet, PageShell } from "@/components/site/page-shell";

export const Route = createFileRoute("/success-stories")({
  head: () => ({
    meta: [
      { title: "Success Stories — M Abdullah International" },
      {
        name: "description",
        content:
          "Employment and training stories from candidates who gave their consent to publish.",
      },
    ],
  }),
  component: SuccessStoriesPage,
});

function SuccessStoriesPage() {
  return (
    <PageShell
      breadcrumb="Home / Success Stories"
      eyebrow="Success stories"
      title="Real journeys, published with permission."
      intro="Stories and photographs are published only with the candidate's consent."
    >
      <NotBuiltYet figmaFrame="08 Success Stories" />
    </PageShell>
  );
}
