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
  HardHat,
  MessageCircle,
  Phone,
  Plane,
  Users,
  Wrench,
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
import fastfly from "@/assets/business-fastfly.jpg";
import mahbub from "@/assets/business-mahbub.jpg";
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
        <About />
        <Jobs />
        <Services />
        <Countries />
        <Training />
        <Businesses />
        <ContactCta />
      </main>
      <SiteFooter compact />
    </div>
  );
}

function Hero() {
  const tr = useTranslate();
  const { demo } = useSiteSettings();
  const locale = useLocale();
  return (
    <section className="relative isolate flex min-h-[92svh] items-end overflow-hidden bg-ink pb-20 pt-40">
      <img
        src={hero}
        alt="Bangladeshi skilled workers on a Gulf construction site at sunset"
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        width={1920}
        height={1088}
      />
      <div className="absolute inset-0 -z-10 bg-hero-overlay" />
      <div className="container-x">
        <div className="max-w-2xl animate-rise">
          <a
            href={localePath("/achievements", locale)}
            className="eyebrow mb-6 inline-flex items-center gap-2 text-cyan hover:underline"
          >
            <BadgeCheck className="size-5" />
            {tr("BAIRA member")}
          </a>
          <h1 className="text-[clamp(2.4rem,11.8vw,3.25rem)] font-medium leading-[1.08] !text-ink-foreground sm:text-6xl lg:text-7xl">
            {tr("Your trusted partner for")}{" "}
            <em className="text-brand-gradient not-italic">{tr("overseas")}</em>{" "}
            {tr("employment.")}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-foreground/90 sm:text-lg">
            {tr(
              "Established in 2016, M Abdullah International connects Bangladeshi candidates with verified recruitment opportunities across the Gulf, Europe and Asia.",
            )}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#job-circulars"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand sm:min-h-14 px-7 font-semibold text-accent-foreground shadow-lift transition-transform hover:-translate-y-0.5"
            >
              {tr(demo ? "View sample jobs" : "View latest jobs")}{" "}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={localePath("/apply", locale)}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ink-foreground/60 sm:min-h-14 px-7 font-semibold text-ink-foreground backdrop-blur-sm transition-colors hover:bg-ink-foreground/10"
            >
              {tr(demo ? "Try the application demo" : "Submit your CV")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHead({
  title,
  body,
  action,
}: {
  title: string;
  body?: string;
  action?: { label: string; href: string };
}) {
  const tr = useTranslate();
  const locale = useLocale();
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4 md:mb-10">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-medium leading-tight md:text-4xl">
          {tr(title)}
        </h2>
        {body && (
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            {tr(body)}
          </p>
        )}
      </div>
      {action && (
        <a
          href={localePath(action.href, locale)}
          className="group inline-flex items-center gap-2 font-semibold text-primary"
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
      <div className="container-x grid gap-5 py-8 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto] lg:items-center lg:gap-10">
        {leadership.map(({ name, role }) => (
          <div key={name} className="flex items-center gap-4">
            <span
              aria-hidden="true"
              className="grid size-12 shrink-0 place-items-center rounded-full bg-secondary font-display text-lg font-semibold text-primary"
            >
              {name.split(" ").at(-1)?.charAt(0)}
            </span>
            <div>
              <p className="font-display text-lg font-semibold text-ink">
                {name}
              </p>
              <p className="text-sm text-muted-foreground">{tr(role)}</p>
            </div>
          </div>
        ))}
        <a
          href={localePath("/about", locale)}
          className="inline-flex items-center gap-2 font-semibold text-primary hover:underline"
        >
          {tr("About the company")} <ArrowRight className="size-4" />
        </a>
      </div>
    </section>
  );
}

function Jobs() {
  const tr = useTranslate();
  const { jobs, sample, notices } = usePageData<LoaderData>();
  const locale = useLocale();
  return (
    <section id="job-circulars" className="bg-surface py-16 md:py-24">
      <div
        className={`container-x grid gap-12 ${notices.length ? "lg:grid-cols-2 lg:gap-16" : ""}`}
      >
        <div>
          <SectionHead
            title={
              sample
                ? "Sample job circulars"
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
          <div className="space-y-4">
            {jobs.map((job) => (
              <Link
                key={job.slug}
                to={localePath("/jobs/$slug", locale) as "/jobs/$slug"}
                params={{ slug: job.slug }}
                className="group flex items-center gap-4 rounded-2xl border bg-card p-5 shadow-soft transition-colors hover:border-primary/60 sm:p-6"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-muted-foreground">
                    <Flag country={job.country} size={24} /> {tr(job.country)}
                    {!sample && <JobStatusBadge status={job.status} />}
                  </div>
                  <h3 className="mt-3 text-xl font-medium leading-snug group-hover:text-primary">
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
                  className="flex items-center justify-between gap-4 py-5 font-semibold leading-relaxed text-ink hover:text-primary"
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
    <section id="services" className="py-16 md:py-24">
      <div className="container-x">
        <SectionHead
          title="Recruitment services"
          action={{ label: "Explore our services", href: "/services" }}
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, body }, i) => (
            <div
              key={title}
              className={`group relative overflow-hidden rounded-3xl border p-8 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow ${i === 1 ? "bg-ink [&_h3]:!text-ink-foreground [&_p]:text-ink-foreground/70" : "bg-card"}`}
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-primary transition-all duration-300 group-hover:bg-brand-gradient group-hover:text-accent-foreground">
                <Icon className="h-7 w-7" strokeWidth={1.4} />
              </div>
              <h3 className="mt-6 text-xl font-medium">{tr(title)}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {tr(body)}
              </p>
              <span
                className="absolute inset-x-0 bottom-0 h-0.5 bg-brand-gradient opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                aria-hidden
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Countries() {
  const tr = useTranslate();
  const { destinations: countries } = useSiteSettings();
  const locale = useLocale();
  return (
    <section id="countries" className="bg-ink py-16 md:py-24">
      <div className="container-x">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-medium leading-tight !text-ink-foreground md:text-4xl">
              {tr("Recruitment destinations")}
            </h2>
            <p className="mt-5 text-lg text-ink-foreground/65">
              {tr(
                "Opportunities vary by destination. Always review the specific circular for terms.",
              )}
            </p>
          </div>
          <a
            href={localePath("/countries", locale)}
            className="group inline-flex shrink-0 items-center gap-2 font-semibold text-cyan"
          >
            {tr("All destinations")}{" "}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {countries.map((c) => (
            <a
              key={c.name}
              href={localePath("/countries/" + c.slug, locale)}
              className="group relative isolate aspect-square overflow-hidden rounded-2xl sm:aspect-[4/3]"
            >
              <img
                src={c.img}
                alt={`${c.name} landmark`}
                loading="lazy"
                width={800}
                height={1008}
                className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 -z-10 bg-card-overlay" />
              <div className="flex h-full flex-col justify-between p-3 sm:p-5">
                <div className="flex items-start justify-end">
                  <Flag country={c.name} size={32} />
                </div>
                <div className="flex items-end justify-between gap-2">
                  <h3 className="text-base font-medium leading-tight !text-ink-foreground sm:text-xl lg:text-2xl">
                    {tr(c.name)}
                  </h3>
                  <ArrowUpRight className="hidden h-5 w-5 shrink-0 text-ink-foreground opacity-0 transition-opacity group-hover:opacity-100 sm:block" />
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
  const areas = [
    "Electrical",
    "Construction",
    "Carpentry",
    "Welding",
    "Plumbing",
    "HVAC",
    "Masonry",
    "Language",
    "Automotive",
    "Scaffolding",
    "Painting",
  ];
  const locale = useLocale();
  return (
    <section id="training" className="py-16 md:py-24">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        <div className="relative">
          <img
            src={training}
            alt="Trainees learning welding and electrical work at Raabed Technical Training Center"
            loading="lazy"
            width={1600}
            height={1104}
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-lift"
          />
          <div className="absolute -bottom-8 left-8 right-8 rounded-2xl bg-card p-6 shadow-lift md:left-auto md:w-72">
            <GraduationCap className="h-7 w-7 text-primary" strokeWidth={1.5} />
            <p className="mt-3 font-display text-xl text-ink">
              {tr("11 trade & language programmes")}
            </p>
          </div>
        </div>
        <div>
          <p className="eyebrow mb-4 text-primary">
            {tr("Raabed Technical Training Center")}
          </p>
          <h2 className="text-4xl font-medium leading-tight md:text-5xl">
            {tr("Trained here. Trusted abroad.")}
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            {tr(
              "Practical trade and language training that prepares candidates for the standards employers expect on day one.",
            )}
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {areas.map((a) => (
              <span
                key={a}
                className="rounded-full border bg-card px-4 py-2 text-sm font-medium"
              >
                {tr(a)}
              </span>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={localePath("/training", locale)}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 font-semibold text-primary-foreground"
            >
              {tr("Training opportunities")} <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={localePath("/process", locale)}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border px-6 py-2 font-semibold text-ink"
            >
              {tr("Recruitment process & FAQs")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Businesses() {
  const tr = useTranslate();
  const list = [
    {
      name: "Fast Fly",
      tag: "Travel services",
      img: fastfly,
      icon: Plane,
      items: ["Air ticketing", "Tour packages", "Visit visa processing"],
    },
    {
      name: "Mahbub Technical Services Est.",
      tag: "UAE construction & maintenance",
      img: mahbub,
      icon: Wrench,
      items: [
        "Plastering & tiling",
        "Air conditioning",
        "Electrical & plumbing",
      ],
    },
  ];
  return (
    <section className="py-16 md:py-24">
      <div className="container-x">
        <SectionHead
          title="Related businesses"
          action={{ label: "View details", href: "/related-businesses" }}
          body="Each business operates under its own name and credentials."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {list.map(({ name, tag, img, icon: Icon, items }) => (
            <article
              key={name}
              className="group overflow-hidden rounded-3xl border bg-card shadow-soft"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={img}
                  alt={name}
                  loading="lazy"
                  width={1200}
                  height={912}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-8">
                <p className="eyebrow flex items-center gap-2 text-primary">
                  <Icon className="h-4 w-4" /> {tr(tag)}
                </p>
                <h3 className="mt-3 text-3xl font-medium">{name}</h3>
                <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                  {items.map((it) => (
                    <li key={it} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                      {tr(it)}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactCta() {
  const tr = useTranslate();
  const locale = useLocale();
  return (
    <section id="contact" className="pb-16 md:pb-24">
      <div className="container-x">
        <div
          id="apply"
          className="relative isolate overflow-hidden rounded-3xl bg-ink px-8 py-16 md:px-16 md:py-20"
        >
          <div className="absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-brand-gradient opacity-30 blur-3xl" />
          <div className="grid items-end gap-10 lg:grid-cols-2">
            <div>
              <HardHat className="h-9 w-9 text-cyan" strokeWidth={1.4} />
              <h2 className="mt-6 text-4xl font-medium leading-tight !text-ink-foreground md:text-5xl">
                {tr("Ready to work abroad, or hire from Bangladesh?")}
              </h2>
              <p className="mt-5 text-lg text-ink-foreground/70">
                {tr(
                  "Speak with our Dhaka office. We reply to every genuine enquiry.",
                )}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <a
                href={localePath("/contact", locale)}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand sm:min-h-14 px-7 font-semibold text-accent-foreground"
              >
                <Phone className="h-4 w-4" /> {tr("Contact us")}
              </a>
              <a
                href={localePath("/request-manpower", locale)}
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ink-foreground/60 sm:min-h-14 px-7 font-semibold text-ink-foreground"
              >
                <MessageCircle className="h-4 w-4" /> {tr("Request manpower")}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** What the loader hands the page, shared by both languages. */
type LoaderData = Awaited<ReturnType<typeof indexLoader>>;
