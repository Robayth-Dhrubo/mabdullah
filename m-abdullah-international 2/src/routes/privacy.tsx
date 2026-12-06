import { createFileRoute } from "@tanstack/react-router";

import { NotBuiltYet, PageShell } from "@/components/site/page-shell";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — M Abdullah International" },
      {
        name: "description",
        content:
          "How we collect, use and protect information submitted through this website.",
      },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <PageShell
      breadcrumb="Home / Privacy"
      eyebrow="Privacy"
      title="How we handle your information."
      intro="What we collect, how CV documents are stored and restricted, how long we keep them and who to contact."
    >
      <NotBuiltYet figmaFrame="15 Privacy Policy" />
    </PageShell>
  );
}
