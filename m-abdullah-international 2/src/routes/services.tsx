import { useSiteSettings } from "@/lib/use-settings";
import { useT as useTranslate, useLocalPath } from "@/lib/i18n";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { useLocalized } from "@/lib/i18n";
import { PageShell } from "@/components/site/page-shell";
import { NoteBand, Section, SectionHead } from "@/components/site/section";
import { services as rawServices } from "@/lib/services";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Recruitment Services — M Abdullah International" },
      {
        name: "description",
        content:
          "Overseas manpower recruitment, candidate sourcing, screening, interview coordination, documentation guidance and pre-departure support.",
      },
    ],
  }),
  component: ServicesPage,
});

export function ServicesPage() {
  const localPath = useLocalPath();
  const tr = useTranslate();
  const services = useLocalized(rawServices);
  const workerCategories = useLocalized(useSiteSettings().trades);
  return (
    <PageShell
      breadcrumb="Home / Services"
      eyebrow="What we do"
      title="Overseas manpower recruitment, end to end."
      intro="We connect Bangladeshi candidates with employers abroad who need skilled, semi-skilled and non-skilled workers — and we stay with both sides through the whole process."
    >
      <Section>
        <SectionHead
          eyebrow="Our services"
          title="Eight services, one recruitment desk."
          intro="Employers deal with one team from the demand letter to departure. Candidates deal with the same team from registration to arrival."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {services.map((service, index) => (
            <article
              key={service.title}
              className="rounded-2xl border bg-card p-7"
            >
              <p className="font-display text-sm text-primary">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 font-display text-xl font-semibold text-ink">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {service.body}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="surface">
        <SectionHead
          eyebrow="Worker categories"
          title="The trades we recruit for."
          intro="Taken from our company profile. A trade listed here is one we source for — it does not mean a vacancy is open today."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {workerCategories.map((category) => (
            <article
              key={tr(category.name)}
              className="rounded-2xl border bg-card p-7"
            >
              <h3 className="font-display text-lg font-semibold text-ink">
                {tr(category.name)}
              </h3>
              <ul className="mt-4 space-y-2">
                {category.roles.map((role) => (
                  <li
                    key={role}
                    className="flex items-start gap-2.5 text-sm text-muted-foreground"
                  >
                    <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" />
                    {role}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <NoteBand>
          {tr(
            "Recruitment capacity changes with employer demand and with government approvals. Before advertising a particular position, check the job circulars page — that is the only place a live vacancy appears.",
          )}
        </NoteBand>
        <div className="mt-8 flex flex-wrap gap-6">
          <a
            href={localPath("/jobs")}
            className="inline-flex items-center gap-2 font-semibold text-primary hover:underline"
          >
            {tr("Current job circulars")} <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href={localPath("/for-employers")}
            className="inline-flex items-center gap-2 font-semibold text-primary hover:underline"
          >
            {tr("Hiring from Bangladesh?")} <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </Section>
    </PageShell>
  );
}
