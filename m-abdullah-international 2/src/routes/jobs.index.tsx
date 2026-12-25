import { useT as useTranslate, useLocale, useLocalPath } from "@/lib/i18n";
import { EmptySection } from "@/components/site/empty-section";
import { jobs_indexLoader } from "@/lib/page-loaders";
import { usePageData } from "@/lib/page-data";
import {
  createFileRoute,
  defaultStringifySearch,
  useRouter,
  useRouterState,
} from "@tanstack/react-router";
import { ArrowUpRight, Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { Flag } from "@/components/site/flag";
import { JobStatusBadge } from "@/components/site/job-status";
import { PageShell } from "@/components/site/page-shell";
import { Section, SectionHead } from "@/components/site/section";
import type { Job } from "@/lib/domain";

export const Route = createFileRoute("/jobs/")({
  loader: jobs_indexLoader,
  head: () => ({
    meta: [
      { title: "Job Circulars — M Abdullah International" },
      {
        name: "description",
        content:
          "Current overseas job circulars from M Abdullah International (RL No. 2205), with destination, trade, requirements and how to apply.",
      },
    ],
  }),
  component: JobsPage,
});

const ALL = "All";

// Match keywords independently, in the original circular or its translation.
// Drop Latin accents and optional Arabic vowel marks, keeping Bengali signs.
function words(value: string) {
  return value
    .normalize("NFKC")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f\u064b-\u065f\u0640]/gu, "")
    .normalize("NFC")
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, " ")
    .trim();
}

type Filter = { country: string; trade: string; q: string };

function choices(jobs: Job[], field: "country" | "category") {
  const open = new Set(
    jobs.filter((job) => job.status !== "closed").map((job) => job[field]),
  );
  return Array.from(new Set(jobs.map((job) => job[field])))
    .sort()
    .map((value) => ({ value, archived: !open.has(value) }));
}

