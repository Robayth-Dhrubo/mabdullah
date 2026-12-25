import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  FileText,
  Gift,
  MessageCircle,
  ShieldCheck,
  UserCheck,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";

import {
  ActionLink,
  Band,
  Head,
  IconBadge,
  useOfficeActions,
} from "@/components/site/blocks";
import { Flag } from "@/components/site/flag";
import { JobStatusBadge } from "@/components/site/job-status";
import { PageShell } from "@/components/site/page-shell";
import { useLocale, useLocalPath, useT } from "@/lib/i18n";
import { usePageData } from "@/lib/page-data";
import { jobs_slugLoader } from "@/lib/page-loaders";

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
  const tr = useT();
  const localPath = useLocalPath();
  const { job, others } = usePageData<LoaderData>();
  const { chat } = useOfficeActions();
  const number = new Intl.NumberFormat(useLocale());
  const canApply = job.status === "open" || job.status === "closing-soon";
  const related = others.filter((other) => other.slug !== job.slug);
  const apply = {
    label: canApply ? "Apply with your CV" : "Register your CV",
    href: canApply ? "/apply?job=" + encodeURIComponent(job.slug) : "/apply",
  };

  return (
    <PageShell
      eyebrow={`${tr(job.country)} · ${tr(job.category)}`}
      title={job.title}
      intro={job.summary}
      image={job.img}
      actions={[apply, chat]}
      facts={[
        {
          label: "Salary",
          value: <Original value={job.salary ?? "Stated by the office"} />,
        },
        { label: "Vacancies", value: number.format(job.vacancies) },
        { label: "Contract", value: tr(job.contract) },
        {
          label: "Closing date",
          value: <Original value={job.deadline ?? "Stated by the office"} />,
        },
      ]}
    >
      <Band>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <a
            href={localPath("/jobs")}
            className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary hover:underline"
          >
            <ArrowLeft className="size-4 rtl:rotate-180" />
            {tr("All job circulars")}
          </a>
          <div className="flex flex-wrap items-center gap-3">
            {tr(job.title) !== job.title && (
              <span
                className="text-sm text-muted-foreground"
                translate="no"
                dir="auto"
              >
                {job.title}
              </span>
            )}
            <JobStatusBadge status={job.status} />
          </div>
        </div>
        {!canApply && (
          <p className="mt-5 rounded-[1.5rem] bg-ink px-6 py-5 text-lg text-white">
            {tr(
              "This circular is closed. Submit your CV and we will contact you when something in your trade opens.",
            )}
          </p>
        )}

        <div className="mt-8 grid items-start gap-5 lg:grid-cols-[1.6fr_1fr] lg:gap-8">
          <div className="space-y-5">
            <Block icon={Gift} title="What you get">
              <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {[...job.benefits, job.hours].map((item) => (
                  <Tick key={item}>{tr(item)}</Tick>
                ))}
              </ul>
            </Block>
            <Block icon={UserCheck} title="Who can apply">
              <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {[...new Set([...job.qualifications, job.experience])].map(
                  (item) => (
                    <Tick key={item}>{tr(item)}</Tick>
                  ),
                )}
                {job.age ? (
                  <Tick>
                    {tr("Age")}: {tr(job.age)}
                  </Tick>
                ) : null}
              </ul>
            </Block>
            <Block icon={FileText} title="Documents to bring">
              <ul className="flex flex-wrap gap-2.5">
                {job.documents.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border bg-white px-5 py-2.5 text-ink"
                  >
                    {tr(item)}
                  </li>
                ))}
              </ul>
            </Block>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-6">
            <div className="rounded-[1.75rem] bg-ink p-7 text-white sm:p-8">
              <dl className="space-y-5">
                <Fact label="Interview">{tr(job.interview)}</Fact>
                <Fact label="Published">
                  <Original value={job.publishedOn} />
                </Fact>
                <Fact label="Employer">
                  {tr(
                    job.employer ?? "Ask the office for the employer's name.",
                  )}
                </Fact>
              </dl>
              <div className="mt-7 grid gap-3">
                <ActionLink
                  action={{ ...apply, icon: ArrowRight }}
                  tone="white"
                />
                {chat && (
                  <ActionLink
                    action={{ ...chat, icon: MessageCircle }}
                    tone="outline"
                  />
                )}
              </div>
              {job.posterUrl?.startsWith("https://") && (
                <a
                  href={job.posterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-11 items-center gap-2 font-semibold text-cyan hover:underline"
                >
                  {tr("View original circular")}
                  <ArrowUpRight className="size-4" />
                </a>
              )}
            </div>
            <div className="flex items-start gap-4 rounded-[1.75rem] bg-secondary p-6">
              <IconBadge icon={ShieldCheck} />
              <div>
                <p className="font-display text-xl text-ink">
                  {tr("Check before you pay")}
                </p>
                <p className="mt-1.5 leading-relaxed text-muted-foreground">
                  {tr(
                    "Pay only at our office, and take a receipt every time. Licence RL No. 2205.",
                  )}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </Band>

      {related.length ? (
        <Band tone="sand">
          <Head title="Other open circulars" />
          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {related.slice(0, 6).map((other) => (
              <li key={other.slug}>
                <a
                  href={localPath("/jobs/" + encodeURIComponent(other.slug))}
                  className="group flex h-full items-center gap-4 rounded-[1.5rem] bg-white p-3 pe-5"
                >
                  <img
                    src={other.img}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="size-24 shrink-0 rounded-[1.1rem] object-cover"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Flag
                        country={other.country}
                        size={18}
                        className="!ring-border"
                      />
                      {tr(other.country)}
                    </span>
                    <span className="mt-1.5 block font-display text-xl leading-tight text-ink group-hover:text-primary">
                      {tr(other.title)}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Band>
      ) : null}
    </PageShell>
  );
}

function Block({
  icon,
  title,
  children,
}: {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
}) {
  const tr = useT();
  return (
    <section className="rounded-[1.75rem] bg-secondary p-6 sm:p-8">
      <div className="mb-6 flex items-center gap-4">
        <IconBadge icon={icon} tone="ink" />
        <h2 className="text-2xl font-normal">{tr(title)}</h2>
      </div>
      {children}
    </section>
  );
}

function Tick({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-3 leading-relaxed text-ink">
      <Check aria-hidden className="mt-1 size-5 shrink-0 text-primary" />
      <span>{children}</span>
    </li>
  );
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  const tr = useT();
  return (
    <div>
      <dt className="text-sm text-white/65">{tr(label)}</dt>
      <dd className="mt-1 text-lg leading-snug">{children}</dd>
    </div>
  );
}

/** Pay and dates are shown exactly as published, never machine-translated. */
function Original({ value }: { value: string }) {
  const tr = useT();
  return /\p{N}/u.test(value) ? <bdi translate="no">{value}</bdi> : tr(value);
}

/** What the loader hands the page, shared by both languages. */
type LoaderData = Awaited<ReturnType<typeof jobs_slugLoader>>;
