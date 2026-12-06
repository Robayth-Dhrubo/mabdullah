import { createFileRoute } from "@tanstack/react-router";

import { NotBuiltYet, PageShell } from "@/components/site/page-shell";

export const Route = createFileRoute("/achievements")({
  head: () => ({
    meta: [
      { title: "Achievements — M Abdullah International" },
      {
        name: "description",
        content:
          "Licences, memberships, milestones and recognition earned since 2016.",
      },
    ],
  }),
  component: AchievementsPage,
});

function AchievementsPage() {
  return (
    <PageShell
      breadcrumb="Home / Achievements"
      eyebrow="Achievements"
      title="Our achievements and recognition."
      intro="Licences, memberships, milestones and the recognition M Abdullah International has earned since 2016."
    >
      <NotBuiltYet figmaFrame="14 Achievements" />
    </PageShell>
  );
}