export function JobsPage() {
  const localPath = useLocalPath();
  const tr = useTranslate();
  const locale = useLocale();
  const number = new Intl.NumberFormat(locale);
  const { jobs, sample: jobsAreSample } = usePageData<LoaderData>();
  const published = useMemo(
    () => jobs.filter((job) => job.status !== "draft"),
    [jobs],
  );
  const countries = useMemo(() => choices(published, "country"), [published]);
  const trades = useMemo(() => choices(published, "category"), [published]);
  const router = useRouter();
  const params = useRouterState({
    select: (state) =>
      state.location.search as Partial<Record<keyof Filter, unknown>>,
  });
  const [filters, setFilters] = useState<Filter>(() => ({
    country: countries.find((c) => c.value === params.country)?.value ?? ALL,
    trade: trades.find((t) => t.value === params.trade)?.value ?? ALL,
    q: typeof params.q === "string" ? params.q.slice(0, 120) : "",
  }));
  const pending = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(pending.current), []);

  // Update the list immediately. Replace the current history entry so that
  // Back from a circular and a language switch both keep the search.
  function update(next: Filter) {
    setFilters(next);
    clearTimeout(pending.current);
    function save() {
      pending.current = undefined;
      const result = { ...params };
      for (const key of ["country", "trade", "q"] as const) {
        const value = next[key].trim();
        if (!value || (key !== "q" && value === ALL)) delete result[key];
        else result[key] = value;
      }
      void router.navigate({
        href: localPath("/jobs") + defaultStringifySearch(result),
        replace: true,
        resetScroll: false,
      });
    }
    if (next.q && next.q !== filters.q) pending.current = setTimeout(save, 280);
    else save();
  }

  const { country, trade, q } = filters;
  const filtering = Boolean(q || country !== ALL || trade !== ALL);
  const index = useMemo(
    () =>
      published.map((job) => ({
        job,
        text: words(
          [job.title, job.category, job.country, job.summary]
            .flatMap((text) => [text, tr(text)])
            .join(" "),
        ),
      })),
    [published, tr],
  );
  const terms = words(q).split(" ").filter(Boolean);
  const matches = index
    .filter(
      ({ job, text }) =>
        (country === ALL || job.country === country) &&
        (trade === ALL || job.category === trade) &&
        terms.every((term) => text.includes(term)),
    )
    .map(({ job }) => job);
  const filtered = matches.filter((job) => job.status !== "closed");
  const archivedJobs = matches.filter((job) => job.status === "closed");
  const activeCount = published.filter((job) => job.status !== "closed").length;
  const resultLabel = jobsAreSample ? tr("examples") : tr("Open");

  return (
    <PageShell
      title={jobsAreSample ? "Sample job circulars" : "Current job circulars"}
      intro={
        jobsAreSample
          ? "These jobs are examples only. Applications are closed."
          : "Review the requirements and closing date before applying."
      }
    >
      <Section>
        {!published.length ? (
          <EmptySection
            title="No open vacancies"
            body="Check back for new job circulars or contact the office to verify an offer."
          />
        ) : (
          <>
            <div
              role="search"
              aria-label={tr("Search jobs")}
              className="grid grid-cols-2 items-end gap-3 md:grid-cols-[2fr_1fr_1fr] md:gap-5"
            >
              <label className="col-span-2 text-sm font-semibold md:col-span-1">
                {tr("Search jobs")}
                <span className="relative mt-1.5 block">
                  <Search
                    aria-hidden="true"
                    className="absolute start-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
                  />
                  <input
                    className="h-12 w-full rounded-xl border border-ink/25 bg-card ps-11 pe-3 text-base font-normal placeholder:text-muted-foreground"
                    type="search"
                    value={q}
                    maxLength={120}
                    onBlur={() => {
                      if (pending.current !== undefined) update(filters);
                    }}
                    onChange={(e) => update({ ...filters, q: e.target.value })}
                    placeholder={tr("Job title, trade or country")}
                  />
                </span>
              </label>
              <JobFilter
                label="Destination"
                options={countries}
                value={country}
                onChange={(value) => update({ ...filters, country: value })}
              />
              <JobFilter
                label="Trade"
                options={trades}
                value={trade}
                onChange={(value) => update({ ...filters, trade: value })}
              />
            </div>
            <div className="mt-3 flex min-h-11 flex-wrap items-center justify-between gap-x-3 gap-y-1 text-sm">
              <p
                role="status"
                aria-atomic="true"
                className="flex flex-wrap items-center gap-x-3 gap-y-1 text-muted-foreground"
              >
                {activeCount > 0 &&
                  (filtered.length > 0 || archivedJobs.length === 0) && (
                    <span>
                      {locale === "en" ? (
                        <>
                          {number.format(filtered.length)} of{" "}
                          {number.format(activeCount)}{" "}
                          {jobsAreSample ? tr("examples") : tr("active")}
                        </>
                      ) : (
                        <>
                          {resultLabel}{" "}
                          <bdi dir="ltr">
                            {number.format(filtered.length)} /{" "}
                            {number.format(activeCount)}
                          </bdi>
                        </>
                      )}
                    </span>
                  )}
                {archivedJobs.length > 0 && (
                  <a
                    className="inline-flex min-h-10 items-center gap-1.5 font-semibold text-primary underline-offset-4 hover:underline"
                    href="#archive"
                  >
                    {tr("Archive")}{" "}
                    <span className="rounded-full bg-secondary px-2 text-xs">
                      {number.format(archivedJobs.length)}
                    </span>
                  </a>
                )}
              </p>
              {filtering && (
                <button
                  type="button"
                  onClick={() => update({ q: "", country: ALL, trade: ALL })}
                  className="min-h-11 font-semibold text-primary hover:underline"
                >
                  {tr("Clear filters")}
                </button>
              )}
            </div>
            {filtered.length ? (
              <div
                className={
                  "mt-2 grid gap-5 " +
                  (filtered.length < 2
                    ? "max-w-2xl"
                    : filtered.length === 2
                      ? "md:grid-cols-2"
                      : "md:grid-cols-2 lg:grid-cols-3")
                }
              >
                {filtered.map((job) => (
                  <JobCard key={job.slug} job={job} sample={jobsAreSample} />
                ))}
              </div>
            ) : !archivedJobs.length ? (
              <div className="mt-2 rounded-2xl border bg-card p-8 text-center">
                <p className="font-display text-xl font-semibold text-ink">
                  {tr("No circular matches that combination.")}
                </p>
              </div>
            ) : !filtering ? (
              <EmptySection
                title="No open vacancies"
                body="Check back for new job circulars or contact the office to verify an offer."
              />
            ) : null}
          </>
        )}
      </Section>

      {archivedJobs.length ? (
        <Section id="archive" tone="surface">
          <SectionHead
            eyebrow="Archive"
            title="Closed circulars."
            intro="Kept for reference. These are not open and cannot be applied to."
          />
          <div className="mt-8 space-y-4">
            {archivedJobs.map((job) => (
              <a
                key={job.slug}
                href={localPath("/jobs/" + encodeURIComponent(job.slug))}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-card px-6 py-5 transition-colors hover:border-primary/30"
              >
                <div className="flex items-center gap-4">
                  <Flag
                    country={job.country}
                    size={28}
                    className="!ring-border"
                  />
                  <div>
                    <p className="font-display text-base font-semibold text-ink">
                      {tr(job.title)}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {tr(job.country)} · {tr(job.category)}
                    </p>
                  </div>
                </div>
                <JobStatusBadge status={job.status} sample={jobsAreSample} />
              </a>
            ))}
          </div>
        </Section>
      ) : null}

      <Section>
        <div className="flex flex-wrap gap-6">
          <a
            href={localPath("/apply")}
            className="inline-flex items-center gap-2 font-semibold text-primary hover:underline"
          >
            {tr(jobsAreSample ? "Try the application demo" : "Submit your CV")}{" "}
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href={localPath("/notices")}
            className="inline-flex items-center gap-2 font-semibold text-primary hover:underline"
          >
            {tr("Interview announcements")} <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </Section>
    </PageShell>
  );
}

