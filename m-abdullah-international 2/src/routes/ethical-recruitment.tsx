import { useT as useTranslate, useLocalPath } from "@/lib/i18n";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { useLocalized } from "@/lib/i18n";
import { PageShell } from "@/components/site/page-shell";
import { NoteBand, Section, SectionHead } from "@/components/site/section";
import { commitments as rawCommitments } from "@/lib/employers";

export const Route = createFileRoute("/ethical-recruitment")({
  head: () => ({
    meta: [
      { title: "Ethical Recruitment — M Abdullah International" },
      {
        name: "description",
        content:
          "Our commitments on fees, contracts, passports and documentation — what candidates and employers can hold us to.",
      },
    ],
  }),
  component: EthicalPage,
});

export function EthicalPage() {
  const localPath = useLocalPath();
  const tr = useTranslate();
  const commitments = useLocalized(rawCommitments);
  return (
    <PageShell
      breadcrumb="Home / Ethical recruitment"
      eyebrow="Ethical recruitment"
      title="What we will not do, in writing."
      intro="Most of what goes wrong in overseas recruitment goes wrong in the same few ways. These are our commitments on each of them — written so a candidate or an employer can hold us to them."
    >
      <Section>
        <div className="grid gap-5 md:grid-cols-2">
          {commitments.map((commitment, index) => (
            <article
              key={commitment.title}
              className="rounded-2xl border bg-card p-8"
            >
              <p className="font-display text-sm text-primary">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h2 className="mt-3 font-display text-xl font-semibold text-ink">
                {commitment.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {commitment.body}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="ink">
        <div className="max-w-3xl">
          <SectionHead
            light
            eyebrow="If we fall short"
            title="Tell us, and tell us in writing."
          />
          <p className="mt-6 text-base leading-relaxed text-ink-foreground/75">
            {tr(
              "If a candidate has been charged something they should not have been, sent on terms they did not agree to, or left without an answer, the office wants to know. Write to us or call, and keep a copy of what you send. A complaint we never hear is one we cannot fix.",
            )}
          </p>
          <a
            href={localPath("/contact")}
            className="mt-7 inline-flex items-center gap-2 font-semibold text-brand hover:underline"
          >
            {tr("Office contacts")} <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </Section>

      <Section>
        <div className="max-w-3xl">
          <NoteBand tone="sample">
            {tr(
              "Reviewed by the company before launch. These commitments must match what the office actually does — a published promise the business cannot keep is worse than no promise.",
            )}
          </NoteBand>
        </div>
      </Section>
    </PageShell>
  );
}
