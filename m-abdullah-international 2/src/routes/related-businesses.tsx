import { createFileRoute } from "@tanstack/react-router";

import { NotBuiltYet, PageShell } from "@/components/site/page-shell";

export const Route = createFileRoute("/related-businesses")({
  head: () => ({
    meta: [
      { title: "Related Businesses — M Abdullah International" },
      {
        name: "description",
        content:
          "Fast Fly travel services and Mahbub Technical Services Est., kept separate from the recruitment agency.",
      },
    ],
  }),
  component: RelatedBusinessesPage,
});

function RelatedBusinessesPage() {
  return (
    <PageShell
      breadcrumb="Home / Related Businesses"
      eyebrow="Related businesses"
      title="Separate companies, separate credentials."
      intro="Fast Fly handles travel services; Mahbub Technical Services Est. operates in the UAE. Their licences are their own."
    >
      <NotBuiltYet figmaFrame="10 Related Businesses" />
    </PageShell>
  );
}
