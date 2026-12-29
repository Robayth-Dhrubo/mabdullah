import { createFileRoute } from "@tanstack/react-router";

import departure from "@/assets/company/laos-departure.jpg";
import { Band, PageClosing, useOfficeActions } from "@/components/site/blocks";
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

export function EthicalPage() {
  const number = new Intl.NumberFormat(useLocale());
  const commitments = useLocalized(rawCommitments);
  const { call } = useOfficeActions();
  return (
    <PageShell
      eyebrow="Ethical recruitment"
      title="Six promises"
      accent="you can hold us to."
      intro="In writing, for every candidate and every employer."
      image={departure}
      imageAlt="Five workers outside the airport before flying to Laos"
      whole="aspect-[3/2]"
    >
      <Band>
        <ol className="grid gap-x-10 md:grid-cols-2 lg:gap-x-16">
          {commitments.map((commitment, i) => (
            <li
              key={commitment.title}
              className="group grid grid-cols-[4.5rem_1fr] items-baseline border-b border-ink/12 py-10 sm:grid-cols-[6rem_1fr] sm:py-12"
            >
              <span
                aria-hidden
                className="accent font-display text-6xl font-light leading-none transition-transform duration-500 ease-out group-hover:translate-x-1.5 sm:text-7xl"
              >
                {number.format(i + 1)}
              </span>
              <div>
                <h2 className="text-balance text-3xl leading-tight sm:text-4xl">
                  {commitment.title}
                </h2>
                <p className="mt-3 text-lg leading-relaxed text-muted-foreground sm:text-xl">
                  {commitment.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Band>

      <PageClosing
        title="If we fall short,"
        accent="tell us in writing."
        body="Charged wrongly, sent on different terms, or left without an answer? The office wants to know."
        actions={[call, { label: "Office contacts", href: "/contact" }]}
      />
    </PageShell>
  );
}
