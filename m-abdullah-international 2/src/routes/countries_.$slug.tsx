import {
  createFileRoute,
  defaultStringifySearch,
} from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Archive } from "lucide-react";
import { Flag } from "@/components/site/flag";
import { JobStatusBadge } from "@/components/site/job-status";
import { PageShell } from "@/components/site/page-shell";
import { usePageData } from "@/lib/page-data";
import { useLocalPath, useLocale, useT } from "@/lib/i18n";
import { loadCountry } from "@/lib/page-loaders";

export const Route = createFileRoute("/countries_/$slug")({
  loader: loadCountry,
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.country.name} — M Abdullah International`
          : "M Abdullah International",
      },
    ],
  }),
  component: CountryDetail,
});

export function CountryDetail() {
  const { country, jobs, archiveCount, archiveCountry, sample, notices } =
    usePageData<Awaited<ReturnType<typeof loadCountry>>>();
  const localPath = useLocalPath();
  const number = new Intl.NumberFormat(useLocale());
  const t = useT();
  return (
    <PageShell title={country.name} eyebrow={country.region}>
      <article className="container-x pb-14 pt-5 text-ink sm:pb-20">
        <a
          href={localPath("/countries")}
          className="mb-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline"
        >
          <ArrowLeft aria-hidden className="size-4 rtl:rotate-180" />
          {t("Back to Countries")}
        </a>
        <div className="grid items-start gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-2xl bg-secondary">
              <img
                className="aspect-[5/2] w-full object-cover lg:aspect-[5/4]"
                src={country.img}
                alt=""
                width={800}
                height={640}
              />
              <Flag
                country={country.name}
                size={42}
                className="absolute start-5 top-5"
              />
            </div>
            {country.trades.length > 0 && (
              <div className="mt-6">
                <h2 className="eyebrow text-primary">{t("Trades")}</h2>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {country.trades.map((trade) => (
                    <li
                      key={trade}
                      className="rounded-md bg-secondary px-3 py-1.5 text-sm font-medium"
                    >
                      {t(trade)}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <div className="min-w-0 space-y-8 lg:col-span-7">
            <section>
              <h2 className="font-display text-2xl font-semibold sm:text-3xl">
                {t(sample ? "Sample job circulars" : "Open job circulars")}
              </h2>
              {jobs.length > 0 ? (
                <ul className="mt-4 divide-y border-y">
                  {jobs.map((job) => (
                    <li key={job.slug}>
                      <a
                        href={localPath(
                          "/jobs/" + encodeURIComponent(job.slug),
                        )}
                        className="group flex items-center justify-between gap-4 py-5"
                      >
                        <div className="min-w-0">
                          <JobStatusBadge status={job.status} sample={sample} />
                          <h3 className="mt-3 text-lg font-semibold text-primary group-hover:underline">
                            {t(job.title)}
                          </h3>
                          {!sample && (job.salary || job.deadline) && (
                            <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                              {job.salary && (
                                <bdi translate="no">{job.salary}</bdi>
                              )}
                              {job.deadline && (
                                <span>
                                  {t("Closing date")}{" "}
                                  <bdi translate="no">{job.deadline}</bdi>
                                </span>
                              )}
                            </p>
                          )}
                        </div>
                        <ArrowUpRight
                          aria-hidden
                          className="size-5 shrink-0 text-primary rtl:-scale-x-100"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-4 border-s-2 border-primary/45 bg-secondary/60 px-5 py-4 leading-relaxed">
                  {t(
                    sample && !archiveCount
                      ? "No sample circulars for this destination."
                      : "No open circulars for this destination.",
                  )}
                </p>
              )}
              {archiveCount > 0 && archiveCountry && (
                <a
                  href={
                    localPath("/jobs") +
                    defaultStringifySearch({ country: archiveCountry }) +
                    "#archive"
                  }
                  className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >
                  <Archive aria-hidden className="size-4" />
                  {t("Archive")} · {t("Closed")} ({number.format(archiveCount)})
                </a>
              )}
            </section>
            {notices.length > 0 && (
              <section>
                <h2 className="font-display text-2xl font-semibold sm:text-3xl">
                  {t(sample ? "Sample notices" : "Notices")}
                </h2>
                <ul className="mt-3 divide-y border-t">
                  {notices.map((n) => (
                    <li key={n.id}>
                      <a
                        href={localPath("/notices/" + encodeURIComponent(n.id))}
                        className="flex items-center justify-between gap-3 py-4 font-semibold text-primary hover:underline"
                      >
                        {t(n.title)}
                        <ArrowUpRight
                          aria-hidden
                          className="size-4 shrink-0 rtl:-scale-x-100"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <a
                href={localPath("/jobs")}
                className="inline-flex min-h-12 items-center gap-3 rounded-full bg-primary px-6 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
              >
                {t("All job circulars")}{" "}
                <ArrowRight
                  aria-hidden
                  className="size-4 shrink-0 rtl:rotate-180"
                />
              </a>
              <a
                href={localPath("/process")}
                className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                {t("Process and FAQs")}{" "}
                <ArrowUpRight
                  aria-hidden
                  className="size-4 shrink-0 rtl:-scale-x-100"
                />
              </a>
            </div>
          </div>
        </div>
      </article>
    </PageShell>
  );
}
