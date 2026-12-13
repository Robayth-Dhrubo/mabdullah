import { useT as useTranslate } from "@/lib/i18n";
import { createFileRoute } from "@tanstack/react-router";
import { AlertCircle } from "lucide-react";

import { useLocalized } from "@/lib/i18n";
import { PageShell } from "@/components/site/page-shell";
import { NoteBand, Section, SectionHead } from "@/components/site/section";
import { relatedBusinesses as rawRelatedBusinesses } from "@/lib/businesses";

export const Route = createFileRoute("/related-businesses")({
  head: () => ({
    meta: [
      { title: "Related Businesses — M Abdullah International" },
      {
        name: "description",
        content:
          "Fast Fly, our travel sister concern, and Mahbub Technical Services Est. in the UAE — separate businesses with their own licences.",
      },
    ],
  }),
  component: RelatedBusinessesPage,
});

export function RelatedBusinessesPage() {
  const tr = useTranslate();
  const relatedBusinesses = useLocalized(rawRelatedBusinesses);
  return (
    <PageShell
      breadcrumb="Home / Related businesses"
      eyebrow="Related businesses"
      title="Two other companies in the group."
      intro="They share ownership with us, not credentials. Each operates in its own name, under its own licence, with its own contact details."
    >
      <Section>
        <div className="space-y-10">
          {relatedBusinesses.map((business) => (
            <article
              key={business.name}
              className="overflow-hidden rounded-2xl border bg-card lg:flex"
            >
              <img
                src={business.img}
                alt={business.name}
                loading="lazy"
                width={800}
                height={600}
                className="h-56 w-full object-cover lg:h-auto lg:w-80"
              />
              <div className="flex-1 p-8 md:p-10">
                <p className="eyebrow text-primary">{business.country}</p>
                <h2 className="mt-3 font-display text-2xl font-semibold text-ink">
                  {business.name}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {business.tagline}
                </p>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
                  {business.intro}
                </p>

                <div className="mt-7 grid gap-7 sm:grid-cols-2">
                  <div>
                    <p className="eyebrow text-muted-foreground">
                      {tr("Services")}
                    </p>
                    <ul className="mt-3 space-y-2">
                      {business.services.map((service) => (
                        <li
                          key={service}
                          className="flex items-start gap-2.5 text-sm text-ink"
                        >
                          <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" />
                          {service}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="eyebrow text-muted-foreground">
                      {tr("Its own credentials")}
                    </p>
                    <ul className="mt-3 space-y-2">
                      {business.credentials.map((credential) => (
                        <li
                          key={credential}
                          className="flex items-start gap-2.5 text-sm text-ink"
                        >
                          <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                          {credential}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                      {business.credentialNote}
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="surface">
        <div className="max-w-3xl">
          <SectionHead
            eyebrow="Why we separate them"
            title="One licence does not cover another company."
          />
          <div className="mt-8 space-y-5">
            <div className="flex items-start gap-4 rounded-2xl border bg-card p-7">
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-gold"
                strokeWidth={1.75}
              />
              <p className="text-sm leading-relaxed text-ink">
                {tr(
                  "A travel agency accreditation is not a recruitment licence, and a UAE technical services licence does not authorise recruitment anywhere. Presenting them together would overstate what each company is permitted to do — so this page keeps them apart.",
                )}
              </p>
            </div>
            <NoteBand>
              {tr(
                "Recruitment enquiries go to M Abdullah International under RL No. 2205. Travel and ticketing enquiries go to Fast Fly. Construction and maintenance work in the UAE goes to Mahbub Technical Services Est.",
              )}
            </NoteBand>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
