import { useT as useTranslate, useLocalPath } from "@/lib/i18n";
import { EmptySection } from "@/components/site/empty-section";
import { jobs_indexLoader } from "@/lib/page-loaders";
import { usePageData } from "@/lib/page-data";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useMemo, useState } from "react";

import { Flag } from "@/components/site/flag";
import { JobStatusBadge } from "@/components/site/job-status";
import { PageShell } from "@/components/site/page-shell";
import { NoteBand, Section, SectionHead } from "@/components/site/section";
import { getJobs } from "@/api/public";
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
    () => [...new Set(jobs.map((job) => job.country))].sort(),
    [jobs],
  );
  const jobCategoriesInUse = useMemo(
    () => [...new Set(jobs.map((job) => job.category))].sort(),
    [jobs],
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
      breadcrumb="Home / Job circulars"
      eyebrow="Job circulars"
      title={jobsAreSample ? "Sample job circulars" : "Current job circulars"}
      intro={
        jobsAreSample
          ? "Explore the information included in a job circular."
          : "Review the requirements and closing date before applying."
      }
    >
      <Section>
        {jobsAreSample ? (
          <div className="mb-10">
            <NoteBand tone="sample">
              {tr(
                "The circulars below are sample entries that show how a live vacancy is published. Real circulars replace them once the company supplies them — nothing here is open for application.",
              )}
            </NoteBand>
          </div>
        ) : null}
        {!activeJobs.length ? (
          <EmptySection
            title="No open vacancies"
            body="Check back for new job circulars or contact the office to verify an offer."
          />
        ) : (
          <>
            <label className="mb-6 block max-w-xl font-semibold">
              {tr("Search jobs")}
              <input
                className="mt-2 w-full rounded-xl border px-4 py-3 font-normal"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={tr("Job title, trade or country")}
              />
            </label>
            <div className="flex flex-col gap-6 border-b pb-8 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex flex-wrap gap-8">
                <FilterRow
                  label="Destination"
                  options={jobCountries}
                  value={country}
                  onChange={setCountry}
                />
                <FilterRow
                  label="Trade"
                  options={jobCategoriesInUse}
                  value={category}
                  onChange={setCategory}
                />
              </div>
              <p className="shrink-0 text-sm text-muted-foreground">
                {filtered.length} {tr("of")} {activeJobs.length}{" "}
                {tr(jobsAreSample ? "examples" : "active")}
              </p>
            </div>

            {filtered.length ? (
              <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filtered.map((job) => (
                  <JobCard key={job.slug} job={job} sample={jobsAreSample} />
                ))}
              </div>
            ) : (
              <div className="mt-10 rounded-2xl border bg-card p-10 text-center">
                <p className="font-display text-xl font-semibold text-ink">
                  {tr("No circular matches that combination.")}
                </p>
                <p className="mt-3 text-sm text-muted-foreground">
                  {tr(
                    "Clear the filters, or submit your CV and we will contact you when something in your trade opens.",
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setCountry(ALL);
                    setCategory(ALL);
                  }}
                  className="mt-6 font-semibold text-primary hover:underline"
                >
                  {tr("Clear filters")}
                </button>
              </div>
            )}
          </>
        )}{" "}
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
            {tr("Submit your CV")} <ArrowUpRight className="h-4 w-4" />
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

function FilterRow({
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
    <div>
      <p className="eyebrow mb-3 text-muted-foreground">{tr(label)}</p>
      <div className="flex flex-wrap gap-2">
        {[ALL, ...options].map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            aria-pressed={value === option}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
              value === option
                ? "border-primary bg-primary text-primary-foreground"
                : "bg-card text-ink hover:border-primary/40"
            }`}
          >
            {tr(option)}
          </button>
        ))}
      </div>
    </div>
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
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={job.img}
          alt={job.country}
          loading="lazy"
          width={800}
          height={500}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-card-overlay" />
        <p className="absolute bottom-4 left-5 flex items-center gap-2 text-sm font-semibold text-ink-foreground">
          <Flag country={job.country} size={20} /> {tr(job.country)}
        </p>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">
            {tr(job.category)}
          </span>
          <JobStatusBadge status={job.status} sample={sample} />
        </div>
        <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-ink">
          {tr(job.title)}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {tr(job.summary)}
        </p>
        <div className="mt-auto flex items-center justify-between border-t pt-5 text-sm">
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
