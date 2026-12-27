import { createFileRoute } from "@tanstack/react-router";
import {
  BadgeCheck,
  ClipboardList,
  FileCheck2,
  FileUp,
  IdCard,
  PhoneCall,
  PlaneTakeoff,
  ReceiptText,
  Search,
  UserRoundCheck,
  type LucideIcon,
} from "lucide-react";

import departure from "@/assets/departure-hall.jpg";
import papers from "@/assets/company/laos-departure.jpg";
import {
  ActionLink,
  Band,
  Feature,
  Head,
  PageClosing,
  useOfficeActions,
} from "@/components/site/blocks";
import { PageShell } from "@/components/site/page-shell";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useLocale, useLocalized, useT } from "@/lib/i18n";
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

const stepIcons: LucideIcon[] = [
  Search,
  ClipboardList,
  PhoneCall,
  FileUp,
  UserRoundCheck,
  FileCheck2,
  PlaneTakeoff,
];
// The same three colours as the steps on the homepage.
const phaseColours = [
  { card: "bg-[#e5f5fc]", ink: "text-[#08638a]", pin: "bg-[#08638a]" },
  { card: "bg-[#fff1d6]", ink: "text-[#8a4708]", pin: "bg-[#924d09]" },
  { card: "bg-[#e2f6eb]", ink: "text-[#086743]", pin: "bg-[#086743]" },
];

export function ProcessPage() {
  const tr = useT();
  const number = new Intl.NumberFormat(useLocale());
  const steps = useLocalized(rawSteps);
  const notes = useLocalized(rawNotes);
  const phases = useLocalized(rawPhases);
  const faqs = useLocalized(rawFaqs);
  const { call, chat } = useOfficeActions();
  return (
    <PageShell
      eyebrow="How it works"
      title="From the circular to the airport."
      intro="Seven steps, in three stages. This is what happens, and in what order."
      image={departure}
      imagePosition="65% 60%"
      actions={[{ label: "Browse job circulars", href: "/jobs" }]}
    >
      <Band>
        <Head eyebrow="The steps" title="Seven clear steps." />
        <ol className="mt-10 grid gap-4 lg:grid-cols-3">
          {phases.map((phase, p) => (
            <li
              key={phase.name}
              className={`rounded-[1.75rem] p-6 sm:p-8 ${phaseColours[p]!.card}`}
            >
              <h3
                className={`text-[1.75rem] font-normal ${phaseColours[p]!.ink}`}
              >
                {tr(phase.name)}
              </h3>
              <ol className="mt-7 space-y-7">
                {phase.steps.map((index) => {
                  const Icon = stepIcons[index]!;
                  return (
                    <li key={index} className="flex gap-4">
                      <span
                        className={`grid size-12 shrink-0 place-items-center rounded-full text-white ${phaseColours[p]!.pin}`}
                      >
                        <Icon aria-hidden className="size-5" />
                      </span>
                      <div className="min-w-0">
                        <p
                          className={`text-sm font-bold ${phaseColours[p]!.ink}`}
                        >
                          {tr("Step")} {number.format(index + 1)}
                        </p>
                        <h4 className="mt-0.5 font-display text-xl leading-snug text-ink">
                          {steps[index]!.title}
                        </h4>
                        <p className="mt-1.5 leading-relaxed text-ink/70">
                          {notes[index]}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </li>
          ))}
        </ol>
      </Band>

      <Band tone="ink">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <Head
              light
              eyebrow="Protect yourself"
              title="Stop and call us if anything differs."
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

      <Band tone="sand">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <Head eyebrow="Questions" title="What candidates ask us most." />
            {chat && (
              <div className="mt-7">
                <ActionLink action={chat} tone="primary" />
              </div>
            )}
          </div>
          <Accordion
            type="single"
            collapsible
            className="rounded-[1.5rem] bg-white px-6 sm:px-8"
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
        eyebrow="Before you fly"
        title="Already selected? Check your documents."
        image={papers}
        actions={[
          { label: "Pre-departure checklist", href: "/checklist" },
          { label: "Track your application", href: "/status" },
        ]}
      />
    </PageShell>
  );
}
