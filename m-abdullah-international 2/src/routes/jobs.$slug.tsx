import { useT as useTranslate, useLocalPath } from "@/lib/i18n";
import { jobs_slugLoader } from "@/lib/page-loaders";
import { localePath, useLocale } from "@/lib/i18n";
import { usePageData } from "@/lib/page-data";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

import { Flag } from "@/components/site/flag";
import { JobStatusBadge } from "@/components/site/job-status";
import { PageShell } from "@/components/site/page-shell";
import { NoteBand, Section } from "@/components/site/section";
import { getJobBySlug, getJobs } from "@/api/public";

export const Route = createFileRoute("/jobs/$slug")({
  loader: jobs_slugLoader,
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.job.title} — ${loaderData.job.country} — M Abdullah International`
          : "Job circular — M Abdullah International",
      },
      {
        name: "description",
        content: loaderData?.job.summary ?? "Overseas job circular.",
      },
    ],
  }),
  component: JobDetailPage,
});

export function JobDetailPage() {
  const tr = useTranslate();
  const localPath = useLocalPath();
  const { job, others, sample: jobsAreSample } = usePageData<LoaderData>();
  const applyPath = localePath("/apply", useLocale());
  const canApply =
    !jobsAreSample && (job.status === "open" || job.status === "closing-soon");
  const related = others.filter((other) => other.slug !== job.slug);

  return (
    <PageShell
      breadcrumb={`Home / Job circulars / ${job.country}`}
      eyebrow={`${tr(job.country)} · ${tr(job.category)}`}
      title={job.title}
      intro={job.summary}
    >
      <Section>
        <Link
          to={localPath("/jobs") as "/jobs"}
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> {tr("All job circulars")}
        </Link>

        {jobsAreSample ? (
          <div className="mt-8">
            <NoteBand tone="sample">
              {tr(
                "A sample circular. It shows the fields a real one carries; it is not an open vacancy and cannot be applied to.",
              )}
            </NoteBand>
          </div>
        ) : null}

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-10">
            <Block title="The role">
              <p className="text-base leading-relaxed text-muted-foreground">
                {tr(job.summary)}
              </p>
              {job.posterUrl?.startsWith("https://") && (
                <a
                  href={job.posterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex font-semibold text-primary underline"
                >
                  {tr("View original circular")}
                </a>
              )}
              {job.employer ? (
                <p className="mt-4 text-sm text-muted-foreground">
                  {tr("Employer:")}{" "}
                  <span className="text-ink">{job.employer}</span>
                </p>
              ) : (
                <p className="mt-4 text-sm text-muted-foreground">
                  {tr(
                    "The employer's name is published only where the employer has approved it. Ask the office.",
                  )}
                </p>
              )}
            </Block>

            <Block title="Compensation and terms">
              <dl className="divide-y rounded-2xl border bg-card">
                <Row
                  label="Salary"
                  value={job.salary ?? "Stated by the office"}
                />
                <Row label="Working hours" value={job.hours} />
                <Row label="Contract" value={job.contract} />
                <Row label="Vacancies" value={String(job.vacancies)} />
              </dl>
              <ul className="mt-5 space-y-2.5">
                {job.benefits.map((benefit) => (
                  <li
                    key={tr(benefit)}
                    className="flex items-start gap-2.5 text-sm text-muted-foreground"
                  >
                    <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    {tr(benefit)}
                  </li>
                ))}
              </ul>
            </Block>

            <Block title="Who can apply">
              <ul className="space-y-2.5">
                {job.qualifications.map((item) => (
                  <li
                    key={tr(item)}
                    className="flex items-start gap-2.5 text-sm text-muted-foreground"
                  >
                    <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" />
                    {tr(item)}
                  </li>
                ))}
              </ul>
              <dl className="mt-5 divide-y rounded-2xl border bg-card">
                <Row label="Experience" value={job.experience} />
                {job.age ? <Row label="Age" value={job.age} /> : null}
              </dl>
            </Block>

            <Block title="Documents to bring">
              <ul className="space-y-2.5">
                {job.documents.map((item) => (
                  <li
                    key={tr(item)}
                    className="flex items-start gap-2.5 text-sm text-muted-foreground"
                  >
                    <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" />
                    {tr(item)}
                  </li>
                ))}
              </ul>
            </Block>
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl border bg-card p-7">
              <div className="flex items-center justify-between gap-3">
                <Flag
                  country={job.country}
                  size={36}
                  className="!ring-border"
                />
                <JobStatusBadge sample={jobsAreSample} status={job.status} />
              </div>
              <dl className="mt-6 space-y-4 text-sm">
                <Stat label="Destination" value={job.country} />
                <Stat label="Trade" value={job.category} />
                <Stat label="Interview" value={job.interview} />
                <Stat
                  label="Closing date"
                  value={job.deadline ?? "Stated on the live circular"}
                />
                <Stat label="Published" value={job.publishedOn} />
              </dl>
              {!jobsAreSample && job.status === "closed" ? (
                <p className="mt-7 rounded-xl bg-secondary p-4 text-sm text-muted-foreground">
                  {tr(
                    "This circular is closed. Submit your CV and we will contact you when something in your trade opens.",
                  )}
                </p>
              ) : null}
              <a
                href={
                  canApply
                    ? `${applyPath}?job=${encodeURIComponent(job.slug)}`
                    : applyPath
                }
                className="mt-7 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary font-semibold text-primary-foreground"
              >
                {tr(
                  jobsAreSample
                    ? "Try the application demo"
                    : canApply
                      ? "Apply with your CV"
                      : "Register your CV",
                )}
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={localPath("/contact")}
                className="mt-3 inline-flex h-12 w-full items-center justify-center rounded-full border font-semibold text-ink"
              >
                {tr("Call the office")}
              </a>
            </div>
            <div className="rounded-2xl border bg-card p-7">
              <p className="font-display text-base font-semibold text-ink">
                {tr("Check before you pay")}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {tr(
                  jobsAreSample
                    ? "This example is for review only. Do not pay or travel in response to it."
                    : "This circular is published under recruitment licence RL No. 2205. Nobody is authorised to collect money for it outside our offices. Ask for a receipt for every payment you make.",
                )}
              </p>
            </div>
          </aside>
        </div>
      </Section>

      {related.length ? (
        <Section tone="surface">
          <h2 className="font-display text-2xl font-semibold text-ink">
            {tr(jobsAreSample ? "Other examples" : "Other open circulars")}
          </h2>
          <div className="mt-8 space-y-4">
            {related.map((other) => (
              <Link
                key={other.slug}
                to={localPath("/jobs/$slug") as "/jobs/$slug"}
                params={{ slug: other.slug }}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-card px-6 py-5 transition-colors hover:border-primary/30"
              >
                <div className="flex items-center gap-4">
                  <Flag
                    country={other.country}
                    size={28}
                    className="!ring-border"
                  />
                  <div>
                    <p className="font-display text-base font-semibold text-ink">
                      {tr(other.title)}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {tr(other.country)} · {tr(other.category)}
                    </p>
                  </div>
                </div>
                <JobStatusBadge sample={jobsAreSample} status={other.status} />
              </Link>
            ))}
          </div>
        </Section>
      ) : null}
    </PageShell>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  const tr = useTranslate();
  return (
    <section>
      <h2 className="font-display text-xl font-semibold text-ink">
        {tr(title)}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  const tr = useTranslate();
  return (
    <div className="flex flex-wrap items-baseline justify-between gap-3 px-5 py-4">
      <dt className="text-sm text-muted-foreground">{tr(label)}</dt>
      <dd className="text-sm font-medium text-ink">{tr(value)}</dd>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  const tr = useTranslate();
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-muted-foreground">
        {tr(label)}
      </dt>
      <dd className="mt-1 font-medium text-ink">{tr(value)}</dd>
    </div>
  );
}

/** What the loader hands the page, shared by both languages. */
type LoaderData = Awaited<ReturnType<typeof jobs_slugLoader>>;
