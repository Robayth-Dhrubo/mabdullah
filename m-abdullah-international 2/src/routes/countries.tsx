import { isPublicDestination } from "@/lib/publication";
import { useT as useTranslate, useLocalPath, useLocale } from "@/lib/i18n";
import { useSiteSettings } from "@/lib/use-settings";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, ArrowDown } from "lucide-react";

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
  const active = destinations.filter(isPublicDestination);
  const number = new Intl.NumberFormat(locale);
  const regions = Array.from(
    new Set(active.map((c) => c.region)),
    (name, i) => ({
      id: "region-" + (i + 1),
      name,
      countries: active.filter((c) => c.region === name),
    }),
  );

  return (
    <PageShell
      eyebrow="Countries we work in"
      title="Where our candidates build their careers."
      intro="Opportunities vary by destination. Always check the specific job circular for terms, eligibility and deadlines."
    >
      {regions.length > 1 && (
        <nav
          aria-label={tr("Countries we work in")}
          className="container-x flex flex-wrap gap-2 pt-6"
        >
          {regions.map(({ id, name, countries }) => (
            <a
              key={id}
              href={"#" + id}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-primary/25 bg-secondary/60 px-4 text-sm font-semibold text-primary hover:border-primary"
            >
              {tr(name || "Countries")}{" "}
              <span className="text-xs tabular-nums">
                {number.format(countries.length)}
              </span>
              <ArrowDown aria-hidden className="size-3.5" />
            </a>
          ))}
        </nav>
      )}
      <div className="container-x mt-9 flex flex-wrap gap-x-5 gap-y-10 sm:gap-y-14">
        {regions.map(({ id, name, countries: list }) => (
          <section
            key={id}
            id={id}
            className={
              "min-w-0 grow basis-full scroll-mt-8 target:[&>h2]:text-primary " +
              (list.length === 1 ? "sm:basis-[calc(50%-0.625rem)]" : "")
            }
          >
            <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
              {tr(name || "Countries")}
            </h2>
            <div className="mt-5 flex flex-wrap gap-4">
              {list.map((country) => (
                <article
                  key={country.slug}
                  className="group relative isolate min-h-44 min-w-0 grow basis-full overflow-hidden sm:basis-[calc(50%-0.5rem)] lg:basis-[calc(33.333%-0.75rem)] rounded-2xl focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-4 sm:min-h-60"
                >
                  <img
                    src={country.img}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    width={800}
                    height={1000}
                    className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                  />
                  <div className="absolute inset-0 -z-10 bg-card-overlay" />
                  <div className="flex h-full flex-col justify-between gap-10 bg-linear-to-t from-ink/95 via-ink/45 to-ink/5 p-5">
                    <div className="flex items-center justify-between">
                      <Flag country={country.name} size={36} />
                      <ArrowUpRight
                        aria-hidden
                        className="size-6 text-white drop-shadow-md rtl:-scale-x-100"
                      />
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-semibold !text-ink-foreground">
                        <a
                          className="after:absolute after:inset-0 hover:underline focus-visible:underline"
                          href={localPath(
                            "/countries/" + encodeURIComponent(country.slug),
                          )}
                        >
                          {tr(country.name)}
                        </a>
                      </h3>
                      {country.trades.length ? (
                        <p className="mt-2 text-sm text-ink-foreground">
                          {country.trades.map(tr).join(" · ")}
                        </p>
                      ) : null}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>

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
          {tr("Browse job circulars")}{" "}
          <ArrowUpRight aria-hidden className="size-4 rtl:-scale-x-100" />
        </a>
      </Section>
    </PageShell>
  );
}
