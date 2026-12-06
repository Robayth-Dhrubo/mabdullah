import { createFileRoute } from "@tanstack/react-router";

import { NotBuiltYet, PageShell } from "@/components/site/page-shell";

export const Route = createFileRoute("/process")({
  head: () => ({
    meta: [
      { title: "Recruitment Process & FAQs — M Abdullah International" },
      {
        name: "description",
        content:
          "The approved recruitment steps and answers about documents, interviews and job authenticity.",
      },
    ],
  }),
  component: ProcessPage,
});

function ProcessPage() {
  return (
    <PageShell
      breadcrumb="Home / Process"
      eyebrow="How it works"
      title="Seven steps from registration to departure."
      intro="The same process for every candidate, and answers to the questions we are asked most."
    >
      <NotBuiltYet figmaFrame="13 Recruitment Process & FAQs" />
    </PageShell>
  );
}
