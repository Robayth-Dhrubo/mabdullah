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
  Globe2,
  GraduationCap,
  HardHat,
  Landmark,
  MessageCircle,
  Phone,
  Plane,
  ShieldCheck,
  Users,
  Wrench,
} from "lucide-react";

import { Flag } from "@/components/site/flag";
import { useSiteSettings } from "@/lib/use-settings";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

import logo from "@/assets/mabdullah-logo.png";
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

const categories = [
  "Masons",
  "Electricians",
  "Welders",
  "Plumbers",
  "Crane Operators",
  "Excavator Operators",
  "Heavy Drivers",
  "Cooks",
  "Waiters",
  "Housekeepers",
  "Nurses",
  "Patient Care",
  "Sewing Operators",
  "Security Guards",
  "Receptionists",
  "Data Entry",
];

const steps = [
  "Register & submit CV",
  "Screening",
  "Trade test & interview",
  "Selection",
  "Documentation",
  "Pre-departure orientation",
  "Departure",
];

const proofs = [
  { icon: Landmark, k: "Since 2016", v: "Established in Dhaka, Bangladesh" },
  { icon: ShieldCheck, k: "RL No. 2205", v: "Government recruitment licence" },
  { icon: BadgeCheck, k: "BAIRA", v: "Association member" },
  {
    icon: Globe2,
    k: "International network",
    v: "Gulf, Asia, Europe and Africa",
  },
];

export function Index() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader variant="overlay" />
      <Hero />
      <ProofStrip />
      <About />
      <Jobs />
      <Services />
      <Countries />
      <Training />
      <Process />
      <Businesses />
      <ContactCta />
      <SiteFooter />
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
          <p className="eyebrow mb-6 flex items-center gap-3 text-cyan">
            <span className="h-px w-10 bg-cyan" />{" "}
            {tr("Overseas employment from Bangladesh")}
          </p>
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
              href={localePath("/jobs", locale)}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand sm:min-h-14 px-7 font-semibold text-accent-foreground shadow-lift transition-transform hover:-translate-y-0.5"
            >
              {tr("View latest jobs")} <ArrowRight className="h-4 w-4" />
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
      <div className="absolute bottom-20 end-0 hidden w-[400px] xl:block">
        <div className="me-8 rounded-2xl bg-card/95 p-6 shadow-lift backdrop-blur">
          <p className="eyebrow text-primary">
            {tr("Recruitment destinations")}
          </p>
          <p className="mt-2 font-display text-2xl text-ink">
            {tr("Saudi Arabia · UAE · Qatar · Europe")}
          </p>
        </div>
      </div>
    </section>
  );
}

