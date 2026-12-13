import { useT as useTranslate, useLocalPath } from "@/lib/i18n";
import { localePath, useLocale, useLocalized } from "@/lib/i18n";
import { useSiteSettings } from "@/lib/use-settings";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import { Flag } from "@/components/site/flag";
import { PageShell } from "@/components/site/page-shell";
import { NoteBand, Section } from "@/components/site/section";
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
            <h2 className="text-3xl font-semibold">
              {region}{" "}
              <span className="text-xl text-muted-foreground">
                ({list.length})
              </span>
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((country) => (
                <article
                  key={country.name}
                  className="group relative isolate min-h-52 overflow-hidden rounded-2xl sm:min-h-64"
                >
                  <img
                    src={country.img}
                    alt=""
                    loading="lazy"
                    width={800}
                    height={1000}
                    className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 -z-10 bg-card-overlay" />
                  <div className="flex h-full flex-col justify-between gap-10 bg-linear-to-t from-ink/75 to-transparent p-5">
                    <div className="flex justify-end">
                      <Flag country={country.name} size={40} />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-semibold !text-ink-foreground">
                        <a
                          className="after:absolute after:inset-0 hover:underline focus-visible:underline"
                          href={localePath(
                            "/countries/" + encodeURIComponent(country.slug),
                            locale,
                          )}
                        >
                          {tr(country.name)}
                        </a>
                      </h3>
                      {country.trades.length ? (
                        <p className="mt-2 text-sm text-ink-foreground">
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
          <div className="space-y-5">
            {targetMarkets.map((market) => (
              <article
                key={market.name}
                className="group relative flex flex-col overflow-hidden rounded-2xl border bg-card sm:flex-row"
              >
                <img
                  src={market.img}
                  alt=""
                  loading="lazy"
                  width={600}
                  height={400}
                  className="h-48 w-full object-cover sm:h-auto sm:w-64"
                />
                <div className="flex flex-1 flex-col justify-center gap-3 p-7">
                  <Flag
                    country={market.name}
                    size={36}
                    className="!ring-border"
                  />
                  <h3 className="font-display text-2xl font-semibold text-ink">
                    <a
                      className="inline-flex items-center gap-2 after:absolute after:inset-0 group-hover:text-primary focus-visible:underline"
                      href={localPath(
                        "/countries/" + encodeURIComponent(market.slug),
                      )}
                    >
                      {tr(market.name)}{" "}
                      <ArrowUpRight className="size-5 text-primary" />
                    </a>
                  </h3>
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
