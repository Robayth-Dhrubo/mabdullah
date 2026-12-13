import { useSiteSettings } from "@/lib/use-settings";
import { useT as useTranslate, useLocalPath } from "@/lib/i18n";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, ShieldAlert } from "lucide-react";

import { useLocalized } from "@/lib/i18n";
import { PageShell } from "@/components/site/page-shell";
import { NoteBand, Section, SectionHead } from "@/components/site/section";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs as rawFaqs, steps as rawSteps } from "@/lib/process";

export const Route = createFileRoute("/process")({
  head: () => ({
    meta: [
      { title: "Recruitment Process & FAQs — M Abdullah International" },
      {
        name: "description",
        content:
          "How overseas recruitment works with us, step by step, and answers to the questions candidates ask most.",
      },
    ],
  }),
  component: ProcessPage,
});

export function ProcessPage() {
  const localPath = useLocalPath();
  const tr = useTranslate();
  const { demo } = useSiteSettings();
  const faqs = useLocalized(
    demo
      ? rawFaqs.map((faq) => {
          switch (faq.q) {
            case "Can I submit my CV online?":
              return {
                ...faq,
                a: "This demo accepts only fictional details. Real CV uploads are closed.",
              };
            case "How do I apply for an overseas job?":
              return {
                ...faq,
                a: "Try the sample application to see how tracking works. The example jobs are fictional.",
              };
            default:
              return faq;
          }
        })
      : rawFaqs,
  );
  const steps = useLocalized(rawSteps);
  return (
    <PageShell
      breadcrumb="Home / Recruitment process"
      eyebrow="How it works"
      title="From the circular to the airport."
      intro="The exact route depends on the job, the employer and the destination. This is the shape of it, so you know what is coming and what should never be asked of you."
    >
      <Section>
        <SectionHead eyebrow="The steps" title="Seven stages." />
        <ol className="mt-10 space-y-4">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="flex gap-5 rounded-2xl border bg-card p-6 sm:gap-7 sm:p-7"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-secondary font-display text-lg font-semibold text-primary">
                {index + 1}
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="ink">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          <ShieldAlert
            className="h-9 w-9 shrink-0 text-brand"
            strokeWidth={1.5}
          />
          <div>
            <h2 className="font-display text-2xl font-semibold !text-ink-foreground sm:text-3xl">
              {tr("Protect yourself")}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-foreground/75">
              {tr(
                "Every circular we recruit for is published on this website under licence RL No. 2205. If you are shown a circular in our name that is not listed here, or you are asked to pay someone outside our offices, stop and call us first. Ask for a receipt for every payment, and never hand over your passport to anyone who is not processing your visa.",
              )}
            </p>
            <a
              href={localPath("/contact")}
              className="mt-6 inline-flex items-center gap-2 font-semibold text-brand hover:underline"
            >
              {tr("Verified office contacts")}{" "}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHead eyebrow="Questions" title="What candidates ask us most." />
        <Accordion type="single" collapsible className="mt-8 max-w-3xl">
          {faqs.map((faq) => (
            <AccordionItem key={faq.q} value={faq.q}>
              <AccordionTrigger className="text-left font-display text-base font-semibold text-ink">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <div className="mt-10 max-w-3xl">
          <NoteBand>
            {tr(
              "Confirm fees directly with the office and request an official receipt for each payment.",
            )}
          </NoteBand>
        </div>
      </Section>
    </PageShell>
  );
}
