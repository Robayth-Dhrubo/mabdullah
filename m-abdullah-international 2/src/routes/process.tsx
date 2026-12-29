import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, IdCard, ReceiptText } from "lucide-react";

import departure from "@/assets/company/saudi-departure.jpg";
import {
  ActionLink,
  Band,
  Feature,
  Head,
  PageClosing,
  Timeline,
  useOfficeActions,
} from "@/components/site/blocks";
import { PageTabs } from "@/components/site/moving";
import { PageShell } from "@/components/site/page-shell";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useLocalized, useT } from "@/lib/i18n";
import {
  faqs as rawFaqs,
  phases as rawPhases,
  stepNotes as rawNotes,
  steps as rawSteps,
} from "@/lib/process";

export const Route = createFileRoute("/process")({
  head: () => ({
    meta: [
      { title: "Recruitment Process & FAQs | M Abdullah International" },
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
  const tr = useT();
  const steps = useLocalized(rawSteps);
  const notes = useLocalized(rawNotes);
  const phases = useLocalized(rawPhases);
  const faqs = useLocalized(rawFaqs);
  const { call, chat } = useOfficeActions();
  return (
    <PageShell
      eyebrow="How it works"
      title="From the circular"
      accent="to the airport."
      intro="Seven steps, in three stages. This is what happens, and in what order."
      image={departure}
      imageAlt="Four workers in yellow company shirts at the airport"
      imagePosition="35% 0%"
      whole="aspect-[4/3]"
      actions={[{ label: "Browse job circulars", href: "/jobs" }]}
    >
      <PageTabs
        stops={[
          { id: "steps", label: "The steps" },
          { id: "protect", label: "Protect yourself" },
          { id: "questions", label: "Questions" },
        ]}
      />

      <Band id="steps">
        <Head center title="Seven clear steps," accent="and no surprises." />
        <Timeline
          steps={phases.flatMap((phase) =>
            phase.steps.map((index, i) => ({
              title: steps[index]!.title,
              body: notes[index]!,
              // Named once, where the stage begins.
              ...(i ? {} : { stage: tr(phase.name) }),
            })),
          )}
        />
      </Band>

      <Band tone="ink" id="protect">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <Head
              light
              small
              eyebrow="Protect yourself"
              title="Stop and call us"
              accent="if anything differs."
            />
            {call && (
              <div className="mt-7">
                <ActionLink action={call} tone="white" />
              </div>
            )}
          </div>
          <div className="grid content-center gap-8">
            <Feature
              light
              icon={BadgeCheck}
              title="Every real job is on this website."
              body="Look for licence RL No. 2205 on the circular."
            />
            <Feature
              light
              icon={ReceiptText}
              title="Pay only at our offices, and take a receipt."
              body="Nobody collects money for us anywhere else."
            />
            <Feature
              light
              icon={IdCard}
              title="Keep your passport safe."
              body="Give it only to whoever is processing your visa."
            />
          </div>
        </div>
      </Band>

      <Band tone="sand" id="questions">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <Head
              small
              eyebrow="Questions"
              title="What candidates"
              accent="ask us most."
            />
            {chat && (
              <div className="mt-7">
                <ActionLink action={chat} tone="primary" />
              </div>
            )}
          </div>
          <Accordion
            type="single"
            collapsible
            className="rounded-[1.5rem] bg-card px-6 sm:px-8"
          >
            {faqs.map((faq) => (
              <AccordionItem key={faq.q} value={faq.q}>
                <AccordionTrigger className="py-5 text-start font-display text-lg font-normal text-ink">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-base leading-relaxed text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </Band>

      <PageClosing
        title="Already selected?"
        accent="Check your documents."
        actions={[
          { label: "Pre-departure checklist", href: "/checklist" },
          { label: "Track your application", href: "/status" },
        ]}
      />
    </PageShell>
  );
}
