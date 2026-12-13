import { useT as useTranslate } from "@/lib/i18n";
import { createFileRoute } from "@tanstack/react-router";

import { useLocalized } from "@/lib/i18n";
import { PageShell } from "@/components/site/page-shell";
import { NoteBand, Section, SectionHead } from "@/components/site/section";
import {
  credentials as rawCredentials,
  profile as rawProfile,
} from "@/lib/company";

export const Route = createFileRoute("/achievements")({
  head: () => ({
    meta: [
      { title: "Achievements — M Abdullah International" },
      {
        name: "description",
        content: "Company registration and industry memberships.",
      },
    ],
  }),
  component: AchievementsPage,
});

const rawHighlights = [
  { value: String(rawProfile.established), label: "Year established" },
  { value: rawProfile.licence, label: "Government recruitment licence" },
  { value: "BAIRA", label: "Industry membership" },
  { value: "Raabed", label: "Own technical training centre" },
];

export function AchievementsPage() {
  const tr = useTranslate();
  const credentials = useLocalized(rawCredentials);
  const profile = useLocalized(rawProfile);
  const highlights = useLocalized(rawHighlights);
  return (
    <PageShell
      breadcrumb="Home / Achievements"
      eyebrow="Achievements"
      title="Our achievements and recognition."
      intro="Company registration, recruitment licence and industry memberships."
    >
      <Section>
        <SectionHead
          eyebrow="Credentials"
          title="Official licences and memberships."
          intro="A government-approved manpower recruiting agency since 2016. Every document is published only after the company confirms it is current."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => (
            <div key={item.label} className="rounded-2xl border bg-card p-7">
              <p className="font-display text-2xl font-semibold text-ink">
                {item.value}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{item.label}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {credentials.map((item) => (
            <article
              key={tr(item.name)}
              className="overflow-hidden rounded-2xl border bg-card"
            >
              <div className="p-5">
                <h3 className="font-display text-lg font-semibold text-ink">
                  {tr(item.name)}
                </h3>
                <p className="mt-1 text-sm font-medium text-primary">
                  {item.detail}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.issuer}
                </p>
                {item.heldBy ? (
                  <p className="mt-3 text-xs font-semibold text-ink">
                    {tr("Held by")} {item.heldBy}
                  </p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8">
          <NoteBand>
            {tr(
              "Certificates are displayed publicly only after the company confirms they are current and approved for publication.",
            )}
          </NoteBand>
        </div>
      </Section>
    </PageShell>
  );
}
