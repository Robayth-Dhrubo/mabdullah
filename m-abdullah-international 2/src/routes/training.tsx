import { createFileRoute } from "@tanstack/react-router";

import { NotBuiltYet, PageShell } from "@/components/site/page-shell";

export const Route = createFileRoute("/training")({
  head: () => ({
    meta: [
      { title: "Training — M Abdullah International" },
      {
        name: "description",
        content:
          "Raabed Technical Training Center: trade and language training before departure.",
      },
    ],
  }),
  component: TrainingPage,
});

function TrainingPage() {
  return (
    <PageShell
      breadcrumb="Home / Training"
      eyebrow="Raabed Technical Training Center"
      title="Skills tested before anyone travels."
      intro="Electrical work, construction, welding, plumbing, HVAC, masonry and language training."
    >
      <NotBuiltYet figmaFrame="07 Training" />
    </PageShell>
  );
}
