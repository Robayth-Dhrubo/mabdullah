import { createFileRoute } from "@tanstack/react-router";

import { NotBuiltYet, PageShell } from "@/components/site/page-shell";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — M Abdullah International" },
      {
        name: "description",
        content:
          "Established in 2016, a government-approved manpower recruiting agency in Bangladesh, licence RL No. 2205.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <PageShell
      breadcrumb="Home / About"
      eyebrow="About the company"
      title="A decade of licensed recruitment."
      intro="Company history, leadership, values and official credentials."
    >
      <NotBuiltYet figmaFrame="02 About Us" />
    </PageShell>
  );
}
