import { createFileRoute } from "@tanstack/react-router";

import { NotBuiltYet, PageShell } from "@/components/site/page-shell";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Recruitment Services — M Abdullah International" },
      {
        name: "description",
        content:
          "Overseas manpower recruitment, candidate sourcing, screening, documentation and pre-departure guidance.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <PageShell
      breadcrumb="Home / Services"
      eyebrow="What we do"
      title="Eight services, one recruitment desk."
      intro="End-to-end overseas recruitment, from sourcing candidates to pre-departure orientation."
    >
      <NotBuiltYet figmaFrame="03 Recruitment Services" />
    </PageShell>
  );
}
