import { createFileRoute } from "@tanstack/react-router";

import { NotBuiltYet, PageShell } from "@/components/site/page-shell";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — M Abdullah International" },
      {
        name: "description",
        content:
          "Approved photographs and videos of our office, training centre and recruitment activities.",
      },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <PageShell
      breadcrumb="Home / Gallery"
      eyebrow="Gallery"
      title="Photos and videos."
      intro="Approved photographs and videos of our office, training centre and recruitment work."
    >
      <NotBuiltYet figmaFrame="09 Gallery" />
    </PageShell>
  );
}
