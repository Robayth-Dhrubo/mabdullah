import { PublishedText } from "@/components/site/published-text";
import {
  createFileRoute,
  defaultStringifySearch,
} from "@tanstack/react-router";
import { LocalDate } from "@/components/site/local-date";
import {
  Archive,
  ArrowUpRight,
  ClipboardCheck,
  Plane,
  Search,
} from "lucide-react";
import {
  ActionLink,
  Band,
  Feature,
  Head,
  IconBadge,
  TextLink,
  useOfficeActions,
} from "@/components/site/blocks";
import { Flag } from "@/components/site/flag";
import { JobStatusBadge } from "@/components/site/job-status";
import { PageShell } from "@/components/site/page-shell";
import { tradeIconFor } from "@/components/site/trade-icon-for";
import { byContinent } from "@/lib/countries";
import { usePageData } from "@/lib/page-data";
import { useLocalPath, useLocale, useT } from "@/lib/i18n";
import { loadCountry } from "@/lib/page-loaders";

export const Route = createFileRoute("/countries_/$slug")({
  loader: loadCountry,
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.country.name} | M Abdullah International`
          : "M Abdullah International",
      },
    ],
  }),
  component: CountryDetail,
});

const stages = [
  { icon: Search, title: "Find and check" },
  { icon: ClipboardCheck, title: "Apply and assess" },
  { icon: Plane, title: "Prepare and travel" },
];

export function CountryDetail() {
  const {
    country,
    jobs,
    archiveCount,
    archiveCountry,
    notices,
    nearby = [],
  } = usePageData<Awaited<ReturnType<typeof loadCountry>>>();
  const localPath = useLocalPath();
  const number = new Intl.NumberFormat(useLocale());
  const t = useT();
  const { chat, call } = useOfficeActions();
  const note = byContinent([country])[0]?.note;
  const heading =
    "text-[clamp(1.75rem,3vw,2.5rem)] font-normal leading-[1.1] text-ink";
  return (
    <PageShell
      title={country.name}
      eyebrow={country.region}
      {...(note ? { intro: note } : {})}
      image={country.img}
      imagePosition="50% 28%"
      actions={[
        { label: "Submit your CV", href: "/apply" },
        { label: "All job circulars", href: "/jobs" },
      ]}
    >
      <Band>
        <div
          className={`grid items-start gap-12 lg:gap-16 ${country.trades.length ? "md:grid-cols-2" : ""}`}
        >
          {country.trades.length > 0 && (
            <section>
              <div className="flex items-center gap-4">
                <Flag
                  country={country.name}
                  size={48}
                  className="!ring-border"
                />
                <h2 className={heading}>{t("Trades")}</h2>
              </div>
              <ul className="mt-8 grid grid-cols-2 gap-4">
                {country.trades.map((trade) => (
                  <li
                    key={trade}
                    className="flex min-h-40 flex-col justify-between gap-6 rounded-[1.5rem] bg-secondary p-5 last:odd:col-span-2 sm:p-6"
                  >
                    <IconBadge icon={tradeIconFor(trade)} large />
                    <span className="font-display text-xl leading-tight text-ink">
                      {t(trade)}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}
          <div className="min-w-0 space-y-12">
            <section>
              <h2 className={`${heading} flex min-h-9 items-center`}>
                {t("Open job circulars")}
              </h2>
              {jobs.length > 0 ? (
                <ul className="mt-8 space-y-4">
                  {jobs.map((job) => (
                    <li key={job.slug}>
                      <a
                        href={localPath(
                          "/jobs/" + encodeURIComponent(job.slug),
                        )}
                        className="group flex items-start justify-between gap-4 rounded-[1.5rem] border bg-card p-6 transition-shadow hover:shadow-soft"
                      >
                        <div className="min-w-0">
                          <JobStatusBadge status={job.status} />
                          <h3 className="mt-3 text-xl font-normal leading-snug text-ink group-hover:text-primary">
                            {t(job.title)}
                          </h3>
                          {(job.salary || job.deadline) && (
                            <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-muted-foreground">
                              {job.salary && (
                                <PublishedText value={job.salary} />
                              )}
                              {job.deadline && (
                                <span>
                                  {t("Closing date")}{" "}
                                  <LocalDate value={job.deadline} />
                                </span>
                              )}
                            </p>
                          )}
                        </div>
                        <ArrowUpRight
                          aria-hidden
                          className="size-6 shrink-0 text-primary/50 group-hover:text-primary rtl:-scale-x-100"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-8 rounded-[1.5rem] bg-panel p-7 text-white sm:p-9">
                  <p className="max-w-sm font-display text-2xl leading-snug">
                    {t("No open circulars for this destination.")}
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    {call && <ActionLink action={call} tone="white" />}
                    {chat && <ActionLink action={chat} tone="outline" />}
                  </div>
                </div>
              )}
              {archiveCount > 0 && archiveCountry && (
                <a
                  href={
                    localPath("/jobs") +
                    defaultStringifySearch({ country: archiveCountry }) +
                    "#archive"
                  }
                  className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-primary hover:underline"
                >
                  <Archive aria-hidden className="size-4" />
                  {t("Archive")} · {t("Closed")} ({number.format(archiveCount)})
                </a>
              )}
            </section>
            {notices.length > 0 && (
              <section>
                <h2 className={heading}>{t("Notices")}</h2>
                <ul className="mt-5 divide-y border-y">
                  {notices.map((n) => (
                    <li key={n.id}>
                      <a
                        href={localPath("/notices/" + encodeURIComponent(n.id))}
                        className="group flex items-center justify-between gap-4 py-5 text-lg font-semibold text-ink hover:text-primary"
                      >
                        {t(n.title)}
                        <ArrowUpRight
                          aria-hidden
                          className="size-5 shrink-0 text-primary/50 group-hover:text-primary rtl:-scale-x-100"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </Band>

      <Band tone="ink">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div>
            <Head
              light
              eyebrow="How it works"
              small
              title="Seven clear steps."
            />
            <div className="mt-8">
              <ActionLink
                action={{ label: "Process and FAQs", href: "/process" }}
                tone="outline"
              />
            </div>
          </div>
          <ul className="grid gap-8 sm:grid-cols-3 lg:pt-10">
            {stages.map((stage) => (
              <li key={stage.title}>
                <Feature light {...stage} />
              </li>
            ))}
          </ul>
        </div>
      </Band>

      <Band tone="sand">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <Head eyebrow="Destinations" title="Target countries" />
          <TextLink label="All destinations" href="/countries" />
        </div>
        {nearby.length > 0 && (
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:grid-cols-3 sm:gap-4">
            {nearby.map((other) => (
              <li
                key={other.slug}
                className="group relative isolate flex min-h-40 flex-col justify-between overflow-hidden rounded-[1.5rem] p-4 sm:p-5 focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-4 sm:min-h-72"
              >
                <img
                  src={other.img}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                />
                <div className="absolute inset-0 -z-10 bg-linear-to-t from-deep via-deep/20 to-transparent" />
                <Flag country={other.name} size={36} />
                <h3 className="text-lg font-normal !text-white sm:text-2xl">
                  <a
                    className="outline-none after:absolute after:inset-0"
                    href={localPath(
                      "/countries/" + encodeURIComponent(other.slug),
                    )}
                  >
                    {t(other.name)}
                  </a>
                </h3>
              </li>
            ))}
          </ul>
        )}
      </Band>
    </PageShell>
  );
}
