import { useT as useTranslate, useLocalPath } from "@/lib/i18n";
import { localePath, useLocale, useLocalized } from "@/lib/i18n";
import { useSiteSettings } from "@/lib/use-settings";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { Flag } from "@/components/site/flag";
import { PageShell } from "@/components/site/page-shell";
import { NoteBand, Section, SectionHead } from "@/components/site/section";
export const Route = createFileRoute("/countries")({
  head: () => ({
    meta: [
      { title: "Countries We Work In — M Abdullah International" },
      {
        name: "description",
        content:
          "Destination countries across the Gulf, Europe and Asia where M Abdullah International places skilled, semi-skilled and general workers.",
      },
    ],
  }),
  component: CountriesPage,
});

export function CountriesPage() {
  const localPath = useLocalPath();
  const tr = useTranslate();
  const locale = useLocale();
  const { destinations } = useSiteSettings();
  const active = destinations.filter((c) => !c.isTarget);
  const regions = Array.from(new Set(active.map((c) => c.region)));
  const regionOrder = useLocalized(regions);
  const byRegion = useLocalized(
    regions.map((region) => active.filter((c) => c.region === region)),
  );
  const targetMarkets = useLocalized(destinations.filter((c) => c.isTarget));
  return (
    <PageShell
      breadcrumb="Home / Countries"
      eyebrow="Countries we work in"
      title="Where our candidates build their careers."
      intro="Opportunities vary by destination. Always check the specific job circular for terms, eligibility and deadlines."
    >
      {regionOrder.map((region, index) => {
        // Region names come from the localised list; the lookup still keys off
        // the English name, which is also the flag and slug key.
        const list = byRegion[index] ?? [];
        if (!list.length) return null;

        return (
          <Section key={region} tone={index % 2 === 1 ? "surface" : "default"}>
            <SectionHead
              eyebrow={region}
              title={region + " · " + list.length}
            />
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((country) => (
                <article
                  key={country.name}
                  className="group relative isolate aspect-[4/5] overflow-hidden rounded-2xl"
                >
                  <img
                    src={country.img}
                    alt={`${country.name} landmark`}
                    loading="lazy"
                    width={800}
                    height={1000}
                    className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 -z-10 bg-card-overlay" />
                  <div className="flex h-full flex-col justify-between p-5">
                    <div className="flex items-start justify-between gap-2">
                      <span className="rounded-full bg-ink-foreground/15 px-3 py-1 text-[0.68rem] font-semibold text-ink-foreground backdrop-blur-md">
                        {country.region}
                      </span>
                      <Flag country={country.name} size={40} />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-semibold !text-ink-foreground">
                        <a
                          className="hover:underline"
                          href={localePath(
                            "/countries/" + encodeURIComponent(country.slug),
                            locale,
                          )}
                        >
                          {tr(country.name)}
                        </a>
                      </h3>
                      {country.trades.length ? (
                        <p className="mt-2 text-sm text-ink-foreground/75">
                          {country.trades.join(" · ")}
                        </p>
                      ) : null}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </Section>
        );
      })}

      {targetMarkets.length ? (
        <Section tone="surface">
          <SectionHead
            eyebrow="Target markets"
            title="Markets we are working towards."
            intro="These are not active destinations. We list them openly so nobody mistakes an ambition for an opportunity."
          />
          <div className="mt-8 space-y-5">
            {targetMarkets.map((market) => (
              <article
                key={market.name}
                className="flex flex-col overflow-hidden rounded-2xl border bg-card sm:flex-row"
              >
                <img
                  src={market.img}
                  alt={`${market.name} landmark`}
                  loading="lazy"
                  width={600}
                  height={400}
                  className="h-48 w-full object-cover sm:h-auto sm:w-64"
                />
                <div className="flex flex-1 flex-col justify-center gap-3 p-7">
                  <div className="flex items-center gap-3">
                    <Flag
                      country={market.name}
                      size={36}
                      className="!ring-border"
                    />
                    <span className="rounded-full bg-gold/15 px-3 py-1 text-[0.68rem] font-semibold text-ink">
                      {tr("Additional target market")}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-ink">
                    {tr(market.name)}
                  </h3>
                  <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
                    {tr(market.name)}{" "}
                    {tr(
                      "is a target market, not an active destination. Opportunities will be listed here once operations and vacancies are verified.",
                    )}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Section>
      ) : null}

      <Section>
        <NoteBand>
          {tr(
            "Destination lists change with demand and with government approvals. A country shown here does not mean vacancies are open today — the job circulars page is the only place a live vacancy appears.",
          )}
        </NoteBand>
        <a
          href={localPath("/jobs")}
          className="mt-8 inline-flex items-center gap-2 font-semibold text-primary hover:underline"
        >
          {tr("See current job circulars")} <ArrowUpRight className="h-4 w-4" />
        </a>
      </Section>
    </PageShell>
  );
}
