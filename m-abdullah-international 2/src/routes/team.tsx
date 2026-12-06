import { createFileRoute } from "@tanstack/react-router";

import { NotBuiltYet, PageShell } from "@/components/site/page-shell";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Our Team — M Abdullah International" },
      {
        name: "description",
        content:
          "Management, recruitment, documentation and training staff, and our representatives in the destination countries.",
      },
    ],
  }),
  component: TeamPage,
});

function TeamPage() {
  return (
    <PageShell
      breadcrumb="Home / About / Our Team"
      eyebrow="Our team"
      title="The people behind the company."
      intro="Each person handles a specific part of the process, so candidates and employers know who to contact."
    >
      <NotBuiltYet figmaFrame="02b Our Team" />
    </PageShell>
  );
}
