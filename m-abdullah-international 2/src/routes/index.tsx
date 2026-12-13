import { useT as useTranslate } from "@/lib/i18n";
import { indexLoader } from "@/lib/page-loaders";
import { usePageData } from "@/lib/page-data";
import { createFileRoute, Link } from "@tanstack/react-router";

import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  CalendarDays,
  FileText,
  GraduationCap,
  Phone,
  Users,
} from "lucide-react";

import { Flag } from "@/components/site/flag";
import { leadership } from "@/lib/company";
import { useSiteSettings } from "@/lib/use-settings";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

import { JobStatusBadge } from "@/components/site/job-status";
import { useLocale, localePath } from "@/lib/i18n";
import hero from "@/assets/hero-workforce-v2.jpg";
import training from "@/assets/training-workshop.jpg";
export const Route = createFileRoute("/")({
  loader: indexLoader,
  head: () => ({
    meta: [
      {
        title: "M Abdullah International — Overseas Employment from Bangladesh",
      },
      {
        name: "description",
        content:
          "Established in 2016, M Abdullah International (RL No. 2205) connects Bangladeshi workers with verified overseas jobs across the Gulf, Europe and Asia.",
      },
      {
        property: "og:title",
        content:
          "M Abdullah International — Your trusted partner for overseas employment",
      },
      {
        property: "og:description",
        content:
          "Licensed recruitment agency (RL No. 2205). Jobs in Saudi Arabia, UAE, Qatar, Europe, Malaysia and more.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const services = [
  {
    icon: Users,
    title: "Sourcing & screening",
    body: "Skilled, semi-skilled and general workers shortlisted against each employer's brief.",
  },
  {
    icon: Briefcase,
    title: "Worker recruitment",
    body: "Construction, machinery, transport, hospitality, healthcare support and textiles.",
  },
  {
    icon: CalendarDays,
    title: "Interview coordination",
    body: "Trade tests and employer interviews arranged in Bangladesh, end to end.",
  },
  {
    icon: FileText,
    title: "Documentation guidance",
    body: "Clear support through employment paperwork and pre-departure preparation.",
  },
];

export function Index() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader variant="overlay" />
      <main>
        <Hero />
        <Jobs />
        <About />
        <Services />
        <Countries />
        <Training />
        <ContactCta />
      </main>
      <SiteFooter compact />
    </div>
  );
}

function Hero() {
  const tr = useTranslate();
  const locale = useLocale();
  return (
    <section className="relative isolate flex min-h-[clamp(30rem,63svh,38rem)] items-end overflow-hidden bg-ink pb-10 pt-44 sm:min-h-[clamp(32rem,72svh,45rem)] sm:pb-16 sm:pt-48">
      <img
        src={hero}
        alt={tr(
          "Bangladeshi skilled workers on a Gulf construction site at sunset",
        )}
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[56%_center] sm:object-[50%_22%]"
        width={1920}
        height={1088}
      />
      <div className="absolute inset-0 -z-10 bg-hero-overlay" />
      <div className="container-x">
        <div className="max-w-2xl animate-rise">
          <a
            href={localePath("/achievements", locale)}
            className="eyebrow mb-4 inline-flex items-center gap-2 text-cyan hover:underline"
          >
            <BadgeCheck className="size-5" />
            {tr("BAIRA member")}
          </a>
          <h1 className="text-balance sm:text-wrap text-[clamp(2.1rem,10.1vw,3.25rem)] font-medium leading-[1.1] !text-ink-foreground sm:text-6xl lg:text-7xl">
            {tr("Your trusted partner for")}{" "}
            <em className="text-brand-gradient not-italic">{tr("overseas")}</em>{" "}
            {tr("employment.")}
          </h1>
          <div className="mt-7 flex flex-wrap gap-2.5 min-[360px]:gap-3">
            <a
              href="#job-circulars"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand sm:min-h-14 px-3 min-[360px]:px-5 sm:px-7 font-semibold text-accent-foreground shadow-lift transition-transform hover:-translate-y-0.5"
            >
              {tr("Find jobs")} <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={localePath("/request-manpower", locale)}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-ink-foreground/70 bg-ink/35 px-3 min-[360px]:px-5 font-semibold text-ink-foreground backdrop-blur-sm transition-colors hover:bg-ink/65 sm:min-h-14 sm:px-7"
            >
              {tr("Hire workers")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHead({
  title,
  action,
}: {
  title: string;
  action?: { label: string; href: string };
}) {
  const tr = useTranslate();
  const locale = useLocale();
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 md:mb-7">
      <div className="max-w-2xl">
        <h2 className="text-[1.65rem] font-medium leading-tight sm:text-3xl md:text-4xl">
          {tr(title)}
        </h2>
      </div>
      {action && (
        <a
          href={localePath(action.href, locale)}
          className="group inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-primary hover:underline sm:text-base"
        >
          {tr(action.label)}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
      )}
    </div>
  );
}

function About() {
  const tr = useTranslate();
  const locale = useLocale();
  return (
    <section id="about" className="border-b bg-card">
      <div className="container-x grid items-center gap-7 py-10 md:grid-cols-[1.4fr_1fr] md:gap-14 md:py-16">
        <div>
          <h2 className="text-[1.65rem] font-medium leading-tight sm:text-3xl md:text-4xl">
            {tr("About the company")}
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {tr(
              "Established in 2016, M Abdullah International connects Bangladeshi candidates with verified recruitment opportunities across the Gulf, Europe and Asia.",
            )}
          </p>
          <a
            href={localePath("/about", locale)}
            className="mt-3 inline-flex min-h-10 items-center gap-2 font-semibold text-primary hover:underline"
          >
            {tr("Company profile")} <ArrowRight className="size-4" />
          </a>
        </div>
        <div className="grid gap-5 border-s-2 border-brand/55 ps-5 md:ps-10">
          {leadership.map(({ name, role }) => (
            <div key={name} className="flex items-center gap-4">
              <span
                aria-hidden="true"
                className="grid size-12 shrink-0 place-items-center rounded-full bg-secondary font-display text-lg font-semibold text-primary"
              >
                {name
                  .split(" ")
                  .slice(-2)
                  .map((word) => word.charAt(0))
                  .join("")}
              </span>
              <div>
                <p className="font-display text-lg font-semibold text-ink">
                  {name}
                </p>
                <p className="text-sm text-muted-foreground">{tr(role)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Jobs() {
  const tr = useTranslate();
  const { jobs, sample, notices } = usePageData<LoaderData>();
  const locale = useLocale();
  return (
    <section id="job-circulars" className="bg-surface py-10 md:py-16">
      <div
        className={`container-x grid gap-8 ${notices.length ? "lg:grid-cols-2 lg:gap-16" : ""}`}
      >
        <div>
          <SectionHead
            title={
              sample
                ? "Sample jobs"
                : jobs.length
                  ? "Current vacancies"
                  : "No vacancies at present"
            }
            action={{ label: "View all jobs", href: "/jobs" }}
          />
          {!jobs.length && (
            <p className="max-w-xl text-muted-foreground">
              {tr(
                "Check this page for new vacancies. Contact the office to verify any offer you receive.",
              )}
            </p>
          )}
          <div className="space-y-3">
            {jobs.map((job) => (
              <Link
                key={job.slug}
                to={localePath("/jobs/$slug", locale) as "/jobs/$slug"}
                params={{ slug: job.slug }}
                className="group flex items-center gap-4 rounded-2xl border bg-card p-4 shadow-soft transition-colors hover:border-primary/60 sm:p-5"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-muted-foreground">
                    <Flag country={job.country} size={24} /> {tr(job.country)}
                    {!sample && <JobStatusBadge status={job.status} />}
                  </div>
                  <h3 className="mt-2 text-pretty text-lg font-medium leading-snug group-hover:text-primary sm:text-xl">
                    {tr(job.title)}
                  </h3>
                  {!sample && job.deadline && (
                    <p className="mt-2 text-sm text-muted-foreground">
                      {tr(job.deadline)}
                    </p>
                  )}
                </div>
                <ArrowUpRight className="size-5 shrink-0 text-primary" />
              </Link>
            ))}
          </div>
        </div>
        {notices.length > 0 && (
          <section id="notices">
            <SectionHead
              title={sample ? "Sample notices" : "Important notices"}
              action={{ label: "View notices", href: "/notices" }}
            />
            <div className="divide-y border-y">
              {notices.map((item) => (
                <a
                  key={item.id}
                  href={localePath(
                    "/notices/" + encodeURIComponent(item.id),
                    locale,
                  )}
                  className="flex items-center justify-between gap-4 py-4 font-semibold leading-relaxed text-ink hover:text-primary"
                >
                  {tr(item.title)}
                  <ArrowUpRight className="size-5 shrink-0 text-primary" />
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    </section>
  );
}

function Services() {
  const tr = useTranslate();
  return (
    <section id="services" className="bg-surface py-10 md:py-16">
      <div className="container-x">
        <SectionHead
          title="Recruitment services"
          action={{ label: "Explore our services", href: "/services" }}
        />
        <div className="grid gap-x-8 gap-y-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, body }) => (
            <div key={title} className="flex gap-4 lg:block">
              <div className="grid size-11 shrink-0 place-items-center rounded-xl border border-primary/15 bg-card text-primary">
                <Icon className="size-6" strokeWidth={1.65} />
              </div>
              <div>
                <h3 className="text-xl font-medium lg:mt-4">{tr(title)}</h3>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted-foreground">
                  {tr(body)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Countries() {
  const tr = useTranslate();
  const { destinations } = useSiteSettings();
  const featured = destinations
    .filter((country) => !country.isTarget)
    .slice(0, 6);
  const locale = useLocale();
  if (!featured.length) return null;
  return (
    <section id="countries" className="bg-ink py-10 md:py-16">
      <div className="container-x">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 md:mb-8">
          <div className="max-w-2xl">
            <h2 className="text-[1.65rem] font-medium leading-tight !text-ink-foreground sm:text-3xl md:text-4xl">
              {tr("Recruitment destinations")}
            </h2>
          </div>
          <a
            href={localePath("/countries", locale)}
            className="group inline-flex min-h-10 items-center gap-2 font-semibold text-cyan hover:underline"
          >
            {tr("All destinations")}{" "}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-6">
          {featured.map((c) => (
            <a
              key={c.name}
              href={localePath("/countries/" + c.slug, locale)}
              className="group relative isolate aspect-[5/4] w-full min-h-32 overflow-hidden rounded-2xl sm:aspect-[4/3] xl:aspect-[4/5]"
            >
              <img
                src={c.img}
                alt=""
                loading="lazy"
                width={800}
                height={1008}
                className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 -z-10 bg-card-overlay" />
              <div className="flex h-full flex-col justify-between p-3 sm:p-4">
                <div className="flex items-start justify-end">
                  <Flag country={c.name} size={32} />
                </div>
                <div className="flex items-end justify-between gap-2">
                  <h3 className="text-base font-medium leading-tight !text-ink-foreground sm:text-xl">
                    {tr(c.name)}
                  </h3>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Training() {
  const tr = useTranslate();
  const locale = useLocale();
  return (
    <section id="training" className="py-10 md:py-16">
      <div className="container-x grid items-center gap-6 md:grid-cols-2 md:gap-12">
        <div className="relative">
          <img
            src={training}
            alt={tr(
              "Trainees learning welding and electrical work at Raabed Technical Training Center",
            )}
            loading="lazy"
            width={1600}
            height={1104}
            className="aspect-[16/9] w-full rounded-2xl object-cover md:aspect-[4/3]"
          />
          <div className="absolute inset-x-3 bottom-3 flex w-fit max-w-[calc(100%-1.5rem)] items-center gap-2 rounded-xl bg-ink/90 px-3 py-2 text-ink-foreground sm:inset-x-5 sm:bottom-5">
            <GraduationCap
              className="size-5 shrink-0 text-cyan"
              strokeWidth={1.5}
            />
            <p className="text-sm font-semibold">
              {tr("11 trade & language programmes")}
            </p>
          </div>
        </div>
        <div>
          <p className="eyebrow mb-2 text-primary">
            {tr("Raabed Technical Training Center")}
          </p>
          <h2 className="text-3xl font-medium leading-tight md:text-4xl">
            {tr("Trained here. Trusted abroad.")}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground md:text-lg">
            {tr(
              "Practical trade and language training that prepares candidates for the standards employers expect on day one.",
            )}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={localePath("/training", locale)}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-5 py-2 font-semibold text-primary-foreground"
            >
              {tr("Training opportunities")} <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={localePath("/process", locale)}
              className="inline-flex min-h-12 items-center gap-2 px-1 py-2 font-semibold text-primary hover:underline"
            >
              {tr("Recruitment process & FAQs")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactCta() {
  const { demo } = useSiteSettings();
  const tr = useTranslate();
  const locale = useLocale();
  return (
    <section id="contact" className="bg-ink py-10 text-ink-foreground md:py-14">
      <div className="container-x flex flex-wrap items-center justify-between gap-6">
        <div className="max-w-xl">
          <h2 className="text-balance text-3xl font-medium leading-tight !text-ink-foreground md:text-4xl">
            {tr("Ready to work abroad, or hire from Bangladesh?")}
          </h2>
          <p className="mt-3 leading-relaxed text-ink-foreground/90">
            {tr(
              "Speak with our Dhaka office. We reply to every genuine enquiry.",
            )}
          </p>
        </div>
        <div id="apply" className="flex flex-wrap gap-3">
          <a
            href={localePath("/contact", locale)}
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand px-6 py-2 font-semibold text-accent-foreground hover:bg-brand/90"
          >
            <Phone className="size-4" /> {tr("Contact us")}
          </a>
          <a
            href={localePath("/apply", locale)}
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ink-foreground/60 px-6 py-2 font-semibold hover:bg-ink-foreground/10"
          >
            {tr(demo ? "Try the application demo" : "Submit your CV")}{" "}
            <ArrowRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

/** What the loader hands the page, shared by all languages. */
type LoaderData = Awaited<ReturnType<typeof indexLoader>>;
