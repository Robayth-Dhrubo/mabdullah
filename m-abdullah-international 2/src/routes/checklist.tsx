import { useT as useTranslate, useLocalPath } from "@/lib/i18n";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { useLocalized } from "@/lib/i18n";
import { PageShell } from "@/components/site/page-shell";
import { NoteBand, Section, SectionHead } from "@/components/site/section";
import { checklist as rawChecklist } from "@/lib/process";

export const Route = createFileRoute("/checklist")({
  head: () => ({
    meta: [
      { title: "Pre-departure Checklist — M Abdullah International" },
      {
        name: "description",
        content:
          "What to carry, what to check before you fly, and what to do on arrival at your destination.",
      },
    ],
  }),
  component: ChecklistPage,
});

export function ChecklistPage() {
  const localPath = useLocalPath();
  const tr = useTranslate();
  const checklist = useLocalized(rawChecklist);
  return (
    <PageShell
      breadcrumb="Home / Pre-departure checklist"
      eyebrow="Before you fly"
      title="Leave nothing to sort out at the airport."
      intro="Work through this before departure day. Your employer and your destination may require more — this is the floor, not the ceiling."
    >
      <Section>
        <div className="space-y-14">
          {checklist.map((group, index) => (
            <div key={group.name}>
              <SectionHead eyebrow={`Part ${index + 1}`} title={group.name} />
              <ul className="mt-8 space-y-3">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-4 rounded-2xl border bg-card px-6 py-5"
                  >
                    <input
                      type="checkbox"
                      aria-label={item}
                      className="mt-0.5 size-5 shrink-0 cursor-pointer accent-primary"
                    />
                    <p className="text-base leading-relaxed text-ink">{item}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="surface">
        <div className="max-w-3xl space-y-6">
          <NoteBand>
            {tr(
              "General guidance. The requirements of your destination and of your employer always come first — the recruitment office will tell you what applies to your contract.",
            )}
          </NoteBand>
          <a
            href={localPath("/contact")}
            className="inline-flex items-center gap-2 font-semibold text-primary hover:underline"
          >
            {tr("Ask the office about your departure")}{" "}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </Section>
    </PageShell>
  );
}
