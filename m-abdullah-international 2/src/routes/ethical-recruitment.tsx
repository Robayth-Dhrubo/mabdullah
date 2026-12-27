import { createFileRoute } from "@tanstack/react-router";
import {
  FileSignature,
  IdCard,
  MessagesSquare,
  ReceiptText,
  ScanSearch,
  Stamp,
  type LucideIcon,
} from "lucide-react";

import consultation from "@/assets/recruitment-consultation.jpg";
import interviews from "@/assets/company/office-interviews.jpg";
import {
  Band,
  IconBadge,
  PageClosing,
  useOfficeActions,
} from "@/components/site/blocks";
import { PageShell } from "@/components/site/page-shell";
import { commitments as rawCommitments } from "@/lib/employers";
import { useLocale, useLocalized } from "@/lib/i18n";

export const Route = createFileRoute("/ethical-recruitment")({
  head: () => ({
    meta: [
      { title: "Ethical Recruitment | M Abdullah International" },
      {
        name: "description",
        content:
          "Our commitments on fees, contracts, passports and documentation, which candidates and employers can hold us to.",
      },
    ],
  }),
  component: EthicalPage,
});

const icons: LucideIcon[] = [
  Stamp,
  ReceiptText,
  FileSignature,
  IdCard,
  ScanSearch,
  MessagesSquare,
];

export function EthicalPage() {
  const number = new Intl.NumberFormat(useLocale());
  const commitments = useLocalized(rawCommitments);
  const { call } = useOfficeActions();
  return (
    <PageShell
      eyebrow="Ethical recruitment"
      title="Six promises you can hold us to."
      intro="In writing, for every candidate and every employer."
      image={consultation}
      imagePosition="50% 32%"
    >
      <Band>
        <ol className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-14">
          {commitments.map((commitment, i) => (
            <li key={commitment.title} className="border-t py-9">
              <div className="flex items-center justify-between">
                <IconBadge icon={icons[i]!} large />
                <span
                  aria-hidden
                  className="font-display text-5xl text-primary/25"
                >
                  {number.format(i + 1)}
                </span>
              </div>
              <h2 className="mt-6 text-balance text-2xl font-normal leading-tight">
                {commitment.title}
              </h2>
              <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
                {commitment.body}
              </p>
            </li>
          ))}
        </ol>
      </Band>

      <PageClosing
        eyebrow="If we fall short"
        title="Tell us, and tell us in writing."
        body="Charged wrongly, sent on different terms, or left without an answer? The office wants to know."
        image={interviews}
        actions={[call, { label: "Office contacts", href: "/contact" }]}
      />
    </PageShell>
  );
}