function JobFilter({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: string; archived: boolean }[];
  value: string;
  onChange: (next: string) => void;
}) {
  const tr = useTranslate();
  return (
    <label className="min-w-0 text-sm font-semibold">
      {tr(label)}
      <select
        className="mt-1.5 block h-12 w-full truncate rounded-xl border border-ink/25 bg-card px-3 text-base font-normal"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        <option value={ALL}>{tr(ALL)}</option>
        {options.map(({ value, archived }) => (
          <option key={value} value={value}>
            {tr(value)}
            {archived ? " · " + tr("Closed") : ""}
          </option>
        ))}
      </select>
    </label>
  );
}

function JobCard({ job, sample }: { job: Job; sample: boolean }) {
  const tr = useTranslate();
  const localPath = useLocalPath();
  const locale = useLocale();
  return (
    <a
      href={localPath("/jobs/" + encodeURIComponent(job.slug))}
      className="group flex flex-col overflow-hidden rounded-2xl border bg-card transition-[border-color,box-shadow] hover:border-primary/40 hover:shadow-soft"
    >
      <div className="relative aspect-[5/2] max-h-64 overflow-hidden bg-ink">
        <img
          src={job.img}
          alt=""
          loading="lazy"
          width={800}
          height={500}
          className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-card-overlay" />
        <p className="absolute bottom-4 start-5 flex items-center gap-2 text-sm font-semibold text-ink-foreground">
          <Flag country={job.country} size={20} /> {tr(job.country)}
        </p>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">
            {tr(job.category)}
          </span>
          <JobStatusBadge status={job.status} sample={sample} />
        </div>
        <h2 className="mt-3 font-display text-xl font-semibold leading-snug text-ink group-hover:text-primary">
          {tr(job.title)}
        </h2>
        <p className="mt-2 mb-4 text-[0.95rem] leading-relaxed text-muted-foreground">
          {tr(job.summary)}
        </p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t pt-4 text-sm">
          <span className="text-muted-foreground">
            <span>
              {new Intl.NumberFormat(locale).format(job.vacancies)}{" "}
              {tr("vacancies")}
            </span>
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-primary">
            {tr("View circular")} <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </a>
  );
}

/** What the loader hands the page, shared by both languages. */
type LoaderData = Awaited<ReturnType<typeof jobs_indexLoader>>;
