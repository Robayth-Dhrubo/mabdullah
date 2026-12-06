import { createFileRoute } from "@tanstack/react-router";

import { NotBuiltYet, PageShell } from "@/components/site/page-shell";

export const Route = createFileRoute("/notices")({
  head: () => ({
    meta: [
      { title: "Notices — M Abdullah International" },
      {
        name: "description",
        content:
          "Official recruitment and company announcements from M Abdullah International.",
      },
    ],
  }),
  component: NoticesPage,
});

function NoticesPage() {
  return (
    <PageShell
      breadcrumb="Home / Notices"
      eyebrow="Notices"
      title="Official announcements and updates."
      intro="Interview announcements, deadline reminders, training notices and changes to recruitment procedures."
    >
      <NotBuiltYet figmaFrame="06 Notices" />
    </PageShell>
  );
}