function ProofStrip() {
  const tr = useTranslate();
  return (
    <section className="border-b bg-card">
      <div className="container-x grid grid-cols-2 gap-px py-10 lg:grid-cols-4 lg:py-14">
        {proofs.map(({ icon: Icon, k, v }) => (
          <div
            key={k}
            className="flex min-w-0 flex-col items-start gap-2 p-2 sm:flex-row sm:gap-4 sm:p-4"
          >
            <Icon
              className="mt-1 h-6 w-6 shrink-0 text-primary"
              strokeWidth={1.5}
            />
            <div className="min-w-0">
              <p className="font-display text-xl text-ink [overflow-wrap:anywhere] sm:text-2xl">
                {tr(k)}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{tr(v)}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function SectionHead({
  eyebrow,
  title,
  body,
  action,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  action?: { label: string; href: string };
}) {
  const tr = useTranslate();
  const locale = useLocale();
  return (
    <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
      <div className="max-w-2xl">
        <p className="eyebrow mb-4 text-primary">{tr(eyebrow)}</p>
        <h2 className="text-4xl font-medium leading-tight md:text-5xl">
          {tr(title)}
        </h2>
        {body && (
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            {tr(body)}
          </p>
        )}
      </div>
      {action && (
        <a
          href={localePath(action.href, locale)}
          className="group inline-flex shrink-0 items-center gap-2 font-semibold text-primary"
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
  return (
    <section id="about" className="relative overflow-hidden py-24 md:py-36">
      <div
        className="absolute -right-40 top-10 -z-10 h-[520px] w-[520px] rounded-full bg-cyan opacity-[0.10] blur-3xl"
        aria-hidden
      />
      <div className="container-x grid items-center gap-16 lg:grid-cols-12">
        <div className="relative lg:col-span-6">
          <div className="grid grid-cols-5 gap-4">
            <img
              src={hero}
              alt="Workers on site"
              loading="lazy"
              className="col-span-3 aspect-[3/4] w-full rounded-3xl object-cover shadow-lift"
            />
            <div className="col-span-2 flex flex-col gap-4 pt-16">
              <img
                src={training}
                alt="Training center"
                loading="lazy"
                className="aspect-square w-full rounded-3xl object-cover shadow-lift"
              />
              <div className="rounded-3xl bg-brand-gradient p-6 text-accent-foreground shadow-glow">
                <p className="font-display text-5xl leading-none">
                  10<span className="text-2xl">{tr("yrs")}</span>
                </p>
                <p className="mt-2 text-xs font-bold uppercase tracking-widest">
                  {tr("Licensed since 2016")}
                </p>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-6 left-6 flex items-center gap-3 rounded-2xl border bg-card/95 px-5 py-4 shadow-lift backdrop-blur">
            <ShieldCheck className="h-8 w-8 text-primary" strokeWidth={1.5} />
            <div>
              <p className="font-display text-lg text-ink">RL No. 2205</p>
              <p className="text-xs text-muted-foreground">
                {tr("Govt. licensed · BAIRA member")}
              </p>
            </div>
          </div>
        </div>
        <div className="lg:col-span-6">
          <p className="eyebrow mb-4 flex items-center gap-3 text-primary">
            <span className="h-px w-10 bg-primary" />
            {tr("About the company")}
          </p>
          <h2 className="text-4xl font-medium leading-[1.05] md:text-6xl">
            {tr("A decade of")}{" "}
            <em className="text-brand-gradient">{tr("honest,")}</em>{" "}
            {tr("licensed recruitment.")}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            {tr(
              "M Abdullah International is a Bangladesh-based overseas manpower recruitment agency. Since 2016 we have supplied skilled, semi-skilled and general workers to employers abroad — with the",
            )}{" "}
            <span className="font-semibold text-foreground">
              {tr("Raabed Technical Training Center")}
            </span>{" "}
            {tr("preparing candidates before they travel.")}
          </p>
          <div className="mt-10 grid grid-cols-3 divide-x rounded-2xl border bg-card shadow-soft">
            {[
              ["16", "Countries"],
              ["5", "World regions"],
              ["11", "Trade programmes"],
            ].map(([n, l]) => (
              <div key={l} className="p-5 text-center">
                <p className="font-display text-4xl text-brand-gradient">{n}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {tr(l ?? "")}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {[
              { n: "Md Mahbub Alam", r: "Proprietor" },
              { n: "Mehedi Hasan Shayem", r: "GCC Representative" },
            ].map((p) => (
              <div
                key={p.n}
                className="flex items-center gap-4 rounded-2xl border bg-card p-4 shadow-soft"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink font-display text-lg text-ink-foreground">
                  {p.n.split(" ").at(-1)?.charAt(0)}
                </span>
                <div>
                  <p className="font-display text-lg text-ink">{p.n}</p>
                  <p className="text-sm text-muted-foreground">{tr(p.r)}</p>
                </div>
              </div>
            ))}
          </div>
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
    <section
      id="job-circulars"
      className="relative isolate overflow-hidden bg-surface py-24 md:py-32"
    >
      <div className="absolute inset-0 -z-10 bg-grid-fade" aria-hidden />
      <div
        className="absolute -left-32 top-24 -z-10 h-96 w-96 rounded-full bg-brand-gradient opacity-[0.12] blur-3xl"
        aria-hidden
      />
      <div
        className="absolute -right-32 bottom-10 -z-10 h-80 w-80 rounded-full bg-cyan opacity-[0.12] blur-3xl"
        aria-hidden
      />
      <div className="container-x">
        <SectionHead
          eyebrow="Latest job circulars"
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
        <div className="grid gap-6 md:grid-cols-3">
          {jobs.map((j) => (
            <Link
              key={j.slug}
              to={localePath("/jobs/$slug", locale) as "/jobs/$slug"}
              params={{ slug: j.slug }}
              className="group relative flex flex-col overflow-hidden rounded-3xl border bg-card shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-glow"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={j.img}
                  alt={j.country}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-card-overlay" />
                <p className="absolute bottom-4 start-5 flex items-center gap-2 text-sm font-semibold text-ink-foreground">
                  <Flag country={j.country} size={20} /> {tr(j.country)}
                </p>
              </div>
              <div className="flex flex-1 flex-col p-7">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">
                    {tr(j.category)}
                  </span>
                  <JobStatusBadge status={j.status} sample={sample} />
                </div>
                <h3 className="mb-8 mt-5 text-2xl font-medium leading-snug">
                  {tr(j.title)}
                </h3>
                <div className="mt-auto flex items-center justify-between border-t pt-5">
                  <span className="text-xs text-muted-foreground">
                    {tr(j.deadline ?? "Ask the office")}
                  </span>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
                    {tr("View details")}{" "}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
        {notices.length > 0 && (
          <section className="mt-14 rounded-2xl border bg-card px-6 py-5 sm:px-8">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4">
              <h2 className="text-2xl font-semibold">
                {tr(sample ? "Sample notices" : "Important notices")}
              </h2>
              <a
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
                href={localePath("/notices", locale)}
              >
                {tr("View notices")}
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            {notices.map((item) => (
              <a
                key={item.id}
                href={localePath(
                  "/notices/" + encodeURIComponent(item.id),
                  locale,
                )}
                className="group flex items-center gap-3 border-t py-4 hover:text-primary"
              >
                <span className="hidden w-36 shrink-0 text-sm text-muted-foreground sm:block">
                  {tr(item.kind)}
                </span>
                <span className="flex-1 font-semibold">{tr(item.title)}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>
            ))}
          </section>
        )}
      </div>
    </section>
  );
}

function Services() {
  const tr = useTranslate();
  return (
    <section id="services" className="py-24 md:py-32">
      <div className="container-x">
        <SectionHead
          eyebrow="Recruitment services"
          title="Everything an overseas employer needs, from one desk."
          body="We source, screen and prepare workers so that employers receive the right people — and candidates travel informed."
          action={{ label: "Explore our services", href: "/services" }}
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {services.map(({ icon: Icon, title, body }, i) => (
            <div
              key={title}
              className={`group relative overflow-hidden rounded-3xl border p-8 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-glow ${i === 1 ? "bg-ink [&_h3]:!text-ink-foreground [&_p]:text-ink-foreground/70" : "bg-card"}`}
            >
              <span
                className="absolute -right-6 -top-10 font-display text-[9rem] leading-none text-primary opacity-[0.06]"
                aria-hidden
              >
                {i + 1}
              </span>
              <span className="font-display text-sm text-brand-gradient">
                0{i + 1}
              </span>
              <div className="mt-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-primary transition-all duration-300 group-hover:bg-brand-gradient group-hover:text-accent-foreground group-hover:shadow-glow">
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
      <div className="mt-16 overflow-hidden border-y bg-surface py-5">
        <div className="flex w-max animate-marquee gap-10">
          {[...categories, ...categories].map((c, i) => (
            <span
              key={i}
              className="flex items-center gap-10 font-display text-2xl text-ink/70"
            >
              {tr(c)} <span className="h-1.5 w-1.5 rounded-full bg-brand" />
            </span>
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
    <section id="countries" className="bg-ink py-24 md:py-32">
      <div className="container-x">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4 text-cyan">
              {tr("Countries & destinations")}
            </p>
            <h2 className="text-4xl font-medium leading-tight !text-ink-foreground md:text-5xl">
              {tr("Where our candidates build their careers.")}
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
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {countries.map((c, i) => (
            <a
              key={c.name}
              href={localePath("/countries/" + c.slug, locale)}
              className={`group relative isolate overflow-hidden rounded-2xl ${i === 0 || i === 1 ? "lg:row-span-2 aspect-[4/5] lg:aspect-auto" : "aspect-[4/5]"}`}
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
              <div className="flex h-full flex-col justify-between p-5">
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-[0.68rem] font-semibold backdrop-blur-md ${c.isTarget ? "bg-gold/90 text-ink" : "bg-ink-foreground/15 text-ink-foreground"}`}
                  >
                    {tr(c.isTarget ? "Target market" : c.region)}
                  </span>
                  <Flag country={c.name} size={i < 2 ? 44 : 36} />
                </div>
                <div className="flex items-end justify-between gap-2">
                  <h3
                    className={`font-medium leading-tight !text-ink-foreground ${i < 2 ? "text-2xl lg:text-4xl" : "text-xl"}`}
                  >
                    {tr(c.name)}
                  </h3>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-ink-foreground opacity-0 transition-opacity group-hover:opacity-100" />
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
    <section id="training" className="py-24 md:py-32">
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
        <div id="notices">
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
              href={localePath("/notices", locale)}
              className="inline-flex h-12 items-center gap-2 rounded-full border px-6 font-semibold text-ink"
            >
              {tr("View notices")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  const tr = useTranslate();
  const locale = useLocale();
  return (
    <section className="relative isolate overflow-hidden bg-ink py-24 md:py-32">
      <img
        src={hero}
        alt=""
        aria-hidden
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-15"
      />
      <div
        className="absolute -left-40 top-0 -z-10 h-[500px] w-[500px] rounded-full bg-brand opacity-20 blur-3xl"
        aria-hidden
      />
      <div
        className="absolute -right-40 bottom-0 -z-10 h-[500px] w-[500px] rounded-full bg-cyan opacity-20 blur-3xl"
        aria-hidden
      />
      <div className="container-x">
        <div className="mb-16 max-w-2xl">
          <p className="eyebrow mb-4 text-cyan">{tr("How it works")}</p>
          <h2 className="text-4xl font-medium leading-tight !text-ink-foreground md:text-6xl">
            {tr("Seven clear steps from")}{" "}
            <em className="text-brand-gradient">{tr("CV to departure.")}</em>
          </h2>
        </div>
        <ol className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li
              key={s}
              className={`group relative overflow-hidden rounded-3xl border border-ink-foreground/10 bg-ink-foreground/5 p-7 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 hover:bg-ink-foreground/10 ${i === steps.length - 1 ? "bg-brand-gradient !border-transparent" : ""}`}
            >
              <span
                className={`font-display text-6xl ${i === steps.length - 1 ? "text-ink" : "text-brand-gradient"}`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <p
                className={`mt-8 text-lg font-semibold leading-snug ${i === steps.length - 1 ? "text-ink" : "text-ink-foreground"}`}
              >
                {tr(s)}
              </p>
              {i === steps.length - 1 && (
                <Plane className="absolute end-6 top-7 h-8 w-8 text-ink" />
              )}
            </li>
          ))}
        </ol>
        <a
          href={localePath("/process", locale)}
          className="group mt-12 inline-flex items-center gap-2 font-semibold text-cyan"
        >
          {tr("Recruitment process & FAQs")}{" "}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </a>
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
    <section className="py-24 md:py-32">
      <div className="container-x">
        <SectionHead
          eyebrow="Related businesses"
          title="Part of a wider group."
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
    <section id="contact" className="pb-24 md:pb-32">
      <div className="container-x">
        <div
          id="apply"
          className="relative isolate overflow-hidden rounded-3xl bg-ink px-8 py-16 md:px-16 md:py-20"
        >
          <div className="absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-brand-gradient opacity-30 blur-3xl" />
          <img
            src={logo}
            alt=""
            aria-hidden
            className="absolute -bottom-10 right-10 -z-10 hidden h-64 w-64 rounded-3xl opacity-10 md:block"
          />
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
                href={localePath("/for-employers", locale)}
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ink-foreground/60 sm:min-h-14 px-7 font-semibold text-ink-foreground"
              >
                <MessageCircle className="h-4 w-4" />{" "}
                {tr("Hiring from Bangladesh?")}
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
