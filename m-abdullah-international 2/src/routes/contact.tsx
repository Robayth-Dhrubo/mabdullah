import { createFileRoute } from "@tanstack/react-router";

import { NotBuiltYet, PageShell } from "@/components/site/page-shell";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — M Abdullah International" },
      {
        name: "description",
        content:
          "Verified office addresses, phone numbers and an enquiry form.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <PageShell
      breadcrumb="Home / Contact"
      eyebrow="Contact"
      title="Talk to our Dhaka office."
      intro="We reply to every genuine enquiry. Verified numbers only, so you can check who you are speaking to."
    >
      <NotBuiltYet figmaFrame="11 Contact Us" />
    </PageShell>
  );
}
