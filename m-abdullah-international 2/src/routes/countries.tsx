import { createFileRoute } from "@tanstack/react-router";

import { NotBuiltYet, PageShell } from "@/components/site/page-shell";

export const Route = createFileRoute("/countries")({
  head: () => ({
    meta: [
      { title: "Countries We Work In — M Abdullah International" },
      {
        name: "description",
        content:
          "Destination countries across the Gulf, Europe and Asia where M Abdullah International places workers.",
      },
    ],
  }),
  component: CountriesPage,
});

function CountriesPage() {
  return (
    <PageShell
      breadcrumb="Home / Countries"
      eyebrow="Countries we work in"
      title="Where our candidates build their careers."
      intro="Opportunities vary by destination. Always check the specific job circular."
    >
      <NotBuiltYet figmaFrame="04 Countries We Work In" />
    </PageShell>
  );
}
