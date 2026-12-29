import { byContinent } from "@/lib/countries";
import { photoCredits } from "@/lib/photo-credits";
import { isPublicDestination } from "@/lib/publication";
import { useT as useTranslate, useLocalPath, useLocale } from "@/lib/i18n";
import { useSiteSettings } from "@/lib/use-settings";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, ArrowDown } from "lucide-react";

import { Flag } from "@/components/site/flag";
import { PageShell, PhotoCreditLine } from "@/components/site/page-shell";
import { NoteBand, Section } from "@/components/site/section";
export const Route = createFileRoute("/countries")({
  head: () => ({
    meta: [
      { title: "Target countries | M Abdullah International" },
      {
        name: "description",
        content:
          "The target countries of M Abdullah International for recruiting and sending workers, in Europe, Asia, the Middle East, Africa and the Americas.",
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
  const number = new Intl.NumberFormat(locale);
  const continents = byContinent(destinations.filter(isPublicDestination)).map(
    (continent, i) => ({ ...continent, id: "region-" + (i + 1) }),
  );

  return (
    <PageShell
      eyebrow="International recruitment and manpower deployment"
      title="Target countries,"
      accent="one starting point."
      intro="Opportunities vary by destination. Always check the specific job circular for terms, eligibility and deadlines."
    >
      {continents.length > 1 && (
        <nav
          aria-label={tr("Target countries")}
          className="container-x flex flex-wrap gap-2 pt-6"
        >
          {continents.map(({ id, name, countries }) => (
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
      <div className="container-x mt-9 space-y-14 sm:space-y-20">
        {continents.map(({ id, name, note, groups }) => (
          <section
            key={id}
            id={id}
            className="min-w-0 scroll-mt-8 target:[&>h2]:text-primary"
          >
            <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
              {tr(name || "Countries")}
            </h2>
            {note && <p className="mt-2 text-muted-foreground">{tr(note)}</p>}
            {groups.map(({ region, countries }) =>
              // A heading of its own only where the company divides a continent.
              region === name || !region ? (
                <Cards key={region} countries={countries} heading="h3" />
              ) : (
                <div key={region} className="mt-7 sm:mt-9">
                  <h3 className="font-display text-xl font-semibold text-primary sm:text-2xl">
                    {tr(region)}
                  </h3>
                  <Cards countries={countries} heading="h4" />
                </div>
              ),
            )}
          </section>
        ))}
      </div>

      <Section>
        <NoteBand>
          {tr(
            "Destination lists change with demand and with government approvals. A country shown here does not mean vacancies are open today. The job circulars page is the only place a live vacancy appears.",
          )}
        </NoteBand>
        <a
          href={localPath("/jobs")}
          className="mt-8 inline-flex items-center gap-2 font-semibold text-primary hover:underline"
        >
          {tr("Browse job circulars")}{" "}
          <ArrowUpRight aria-hidden className="size-4 rtl:-scale-x-100" />
        </a>
        <details className="mt-10 border-t pt-5 text-sm text-muted-foreground">
          <summary className="w-fit cursor-pointer font-semibold hover:text-primary">
            {tr("Photo credits")}
          </summary>
          <ul className="mt-4 gap-x-10 leading-relaxed sm:columns-2 lg:columns-3">
            {photoCredits.map((credit) => (
              <li key={credit.country} className="break-inside-avoid py-1">
                {tr(credit.country)}: <PhotoCreditLine credit={credit} />
              </li>
            ))}
          </ul>
        </details>
      </Section>
    </PageShell>
  );
}

function Cards({
  countries,
  heading: Heading,
}: {
  countries: ReturnType<typeof useSiteSettings>["destinations"];
  heading: "h3" | "h4";
}) {
  const localPath = useLocalPath();
  const tr = useTranslate();
  return (
    <div className="mt-5 flex flex-wrap gap-3 sm:gap-4">
      {countries.map((country) => (
        <article
          key={country.slug}
          className={
            "group relative isolate min-h-40 min-w-0 grow basis-[calc(50%-0.375rem)] overflow-hidden sm:basis-[calc(50%-0.5rem)] rounded-2xl focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-4 sm:min-h-60" +
            // Four stand two by two, so none is left alone across the page.
            (countries.length === 4 ? "" : " lg:basis-[calc(33.333%-0.75rem)]")
          }
        >
          <img
            src={country.img}
            alt=""
            loading="lazy"
            decoding="async"
            width={1200}
            height={800}
            className="absolute inset-0 -z-20 h-full w-full object-cover object-[50%_30%] transition-transform duration-500 motion-safe:group-hover:scale-105"
          />
          <div className="flex h-full flex-col justify-between gap-8 bg-linear-to-t from-deep from-5% via-deep/45 via-45% to-transparent p-4 sm:gap-10 sm:p-5">
            <div className="flex items-center justify-between">
              <Flag country={country.name} size={36} />
              <ArrowUpRight
                aria-hidden
                className="size-6 text-white drop-shadow-md rtl:-scale-x-100"
              />
            </div>
            <div>
              <Heading className="font-display text-lg leading-tight font-semibold sm:text-2xl !text-ink-foreground [text-shadow:0_1px_8px_rgb(0_0_0/.45)]">
                <a
                  className="after:absolute after:inset-0 hover:underline focus-visible:underline"
                  href={localPath(
                    "/countries/" + encodeURIComponent(country.slug),
                  )}
                >
                  {tr(country.name)}
                </a>
              </Heading>
              {country.trades.length ? (
                <p className="mt-2 text-xs text-ink-foreground sm:text-sm">
                  {country.trades.map(tr).join(" · ")}
                </p>
              ) : null}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
