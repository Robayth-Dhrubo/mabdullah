import { useT as useTranslate, useLocalPath } from "@/lib/i18n";
import { EmptySection } from "@/components/site/empty-section";
import { jobs_indexLoader } from "@/lib/page-loaders";
import { usePageData } from "@/lib/page-data";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Search } from "lucide-react";
import { useMemo, useState } from "react";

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

export function JobsPage() {
  const localPath = useLocalPath();
  const tr = useTranslate();
  const { jobs, sample: jobsAreSample } = usePageData<LoaderData>();
  const [search, setSearch] = useState("");
  const [country, setCountry] = useState(ALL);
  const [category, setCategory] = useState(ALL);

  const activeJobs = useMemo(
    () => jobs.filter((job) => job.status !== "closed"),
    [jobs],
  );
  const archivedJobs = useMemo(
    () => jobs.filter((job) => job.status === "closed"),
    [jobs],
  );
  const jobCountries = useMemo(
    () => [...new Set(activeJobs.map((job) => job.country))].sort(),
    [activeJobs],
  );
  const jobCategoriesInUse = useMemo(
    () => [...new Set(activeJobs.map((job) => job.category))].sort(),
    [activeJobs],
  );

  const filtered = useMemo(
    () =>
      activeJobs.filter(
        (job) =>
          [
            job.title,
            job.category,
            job.country,
            job.summary,
            tr(job.title),
            tr(job.category),
            tr(job.country),
            tr(job.summary),
          ]
            .join(" ")
            .toLowerCase()
            .includes(search.trim().toLowerCase()) &&
          (country === ALL || job.country === country) &&
          (category === ALL || job.category === category),
      ),
    [activeJobs, country, category, search, tr],
  );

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
        {!activeJobs.length ? (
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
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder={tr("Job title, trade or country")}
                  />
                </span>
              </label>
              <JobFilter
                label="Destination"
                options={jobCountries}
                value={country}
                onChange={setCountry}
              />
              <JobFilter
                label="Trade"
                options={jobCategoriesInUse}
                value={category}
                onChange={setCategory}
              />
            </div>
            <div className="mt-3 flex min-h-11 items-center justify-between gap-2 text-sm">
              <p role="status" className="text-muted-foreground">
                {filtered.length} {tr("of")} {activeJobs.length}{" "}
                {tr(jobsAreSample ? "examples" : "active")}
              </p>
              {(search || country !== ALL || category !== ALL) && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setCountry(ALL);
                    setCategory(ALL);
                  }}
                  className="min-h-11 font-semibold text-primary hover:underline"
                >
                  {tr("Clear filters")}
                </button>
              )}
            </div>
            {filtered.length ? (
              <div className="mt-2 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {filtered.map((job) => (
                  <JobCard key={job.slug} job={job} sample={jobsAreSample} />
                ))}
              </div>
            ) : (
              <div className="mt-2 rounded-2xl border bg-card p-8 text-center">
                <p className="font-display text-xl font-semibold text-ink">
                  {tr("No circular matches that combination.")}
                </p>
              </div>
            )}
          </>
        )}
      </Section>

      {archivedJobs.length ? (
        <Section tone="surface">
          <SectionHead
            eyebrow="Archive"
            title="Closed circulars."
            intro="Kept for reference. These are not open and cannot be applied to."
          />
          <div className="mt-8 space-y-4">
            {archivedJobs.map((job) => (
              <Link
                key={job.slug}
                to={localPath("/jobs/$slug") as "/jobs/$slug"}
                params={{ slug: job.slug }}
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
              </Link>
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
  options: string[];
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
        {[ALL, ...options].map((option) => (
          <option key={option} value={option}>
            {tr(option)}
          </option>
        ))}
      </select>
    </label>
  );
}

function JobCard({ job, sample }: { job: Job; sample: boolean }) {
  const tr = useTranslate();
  const localPath = useLocalPath();
  return (
    <Link
      to={localPath("/jobs/$slug") as "/jobs/$slug"}
      params={{ slug: job.slug }}
      className="group flex flex-col overflow-hidden rounded-2xl border bg-card transition-colors hover:border-primary/30"
    >
      <div className="relative aspect-[5/2] sm:aspect-[2/1] overflow-hidden">
        <img
          src={job.img}
          alt=""
          loading="lazy"
          width={800}
          height={500}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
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
            {job.vacancies} {tr("vacancies")}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-primary">
            {tr("View circular")} <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
}

/** What the loader hands the page, shared by both languages. */
type LoaderData = Awaited<ReturnType<typeof jobs_indexLoader>>;
