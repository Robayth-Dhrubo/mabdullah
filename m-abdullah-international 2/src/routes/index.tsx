import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  CalendarClock,
  Check,
  CheckCircle2,
  ClipboardList,
  Clock3,
  FileCheck2,
  FileSearch,
  Globe,
  GraduationCap,
  Mail,
  Pause,
  Phone,
  PhoneCall,
  Plane,
  Play,
  ReceiptText,
  Search,
  ShieldCheck,
  Upload,
  UserCheck,
  UserRound,
  Users,
} from "lucide-react";
import { useEffect, useRef, useState, type CSSProperties } from "react";

import { Flag } from "@/components/site/flag";
import { JobStatusBadge } from "@/components/site/job-status";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import departure from "@/assets/departure-hall.jpg";
import hero from "@/assets/hero-workforce-v2.jpg";
import logo from "@/assets/mabdullah-logo.png";
import consultation from "@/assets/recruitment-consultation.jpg";
import mapLand from "@/assets/route-map-land.svg";
import training from "@/assets/training-workshop.jpg";
import { emails, phones } from "@/lib/contact";
import type { JobStatus } from "@/lib/domain";
import { useT as useTranslate, useLocale, localePath } from "@/lib/i18n";
import { indexLoader } from "@/lib/page-loaders";
import { usePageData } from "@/lib/page-data";
import { steps } from "@/lib/process";
import { MAP_VIEW, countryDots } from "@/lib/route-map";
import { workerCategories } from "@/lib/services";
import { centre, tradeAreas } from "@/lib/training";
import { useSiteSettings } from "@/lib/use-settings";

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
        content: "M Abdullah International — Work abroad the verified way",
      },
      {
        property: "og:description",
        content:
          "Licensed recruitment agency (RL No. 2205). Verified circulars, in-house trade training and a clear route abroad.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type LoaderData = Awaited<ReturnType<typeof indexLoader>>;

const ESTABLISHED = 2016;

function useNumber() {
  const locale = useLocale();
  const regular = new Intl.NumberFormat(locale);
  const padded = new Intl.NumberFormat(locale, { minimumIntegerDigits: 2 });
  return (n: number, digits = 1) => (digits === 2 ? padded : regular).format(n);
}

export function Index() {
  return (
    <div className="recruitment-home min-h-screen bg-[#f7f6f2]">
      <SiteHeader variant="overlay" />
      <main>
        <Hero />
        <Credentials />
        <Introduction />
        <GlobalReach />
        <VerifyFirst />
        <Journey />
        <Training />
        <Closing />
      </main>
      <SiteFooter compact />
    </div>
  );
}

/* -------------------------------------------------------------------- hero */

function Hero() {
  const tr = useTranslate();
  const locale = useLocale();
  const number = useNumber();
  const { destinations } = useSiteSettings();
  const { jobs, sample } = usePageData<LoaderData>();
  const live = destinations.filter((d) => !d.isTarget);
  const featured = jobs[0];

  return (
    <section className="home-hero relative isolate flex min-h-[min(100svh,58rem)] items-center overflow-hidden bg-ink text-ink-foreground">
      <img
        src={hero}
        alt={tr(
          "Bangladeshi skilled workers on a Gulf construction site at sunset",
        )}
        fetchPriority="high"
        width={1920}
        height={1088}
        className="absolute inset-0 -z-20 h-full w-full -scale-x-100 object-cover object-[30%_center] rtl:scale-x-100 lg:object-center"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/80 to-ink/40 md:bg-linear-to-r md:from-ink md:via-ink/85 md:to-ink/10 rtl:md:bg-linear-to-l" />
      <div className="absolute inset-x-0 top-0 -z-10 h-44 bg-linear-to-b from-ink/80 to-transparent" />

      <div className="container-x grid items-end gap-12 pb-12 pt-44 sm:pb-20 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-16 lg:pt-48">
        <div className="min-w-0 max-w-2xl animate-rise">
          <p className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-3.5 py-1.5 text-[0.8125rem] font-semibold text-cyan">
            <ShieldCheck className="size-4" />
            {tr("Government licensed · RL No. 2205")}
          </p>
          <h1 className="mt-7 text-[clamp(2.9rem,7vw,6rem)] font-normal leading-[0.98] tracking-[-0.03em] !text-white">
            {tr("Work abroad,")}{" "}
            <em className="block text-cyan">{tr("the verified way.")}</em>
          </h1>
          <p className="mt-7 max-w-lg text-lg leading-relaxed text-white/75">
            {tr(
              "Every job we recruit for is published under our licence. Check it, then apply directly — no brokers in between.",
            )}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={localePath("/jobs", locale)}
              className="group inline-flex min-h-13 items-center gap-2.5 rounded-full bg-white px-7 font-semibold text-ink shadow-lift transition-transform hover:-translate-y-0.5"
            >
              {tr("Browse job circulars")}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={localePath("/status", locale)}
              className="inline-flex min-h-13 items-center gap-2.5 rounded-full border border-white/25 px-6 font-semibold text-white transition-colors hover:border-white/60 hover:bg-white/5"
            >
              <Search className="size-4" /> {tr("Track your application")}
            </a>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-5 border-t border-white/10 pt-7">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2.5 rtl:space-x-reverse">
                {live.slice(0, 5).map((d) => (
                  <span
                    key={d.slug}
                    className="grid size-9 place-items-center overflow-hidden rounded-full bg-white ring-2 ring-ink"
                  >
                    <Flag
                      country={d.name}
                      size={48}
                      className="max-w-none rounded-none"
                    />
                  </span>
                ))}
              </div>
              <p className="text-sm leading-tight text-white/65">
                <span className="block font-semibold text-white">
                  {tr("{count} destinations").replace(
                    "{count}",
                    number(live.length),
                  )}
                </span>
                {tr("Gulf, Europe and Asia")}
              </p>
            </div>
            <p className="text-sm leading-tight text-white/65">
              <span className="block font-semibold text-white">
                {tr("Since 2016")}
              </span>
              {tr("Licensed recruitment")}
            </p>
            <a
              href={localePath("/request-manpower", locale)}
              className="group text-sm leading-tight text-white/65 hover:text-white"
            >
              <span className="block font-semibold text-white">
                {tr("Hiring workers?")}
              </span>
              <span className="inline-flex items-center gap-1">
                {tr("Request manpower")}
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </a>
          </div>
        </div>

        {featured && (
          <div className="relative hidden lg:block">
            <div
              aria-hidden="true"
              className="absolute inset-x-6 -top-4 bottom-4 rounded-2xl border border-white/10 bg-white/10"
            />
            <Link
              to={localePath("/jobs/$slug", locale) as "/jobs/$slug"}
              params={{ slug: featured.slug }}
              className="group relative block rounded-2xl bg-white p-5 text-ink shadow-lift"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
                  {tr(sample ? "Sample circular" : "Now recruiting")}
                </span>
                {sample ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary">
                    <FileSearch className="size-3.5" /> {tr("Preview")}
                  </span>
                ) : (
                  <JobStatusBadge status={featured.status} />
                )}
              </div>
              <div className="mt-4 overflow-hidden rounded-xl">
                <img
                  src={featured.img}
                  alt=""
                  width={800}
                  height={450}
                  className="aspect-[16/9] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                <Flag country={featured.country} size={20} />{" "}
                {tr(featured.country)}
              </p>
              <p className="mt-1.5 font-display text-xl leading-snug">
                {tr(featured.title)}
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-ink/10 pt-4 text-sm">
                <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                  <Users className="size-4" />{" "}
                  {featured.vacancies === 1
                    ? tr("1 position")
                    : tr("{count} positions").replace(
                        "{count}",
                        number(featured.vacancies),
                      )}
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-primary">
                  {tr("View circular")} <ArrowUpRight className="size-4" />
                </span>
              </div>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- credentials */

function Credentials() {
  const tr = useTranslate();
  const items = [
    {
      icon: Building2,
      label: "Recruitment offices",
      value: "Motijheel and Purana Paltan",
    },
    { icon: BadgeCheck, label: "Industry association", value: "BAIRA member" },
    {
      icon: GraduationCap,
      label: "In-house preparation",
      value: "Raabed Technical Training Center",
    },
    {
      icon: Globe,
      label: "Regional presence",
      value: "Representative in the GCC",
    },
  ];

  return (
    <section
      aria-label={tr("Credentials")}
      className="border-b border-ink/10 bg-white"
    >
      <div className="container-x grid gap-x-10 gap-y-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex items-center gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
              <Icon className="size-5" strokeWidth={1.6} />
            </span>
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">{tr(label)}</p>
              <p className="mt-0.5 font-semibold text-ink">{tr(value)}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ introduction */

function Introduction() {
  const tr = useTranslate();
  const locale = useLocale();
  const { trades } = useSiteSettings();
  const sectors = trades ?? workerCategories;
  const roles = sectors.reduce((sum, c) => sum + c.roles.length, 0);
  const number = useNumber();
  const stats = [
    {
      value: number(new Date().getUTCFullYear() - ESTABLISHED),
      label: "Years of licensed recruitment",
    },
    { value: number(tradeAreas.length), label: "Training programmes" },
    { value: number(sectors.length), label: "Trade sectors" },
    { value: number(roles), label: "Job roles recruited" },
  ];

  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="container-x grid items-center gap-16 md:grid-cols-2 md:gap-12 lg:gap-20">
        <div>
          <p className="eyebrow text-primary">{tr("Who we are")}</p>
          <h2 className="mt-5 text-balance text-[clamp(2.1rem,4vw,3.5rem)] font-normal leading-[1.06]">
            {tr(
              "A licensed bridge between Bangladeshi talent and employers worldwide.",
            )}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            {tr(
              "Our team matches candidates with employers, explains costs in writing and arranges interviews and trade tests in Bangladesh.",
            )}
          </p>
          <div className="mt-10 grid grid-cols-2 gap-3">
            {stats.map(({ value, label }) => (
              <div
                key={label}
                className="rounded-2xl border border-ink/10 bg-white p-5"
              >
                <p className="font-display text-4xl leading-none tracking-[-0.03em] text-ink sm:text-5xl">
                  {value}
                </p>
                <p className="mt-3 text-sm leading-snug text-muted-foreground">
                  {tr(label)}
                </p>
              </div>
            ))}
          </div>
          <a
            href={localePath("/about", locale)}
            className="group mt-8 inline-flex items-center gap-2 font-semibold text-primary"
          >
            {tr("Read the company profile")}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <div className="relative mx-auto w-full max-w-[34rem]">
          <div
            aria-hidden="true"
            className="absolute -end-4 -top-4 h-2/3 w-2/3 rounded-[2rem] bg-primary/10"
          />
          <img
            src={consultation}
            alt={tr(
              "A recruitment officer reviewing a candidate's documents at the Dhaka office",
            )}
            loading="lazy"
            decoding="async"
            width={1024}
            height={1280}
            className="relative aspect-[4/5] w-full rounded-[1.75rem] object-cover shadow-lift"
          />
          <div className="absolute end-4 top-4 inline-flex items-center gap-2 rounded-full bg-ink/85 px-3.5 py-1.5 text-xs font-semibold text-white">
            <span className="size-1.5 rounded-full bg-brand" />{" "}
            {tr("Dhaka head office")}
          </div>
          <div className="absolute -bottom-6 start-4 flex items-center gap-3 rounded-2xl bg-white p-3.5 pe-5 shadow-lift sm:-start-6">
            <img src={logo} alt="" width={44} height={44} className="size-11" />
            <div>
              <p className="text-sm font-semibold text-ink">
                M Abdullah International
              </p>
              <p className="text-xs text-muted-foreground">
                {tr("Recruitment team")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ global reach */

type Placement = "left" | "right" | "top" | "bottom";

/** Main hub per destination, matched to the destination names in the data. */
const hubs: Record<string, [number, number]> = {
  "Saudi Arabia": [46.7, 24.7],
  "United Arab Emirates": [55.3, 25.2],
  Qatar: [51.5, 25.3],
  Kuwait: [48, 29.4],
  Oman: [58.4, 23.6],
  Bahrain: [50.6, 26.2],
  Jordan: [35.9, 31.95],
  Libya: [13.2, 32.9],
  Italy: [12.5, 41.9],
  Romania: [26.1, 44.4],
  Serbia: [20.5, 44.8],
  Lithuania: [25.3, 54.7],
  Albania: [19.8, 41.3],
  Kyrgyzstan: [74.6, 42.9],
  Malaysia: [101.7, 3.1],
};

/** Permanent map labels; Gulf and European states share a callout instead. */
const placements: Record<string, Placement> = {
  Libya: "bottom",
  Jordan: "top",
  Kyrgyzstan: "top",
  Malaysia: "right",
};

const placementClass: Record<Placement, string> = {
  right: "translate-x-3 -translate-y-1/2",
  left: "-translate-x-[calc(100%+0.75rem)] -translate-y-1/2",
  top: "-translate-x-1/2 -translate-y-[calc(100%+0.75rem)]",
  bottom: "-translate-x-1/2 translate-y-3",
};

const GULF = new Set([
  "Saudi Arabia",
  "United Arab Emirates",
  "Qatar",
  "Kuwait",
  "Oman",
  "Bahrain",
]);
const EUROPE = new Set(["Italy", "Romania", "Serbia", "Lithuania", "Albania"]);

type SamplePosting = {
  title: string;
  trade: string;
  positions: number;
  contract: string;
};

/** Illustrative roles, one per destination. Always labelled as samples. */
const samplePostings: Record<string, SamplePosting> = {
  "Saudi Arabia": {
    title: "Masons and carpenters — building project",
    trade: "Construction",
    positions: 40,
    contract: "2-year contract",
  },
  "United Arab Emirates": {
    title: "Heavy vehicle and trailer drivers",
    trade: "Transport",
    positions: 15,
    contract: "2-year contract",
  },
  Qatar: {
    title: "Hotel housekeeping and laundry staff",
    trade: "Hospitality",
    positions: 25,
    contract: "2-year contract",
  },
  Kuwait: {
    title: "Excavator and loader operators",
    trade: "Machinery operators",
    positions: 20,
    contract: "2-year contract",
  },
  Oman: {
    title: "Patient care assistants",
    trade: "Healthcare support",
    positions: 12,
    contract: "2-year contract",
  },
  Bahrain: {
    title: "Electricians and plumbers",
    trade: "Construction",
    positions: 18,
    contract: "2-year contract",
  },
  Jordan: {
    title: "Sewing machine operators — garment factory",
    trade: "Manufacturing",
    positions: 60,
    contract: "3-year contract",
  },
  Libya: {
    title: "Welders and steel fixers",
    trade: "Construction",
    positions: 30,
    contract: "2-year contract",
  },
  Italy: {
    title: "Seasonal agricultural workers",
    trade: "Agriculture",
    positions: 50,
    contract: "Seasonal contract",
  },
  Romania: {
    title: "Construction workers and welders",
    trade: "Construction",
    positions: 35,
    contract: "2-year contract",
  },
  Serbia: {
    title: "Factory production operators",
    trade: "Manufacturing",
    positions: 40,
    contract: "1-year contract",
  },
  Lithuania: {
    title: "Warehouse and logistics operatives",
    trade: "Logistics",
    positions: 25,
    contract: "2-year contract",
  },
  Albania: {
    title: "Hotel and restaurant staff",
    trade: "Hospitality",
    positions: 20,
    contract: "Seasonal contract",
  },
  Kyrgyzstan: {
    title: "Garment factory workers",
    trade: "Garments",
    positions: 45,
    contract: "2-year contract",
  },
  Malaysia: {
    title: "Plantation and manufacturing workers",
    trade: "Manufacturing",
    positions: 80,
    contract: "3-year contract",
  },
};

type Posting = {
  title: string;
  trade: string;
  contract?: string;
  positions?: number;
  country: string;
  slug: string;
  region: string;
  img: string;
  jobSlug?: string;
  status?: JobStatus;
};

const regionFilters = [
  { id: "all", label: "All destinations", regions: [] as string[] },
  { id: "gulf", label: "The Gulf", regions: ["Gulf"] },
  { id: "europe", label: "Europe", regions: ["Europe"] },
  {
    id: "mena",
    label: "Middle East & Africa",
    regions: ["Middle East", "North Africa"],
  },
  { id: "asia", label: "Asia", regions: ["Central Asia", "Southeast Asia"] },
] as const;

type FilterId = (typeof regionFilters)[number]["id"];

function project([lon, lat]: [number, number]): [number, number] {
  return [
    (lon - MAP_VIEW.lonMin) * MAP_VIEW.scale,
    (MAP_VIEW.latMax - lat) * MAP_VIEW.scale,
  ];
}

function at([x, y]: [number, number]) {
  return {
    left: `${(x / MAP_VIEW.width) * 100}%`,
    top: `${(y / MAP_VIEW.height) * 100}%`,
  };
}

const DHAKA = project([90.4, 23.8]);

/** Clustered destinations are grouped under a ringed callout. */
const callouts = [
  {
    id: "gulf",
    label: "The Gulf",
    members: GULF,
    center: project([51.5, 25.8]),
    radius: 92,
    card: project([57, 13]),
    cardClass: "-translate-x-1/2",
    lineTo: project([57, 13]),
    from: [0, 1] as const,
  },
  {
    id: "europe",
    label: "Europe",
    members: EUROPE,
    center: project([19.5, 47]),
    radius: 118,
    card: project([-17.5, 66.5]),
    cardClass: "",
    lineTo: [200, 95] as [number, number],
    from: [-0.71, -0.71] as const,
  },
] as const;

function routeTo([x2, y2]: [number, number]) {
  const [x1, y1] = DHAKA;
  const lift = Math.hypot(x2 - x1, y2 - y1) * 0.28;
  return `M${x1} ${y1} Q${(x1 + x2) / 2} ${(y1 + y2) / 2 - lift} ${x2} ${y2}`;
}

/** The track, light trail and arrow all follow the same curve away from Dhaka. */
function RouteArc({
  slug,
  point,
  index,
  highlighted,
  dimmed,
}: {
  slug: string;
  point: [number, number];
  index: number;
  highlighted: boolean;
  dimmed: boolean;
}) {
  const curve = routeTo(point);
  const id = "arc-" + slug;
  // Space neighbours apart in time, even when the published list changes.
  const phase = (index * 0.382 + 0.15) % 1;
  return (
    <g
      aria-hidden="true"
      pointerEvents="none"
      opacity={dimmed ? 0.15 : 1}
      className="transition-opacity duration-300"
    >
      <defs>
        <path id={id} d={curve} pathLength={100} />
      </defs>
      <use
        href={"#" + id}
        fill="none"
        stroke={"url(#route-" + slug + ")"}
        strokeLinecap="round"
        strokeWidth={highlighted ? 3.2 : 1.7}
        opacity={highlighted || dimmed ? 1 : 0.6}
      />
      <g
        className="route-flow"
        style={{ "--phase": phase.toFixed(3) } as CSSProperties}
      >
        {/* Normalized dashes end together so the comet tapers around bends. */}
        <g className="route-trail" fill="none" stroke="#45f9e2">
          <use
            href={"#" + id}
            strokeDasharray="0 81 19 100"
            opacity=".35"
            strokeWidth="2.2"
          />
          <use
            href={"#" + id}
            strokeDasharray="0 88 12 100"
            opacity=".7"
            strokeWidth="2.8"
          />
          <use
            href={"#" + id}
            strokeDasharray="0 94 6 100"
            stroke="#bafff3"
            strokeWidth="3"
          />
        </g>
        <g
          className="route-arrow"
          style={{ offsetPath: 'path("' + curve + '")' }}
        >
          <use href="#current-tip" />
        </g>
        <circle
          className="route-arrival"
          cx={point[0]}
          cy={point[1]}
          r="8"
          fill="none"
          stroke="#64ffdd"
          strokeWidth="2"
        />
      </g>
    </g>
  );
}

function GlobalReach() {
  const tr = useTranslate();
  const locale = useLocale();
  const number = useNumber();
  const { destinations } = useSiteSettings();
  const { jobs, sample } = usePageData<LoaderData>();
  const [active, setActive] = useState<string | null>(null);
  const [filter, setFilter] = useState<FilterId>("all");
  const [expanded, setExpanded] = useState(false);
  const map = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const hasRoutes = destinations.some((d) => !d.isTarget && hubs[d.name]);

  useEffect(() => {
    if (!map.current || !hasRoutes) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry) setInView(entry.isIntersecting);
    });
    observer.observe(map.current);
    return () => observer.disconnect();
  }, [hasRoutes]);

  function selectRegion(id: FilterId) {
    setFilter(id);
    setExpanded(false);
    setActive(null);
  }

  const live = destinations.filter((d) => !d.isTarget);
  const liveNames = new Set(live.map((d) => d.name));
  const plotted = live.flatMap((d) => {
    const hub = hubs[d.name];
    return hub ? [{ name: d.name, slug: d.slug, point: project(hub) }] : [];
  });
  const isOn = (name: string) =>
    active === name ||
    callouts.some((c) => c.id === active && c.members.has(name));
  const groups = callouts
    .map((c) => ({ ...c, places: live.filter((d) => c.members.has(d.name)) }))
    .filter((c) => c.places.length > 0);

  const postings: Posting[] = live.map((d) => {
    const job = jobs.find((j) => j.country === d.name);
    const base = {
      country: d.name,
      slug: d.slug,
      region: d.region,
      img: d.img,
    };
    if (job) {
      return {
        ...base,
        title: job.title,
        trade: job.category,
        positions: job.vacancies,
        contract: job.contract,
        jobSlug: job.slug,
        status: job.status,
      };
    }
    const example = sample && samplePostings[d.name];
    if (example) return { ...base, ...example };
    return {
      ...base,
      trade: "Destination guide",
      title: d.trades[0] || d.name,
    };
  });
  if (!live.length) return null;
  const chosen = regionFilters.find((f) => f.id === filter)!;
  const visible = chosen.regions.length
    ? postings.filter((p) =>
        (chosen.regions as readonly string[]).includes(p.region),
      )
    : postings;

  return (
    <section
      id="destinations"
      className="relative bg-ink py-24 text-ink-foreground sm:py-32"
    >
      <div id="countries" className="container-x">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow text-cyan">{tr("Global reach")}</p>
            <h2 className="mt-5 text-balance text-[clamp(2.25rem,4.6vw,4rem)] font-normal leading-[1.04] !text-white">
              {tr(
                "From Dhaka to {count} countries across three continents.",
              ).replace("{count}", number(live.length))}
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-white/60 md:col-span-5">
            {tr(
              "Our network runs from two offices in Dhaka to employers across the Gulf, Europe and Asia, with a representative on the ground in the GCC.",
            )}
          </p>
        </div>

        {/* Map */}
        <div className="mt-12 overflow-hidden rounded-[1.75rem] border border-white/10 bg-[radial-gradient(ellipse_at_70%_45%,rgba(84,190,200,0.12),transparent_60%)] p-3 sm:p-6">
          <div
            ref={map}
            className="route-map relative aspect-[1500/820] w-full"
            data-running={inView && !paused}
            dir="ltr"
            onMouseLeave={() => setActive(null)}
          >
            <img
              src={mapLand}
              alt=""
              aria-hidden="true"
              loading="lazy"
              width="1500"
              height="820"
              draggable={false}
              className="absolute inset-0 h-full w-full select-none"
            />
            <svg
              viewBox={`0 0 ${MAP_VIEW.width} ${MAP_VIEW.height}`}
              className="absolute inset-0 h-full w-full"
              role="group"
              aria-label={tr(
                "Map of recruitment routes from Dhaka to each destination",
              )}
            >
              <defs>
                <radialGradient id="current-glow">
                  <stop stopColor="#bafffc" stopOpacity=".94" />
                  <stop offset=".36" stopColor="#14f7d6" stopOpacity=".5" />
                  <stop offset="1" stopColor="#0be6c5" stopOpacity="0" />
                </radialGradient>
                <g id="current-tip">
                  <ellipse cx="-10" rx="30" ry="19" fill="url(#current-glow)" />
                  <path
                    d="M2 0 -15 -7 -11 0 -15 7Z"
                    fill="#edfffc"
                    stroke="#a3fff1"
                    strokeWidth="1.3"
                    strokeLinejoin="round"
                  />
                </g>
                <radialGradient id="dhaka-glow">
                  <stop
                    offset="0"
                    style={{ stopColor: "var(--brand)", stopOpacity: 0.45 }}
                  />
                  <stop
                    offset="1"
                    style={{ stopColor: "var(--brand)", stopOpacity: 0 }}
                  />
                </radialGradient>
                {plotted.map(({ slug, point }) => (
                  <linearGradient
                    key={slug}
                    id={`route-${slug}`}
                    gradientUnits="userSpaceOnUse"
                    x1={DHAKA[0]}
                    y1={DHAKA[1]}
                    x2={point[0]}
                    y2={point[1]}
                  >
                    <stop offset="0" style={{ stopColor: "var(--brand)" }} />
                    <stop offset="1" style={{ stopColor: "var(--cyan)" }} />
                  </linearGradient>
                ))}
              </defs>

              {/* Graticule */}
              <g stroke="white" strokeOpacity="0.06" strokeDasharray="2 8">
                {[0, 20, 40, 60, 80, 100, 120].map((lon) => {
                  const [x] = project([lon, 0]);
                  return (
                    <line
                      key={`lon-${lon}`}
                      x1={x}
                      y1={0}
                      x2={x}
                      y2={MAP_VIEW.height}
                    />
                  );
                })}
                {[0, 20, 40, 60].map((lat) => {
                  const [, y] = project([0, lat]);
                  return (
                    <line
                      key={`lat-${lat}`}
                      x1={0}
                      y1={y}
                      x2={MAP_VIEW.width}
                      y2={y}
                    />
                  );
                })}
              </g>
              <g
                className="max-md:hidden"
                fill="white"
                fillOpacity="0.28"
                fontSize="13"
                letterSpacing="1"
              >
                {[0, 20, 40, 60].map((lat) => {
                  const [, y] = project([0, lat]);
                  return (
                    <text key={`latlabel-${lat}`} x={10} y={y - 6}>
                      {lat === 0 ? "0°" : `${lat}°N`}
                    </text>
                  );
                })}
              </g>
              <g
                fill="white"
                fillOpacity="0.22"
                fontSize="22"
                fontWeight="600"
                letterSpacing="9"
                className="max-sm:hidden"
              >
                <text x={project([14, 8])[0]} y={project([14, 8])[1]}>
                  {tr("AFRICA")}
                </text>
                <text x={project([96, 52])[0]} y={project([96, 52])[1]}>
                  {tr("ASIA")}
                </text>
                <text
                  x={project([76, -9])[0]}
                  y={project([76, -9])[1]}
                  fontStyle="italic"
                  fontWeight="400"
                  letterSpacing="4"
                  fontSize="18"
                >
                  {tr("INDIAN OCEAN")}
                </text>
              </g>

              {/* Highlighted countries */}
              {Object.entries(countryDots)
                .filter(
                  ([name]) => name === "Bangladesh" || liveNames.has(name),
                )
                .map(([name, d]) => (
                  <path
                    key={name}
                    d={d}
                    fill="none"
                    strokeWidth="5.6"
                    strokeLinecap="round"
                    style={{
                      stroke:
                        name === "Bangladesh" ? "var(--brand)" : "var(--cyan)",
                      opacity:
                        name === "Bangladesh"
                          ? 1
                          : active
                            ? isOn(name)
                              ? 1
                              : 0.3
                            : 0.7,
                      transition: "opacity 300ms",
                    }}
                  />
                ))}

              <circle
                cx={DHAKA[0]}
                cy={DHAKA[1]}
                r="150"
                fill="url(#dhaka-glow)"
              />

              {/* Regional callouts */}
              {groups.map(({ id, center: [cx, cy], radius, lineTo, from }) => (
                <g key={`ring-${id}`}>
                  <circle
                    cx={cx}
                    cy={cy}
                    r={radius}
                    fill="white"
                    fillOpacity={active === id ? 0.08 : 0.03}
                    stroke="white"
                    strokeOpacity="0.4"
                    strokeDasharray="4 6"
                  />
                  <line
                    className="max-md:hidden"
                    x1={cx + from[0] * radius}
                    y1={cy + from[1] * radius}
                    x2={lineTo[0]}
                    y2={lineTo[1]}
                    stroke="white"
                    strokeOpacity="0.4"
                  />
                </g>
              ))}

              {/* Routes */}
              {plotted.map(({ name, slug, point }, index) => (
                <RouteArc
                  key={slug}
                  slug={slug}
                  point={point}
                  index={index}
                  highlighted={isOn(name)}
                  dimmed={!!active && !isOn(name)}
                />
              ))}

              {/* Destination markers */}
              {plotted.map(({ name, slug, point: [x, y] }) => (
                <a
                  key={slug}
                  href={localePath("/countries/" + slug, locale)}
                  aria-label={tr(name)}
                  onMouseEnter={() => setActive(name)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(name)}
                  onBlur={() => setActive(null)}
                  className="cursor-pointer"
                >
                  <title>{tr(name)}</title>
                  <circle
                    cx={x}
                    cy={y}
                    r={isOn(name) ? 17 : 12}
                    fill="white"
                    fillOpacity={isOn(name) ? 0.22 : 0.1}
                  />
                  <circle
                    cx={x}
                    cy={y}
                    r="5"
                    style={{ fill: isOn(name) ? "var(--cyan)" : "white" }}
                    stroke="var(--ink)"
                    strokeWidth="1.5"
                  />
                </a>
              ))}

              {/* Dhaka */}
              <circle
                cx={DHAKA[0]}
                cy={DHAKA[1]}
                r="9"
                fill="none"
                strokeWidth="2.5"
                style={{ stroke: "var(--brand)" }}
                className="route-pulse"
              />
              <circle
                cx={DHAKA[0]}
                cy={DHAKA[1]}
                r="9"
                style={{ fill: "var(--brand)" }}
                stroke="white"
                strokeWidth="2.5"
              />
            </svg>

            {plotted.length > 0 && (
              <button
                type="button"
                className="route-toggle absolute top-0 right-0 grid size-10 place-items-center rounded-full border border-white/15 bg-ink/90 text-white/80 transition-colors hover:border-cyan hover:text-cyan"
                aria-label={tr(
                  paused ? "Play route animation" : "Pause route animation",
                )}
                title={tr(
                  paused ? "Play route animation" : "Pause route animation",
                )}
                onClick={() => setPaused((value) => !value)}
              >
                {paused ? (
                  <Play className="size-4" aria-hidden />
                ) : (
                  <Pause className="size-4" aria-hidden />
                )}
              </button>
            )}

            {/* Labels */}
            <div className="pointer-events-none absolute inset-0 hidden md:block">
              {plotted.map(({ name, slug, point }) => {
                const placement =
                  placements[name] ?? (active === name ? "top" : undefined);
                if (!placement) return null;
                return (
                  <a
                    href={localePath("/countries/" + slug, locale)}
                    tabIndex={-1}
                    key={`label-${slug}`}
                    style={at(point)}
                    onMouseEnter={() => setActive(name)}
                    onMouseLeave={() => setActive(null)}
                    className={`pointer-events-auto absolute flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-semibold shadow-lg transition-colors ${placementClass[placement]} ${
                      isOn(name)
                        ? "border-cyan bg-cyan text-ink"
                        : "border-white/15 bg-ink/90 text-white"
                    }`}
                  >
                    <Flag country={name} size={16} />
                    {tr(name)}
                  </a>
                );
              })}
              <span
                style={at(DHAKA)}
                className="absolute flex translate-x-5 -translate-y-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-brand px-3 py-1.5 text-xs font-bold text-accent-foreground shadow-lg"
              >
                {tr("Dhaka")}{" "}
                <span className="font-medium opacity-75">
                  · {tr("Head office")}
                </span>
              </span>
              {groups.map(({ id, label, card, cardClass, places }) => (
                <button
                  type="button"
                  onClick={() => {
                    selectRegion(id);
                    document
                      .getElementById("job-circulars")
                      ?.scrollIntoView({ block: "start" });
                  }}
                  onFocus={() => setActive(id)}
                  onBlur={() => setActive(null)}
                  key={`card-${id}`}
                  style={at(card)}
                  onMouseEnter={() => setActive(id)}
                  onMouseLeave={() => setActive(null)}
                  className={`pointer-events-auto absolute w-40 cursor-pointer rounded-xl text-start border p-3 shadow-xl transition-colors ${cardClass} ${
                    active === id
                      ? "border-cyan bg-ink"
                      : "border-white/15 bg-ink/95"
                  }`}
                >
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-cyan">
                    {tr(label)}
                  </span>
                  <span className="mt-0.5 block text-sm font-semibold text-white">
                    {tr("{count} destinations").replace(
                      "{count}",
                      number(places.length),
                    )}
                  </span>
                  <span className="mt-2 flex flex-wrap gap-1">
                    {places.map((d) => (
                      <Flag key={d.slug} country={d.name} size={18} />
                    ))}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 px-1 text-xs text-white/60 sm:mt-6">
            <span className="flex items-center gap-2">
              <span className="size-2.5 rounded-full bg-brand" />{" "}
              {tr("Dhaka head office")}
            </span>
            <span className="flex items-center gap-2">
              <span className="size-2.5 rounded-full bg-cyan" />{" "}
              {tr("Destination country")}
            </span>
            <span className="flex items-center gap-2">
              <span className="h-0.5 w-6 rounded-full bg-linear-to-r from-brand to-cyan" />{" "}
              {tr("Recruitment route")}
            </span>
            <span className="ms-auto hidden md:inline">
              {tr("Hover a destination to trace its route")}
            </span>
          </div>
        </div>

        {/* Postings */}
        <div
          id="job-circulars"
          className="mt-20 flex scroll-mt-6 flex-wrap items-end justify-between gap-6"
        >
          <div className="max-w-xl">
            <p className="eyebrow text-cyan">
              {tr(
                sample ? "Sample job postings" : "Opportunities by destination",
              )}
            </p>
            <h3 className="mt-4 text-balance font-display text-[clamp(1.9rem,3.4vw,2.75rem)] font-normal leading-[1.08] !text-white">
              {tr("Explore jobs by destination.")}
            </h3>
          </div>
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label={tr("Filter by region")}
          >
            {regionFilters.map((f) => {
              const count = f.regions.length
                ? postings.filter((p) =>
                    (f.regions as readonly string[]).includes(p.region),
                  ).length
                : postings.length;
              if (!count) return null;
              const selected = filter === f.id;
              return (
                <button
                  key={f.id}
                  aria-controls="destination-postings"
                  type="button"
                  aria-pressed={selected}
                  onClick={() => selectRegion(f.id)}
                  className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors ${
                    selected
                      ? "border-white bg-white text-ink"
                      : "border-white/15 text-white/75 hover:border-white/40 hover:text-white"
                  }`}
                >
                  {tr(f.label)}{" "}
                  <span className={selected ? "text-ink/50" : "text-white/40"}>
                    {number(count)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          id="destination-postings"
          className={
            "mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" +
            (expanded ? "" : " compact-postings")
          }
        >
          {visible.map((posting) => (
            <PostingCard
              key={posting.slug}
              posting={posting}
              sample={sample}
              onActive={setActive}
            />
          ))}
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-4">
          {visible.length > 3 && (
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls="destination-postings"
              onClick={() => setExpanded(!expanded)}
              className="min-h-12 rounded-full border border-white/40 px-6 font-semibold text-white sm:hidden"
            >
              {tr(expanded ? "Show fewer" : "Show all destinations")}
            </button>
          )}
          <a
            href={localePath("/jobs", locale)}
            className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-7 font-semibold text-ink transition-transform hover:-translate-y-0.5"
          >
            {tr("View all job circulars")}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}

function PostingCard({
  posting,
  sample,
  onActive,
}: {
  posting: Posting;
  sample: boolean;
  onActive: (name: string | null) => void;
}) {
  const tr = useTranslate();
  const locale = useLocale();
  const number = useNumber();
  const isSample = sample && posting.positions !== undefined;
  const handlers = {
    onMouseEnter: () => onActive(posting.country),
    onMouseLeave: () => onActive(null),
    onFocus: () => onActive(posting.country),
    onBlur: () => onActive(null),
  };
  const className =
    "group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] transition-colors hover:border-cyan/50 hover:bg-white/[0.07]";
  const content = (
    <>
      <div className="relative aspect-[16/10] overflow-hidden bg-white/5">
        <img
          src={posting.img}
          alt=""
          loading="lazy"
          decoding="async"
          width={800}
          height={500}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/25 to-transparent" />
        <span className="absolute start-4 top-4">
          {isSample ? (
            <span className="rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-ink">
              {tr("Sample posting")}
            </span>
          ) : (
            posting.status && <JobStatusBadge status={posting.status} />
          )}
        </span>
        <div className="absolute inset-x-4 bottom-4 flex items-center gap-2.5">
          <Flag country={posting.country} size={28} />
          <div className="min-w-0">
            <p className="truncate font-semibold leading-tight text-white">
              {tr(posting.country)}
            </p>
            <p className="text-xs text-white/65">{tr(posting.region)}</p>
          </div>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cyan">
          {tr(posting.trade)}
        </p>
        <h4 className="mt-2 font-display text-xl leading-snug text-white">
          {tr(posting.title)}
        </h4>
        {posting.positions !== undefined && (
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-white/60">
            <span className="inline-flex items-center gap-1.5">
              <Users className="size-4 text-white/40" />{" "}
              {posting.positions === 1
                ? tr("1 position")
                : tr("{count} positions").replace(
                    "{count}",
                    number(posting.positions),
                  )}
            </span>
            {posting.contract && (
              <span className="inline-flex items-center gap-1.5">
                <CalendarClock className="size-4 text-white/40" />{" "}
                {tr(posting.contract)}
              </span>
            )}
          </div>
        )}
        <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-white transition-colors group-hover:text-cyan">
          {tr(posting.jobSlug ? "View circular" : "Explore destination")}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </>
  );

  return posting.jobSlug ? (
    <Link
      to={localePath("/jobs/$slug", locale) as "/jobs/$slug"}
      params={{ slug: posting.jobSlug }}
      className={className}
      {...handlers}
    >
      {content}
    </Link>
  ) : (
    <a
      href={localePath(`/countries/${posting.slug}`, locale)}
      className={className}
      {...handlers}
    >
      {content}
    </a>
  );
}

/* ------------------------------------------------------------- verify first */

function CircularMock() {
  const tr = useTranslate();
  const rows: { label: string; value: string; flag?: string; ok?: boolean }[] =
    [
      { label: "Destination", value: "Saudi Arabia", flag: "Saudi Arabia" },
      { label: "Position", value: "Masons and carpenters" },
      { label: "Recruiting licence", value: "RL No. 2205", ok: true },
      { label: "Listed on our website", value: "Yes", ok: true },
      { label: "Costs stated in writing", value: "Yes", ok: true },
    ];

  return (
    <div className="relative w-full max-w-sm">
      <div
        aria-hidden="true"
        className="absolute inset-x-6 -bottom-4 top-6 rounded-[1.5rem] bg-white/10"
      />
      <div className="relative rounded-[1.5rem] bg-white p-6 text-ink shadow-lift sm:p-7">
        <div className="flex items-center justify-between gap-4 border-b border-ink/10 pb-5">
          <div className="flex items-center gap-3">
            <img src={logo} alt="" width={40} height={40} className="size-10" />
            <div>
              <p className="text-sm font-semibold text-ink">
                M Abdullah International
              </p>
              <p className="text-xs text-muted-foreground">
                {tr("Job circular · Sample")}
              </p>
            </div>
          </div>
          <span className="grid size-16 shrink-0 -rotate-12 place-items-center rounded-full border-2 border-primary text-center text-[9px] font-bold uppercase leading-tight tracking-wider text-primary">
            {tr("Sample")}
          </span>
        </div>
        <dl className="divide-y divide-ink/5">
          {rows.map((row) => (
            <div
              key={row.label}
              className="flex items-center justify-between gap-4 py-3 text-sm"
            >
              <dt className="text-muted-foreground">{tr(row.label)}</dt>
              <dd className="flex items-center gap-2 text-end font-semibold text-ink">
                {row.flag && <Flag country={row.flag} size={18} />}
                {tr(row.value)}
                {row.ok && (
                  <CheckCircle2 className="size-4 shrink-0 text-primary" />
                )}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 flex items-center gap-2 rounded-xl bg-primary/10 px-4 py-3 text-sm font-semibold text-primary">
          <ShieldCheck className="size-5" /> {tr("Three checks to complete")}
        </p>
      </div>
    </div>
  );
}

function VerifyFirst() {
  const number = useNumber();
  const tr = useTranslate();
  const locale = useLocale();
  const phone = phones[0];
  const checks = [
    {
      icon: FileSearch,
      title: "Is the circular on this website?",
      body: "If a job offered in our name is not listed on our circulars page, we are not recruiting for it.",
      link: { label: "Open the circulars", href: "/jobs" },
    },
    {
      icon: BadgeCheck,
      title: "Is it under RL No. 2205?",
      body: "Our recruitment licence is issued by the Government of Bangladesh. Ask to see it, and match the number.",
      link: { label: "See our licence", href: "/achievements" },
    },
    {
      icon: ReceiptText,
      title: "Did you receive a written receipt?",
      body: "Costs are stated in writing before you commit. Never pay anyone who will not give you a receipt.",
      link: { label: "Our ethical commitments", href: "/ethical-recruitment" },
    },
  ];

  return (
    <section className="py-24 sm:py-32">
      <div className="container-x">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow text-primary">{tr("Protect yourself")}</p>
            <h2 className="mt-5 text-balance text-[clamp(2.1rem,4vw,3.5rem)] font-normal leading-[1.06]">
              {tr("Before you pay anyone, check three things.")}
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
              {tr(
                "Compare the offer with the published circular. If anything differs, call our office before paying.",
              )}
            </p>
          </div>
          {phone && (
            <a
              href={`tel:${phone.number.replace(/[^\d+]/g, "")}`}
              className="group flex items-center gap-4 rounded-2xl border border-ink/10 bg-white p-4 pe-6 shadow-soft transition-colors hover:border-primary/40 md:col-span-5 md:justify-self-end"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                <Phone className="size-5" />
              </span>
              <span>
                <span className="block text-xs text-muted-foreground">
                  {tr("Unsure about an offer? Call to verify")}
                </span>
                <span className="mt-0.5 block font-display text-xl text-ink">
                  {phone.number}
                </span>
              </span>
            </a>
          )}
        </div>

        <div className="offer-checks mt-12 grid gap-5 md:grid-cols-2">
          <div className="relative isolate flex min-h-[30rem] items-center justify-center overflow-hidden rounded-[1.75rem] bg-ink px-6 py-16 sm:px-10">
            <img
              src={mapLand}
              loading="lazy"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 -z-10 h-full w-full object-cover opacity-60"
            />
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_45%,rgba(84,190,200,0.25),transparent_62%)]" />
            <span className="absolute start-5 top-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white">
              <Clock3 className="size-3.5 text-cyan" />{" "}
              {tr("Example checklist")}
            </span>
            <CircularMock />
          </div>

          <ol className="grid gap-4">
            {checks.map(({ icon: Icon, title, body, link }, i) => (
              <li
                key={title}
                className="flex gap-5 rounded-[1.5rem] border border-ink/10 bg-white p-6 transition-colors hover:border-primary/30 sm:p-7"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary/10 font-display text-lg text-primary">
                  {number(i + 1, 2)}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl font-normal leading-snug">
                      {tr(title)}
                    </h3>
                    <Icon
                      className="mt-1 size-5 shrink-0 text-primary/70"
                      strokeWidth={1.6}
                    />
                  </div>
                  <p className="mt-2 leading-relaxed text-muted-foreground">
                    {tr(body)}
                  </p>
                  <a
                    href={localePath(link.href, locale)}
                    className="group mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
                  >
                    {tr(link.label)}
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- journey */

const stepIcons = [
  Search,
  ClipboardList,
  PhoneCall,
  Upload,
  UserCheck,
  FileCheck2,
  Plane,
];

/** A practical pointer per step, drawn from the step descriptions. */
const stepTips = [
  "Filter circulars by your trade and destination.",
  "Check qualifications, contract length and working hours.",
  "Use only the numbers listed on our contact page.",
  "Have your CV, passport details and certificates ready.",
  "Some trades are tested at Raabed Technical Training Center.",
  "Medical, contract and BMET clearance are handled here.",
  "You travel only when every document is in order.",
];

const phases = [
  { label: "Find and check", from: 0, to: 2 },
  { label: "Apply and assess", from: 3, to: 4 },
  { label: "Prepare and travel", from: 5, to: 6 },
];

function phaseOf(index: number) {
  return phases.find((p) => index >= p.from && index <= p.to) ?? phases[0]!;
}

function Journey() {
  const number = useNumber();
  const tr = useTranslate();
  const locale = useLocale();

  return (
    <section id="process" className="bg-white py-24 sm:py-32">
      <div className="container-x">
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow text-primary">{tr("The route abroad")}</p>
            <h2 className="mt-5 text-balance text-[clamp(2.1rem,4vw,3.5rem)] font-normal leading-[1.06]">
              {tr("Seven clear steps, from circular to departure.")}
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
              {tr(
                "You travel only once every document is in order. This is exactly what happens in between.",
              )}
            </p>
          </div>
          <ol className="grid gap-3 md:col-span-5">
            {phases.map((phase, i) => (
              <li
                key={phase.label}
                className="flex items-center gap-4 rounded-2xl border border-ink/10 bg-[#f7f6f2] px-5 py-4"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary font-display text-lg text-primary-foreground">
                  {number(i + 1)}
                </span>
                <div className="min-w-0">
                  <p className="font-semibold text-ink">{tr(phase.label)}</p>
                  <p className="text-sm text-muted-foreground">
                    {tr("Steps")}{" "}
                    <bdi dir="ltr">
                      {number(phase.from + 1, 2)}–{number(phase.to + 1, 2)}
                    </bdi>
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <ol className="relative mt-20 before:absolute before:inset-y-0 before:start-6 before:w-px before:bg-linear-to-b before:from-primary/60 before:via-ink/10 before:to-primary/60 md:before:start-1/2">
          {steps.map((step, i) => {
            const Icon = stepIcons[i] ?? Check;
            return (
              <li
                key={step.title}
                className={`relative pb-8 last:pb-0 md:grid md:grid-cols-2 md:gap-20 md:pb-0 ${i > 0 ? "md:-mt-16" : ""}`}
              >
                <span className="absolute start-6 top-6 z-10 grid size-12 -translate-x-1/2 place-items-center rounded-full border-2 border-primary bg-white text-primary shadow-soft rtl:translate-x-1/2 md:start-1/2">
                  <Icon className="size-5" strokeWidth={1.75} />
                </span>
                <article
                  className={`ms-16 rounded-[1.5rem] border border-ink/10 bg-[#f7f6f2] p-6 transition-colors hover:border-primary/30 hover:bg-white sm:p-7 md:ms-0 ${
                    i % 2 ? "md:col-start-2" : "md:col-start-1"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                      {tr("Step")} {number(i + 1, 2)}
                    </span>
                    <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-muted-foreground">
                      {tr(phaseOf(i).label)}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-normal leading-snug">
                    {tr(step.title)}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">
                    {tr(step.body)}
                  </p>
                  <p className="mt-5 flex items-start gap-2 border-t border-ink/10 pt-4 text-sm font-medium text-ink">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />{" "}
                    {tr(stepTips[i] ?? "")}
                  </p>
                </article>
              </li>
            );
          })}
        </ol>

        <div className="mt-14 flex flex-col items-center text-center">
          <span className="grid size-16 place-items-center rounded-full bg-ink text-cyan shadow-lift">
            <Plane className="size-7" strokeWidth={1.5} />
          </span>
          <h3 className="mt-5 font-display text-3xl font-normal">
            {tr("Ready for step one?")}
          </h3>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a
              href={localePath("/jobs", locale)}
              className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-ink px-6 font-semibold text-ink-foreground transition-transform hover:-translate-y-0.5"
            >
              {tr("Browse job circulars")}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href={localePath("/process", locale)}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-ink/15 px-6 font-semibold text-ink transition-colors hover:border-ink"
            >
              {tr("Process and FAQs")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- training */

function Training() {
  const tr = useTranslate();
  const locale = useLocale();

  return (
    <section id="training" className="py-24 sm:py-32">
      <div className="container-x grid items-center gap-14 md:grid-cols-2 md:gap-12 lg:gap-20">
        <div className="relative">
          <img
            src={training}
            alt={tr(
              "Trainees learning welding and electrical work at Raabed Technical Training Center",
            )}
            loading="lazy"
            decoding="async"
            width={1600}
            height={1104}
            className="aspect-[4/3] w-full rounded-[1.75rem] object-cover shadow-lift"
          />
          <div className="absolute bottom-5 start-5 flex items-center gap-3 rounded-full bg-white py-2 pe-5 ps-2 shadow-soft">
            <span className="grid size-9 place-items-center rounded-full bg-ink text-cyan">
              <GraduationCap className="size-5" strokeWidth={1.6} />
            </span>
            <span className="text-sm font-semibold text-ink">
              {tr("Trade-tested before selection")}
            </span>
          </div>
        </div>
        <div>
          <p className="eyebrow text-primary">{tr(centre.name)}</p>
          <h2 className="mt-5 text-balance text-[clamp(2.1rem,4vw,3.5rem)] font-normal leading-[1.06]">
            {tr("Skilled before they fly.")}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            {tr(
              "Practical trade and language training that prepares candidates for the standards employers expect on day one.",
            )}
          </p>
          <ul className="mt-9 grid gap-x-6 gap-y-4 sm:grid-cols-2">
            {tradeAreas.slice(0, 6).map((area) => (
              <li
                key={area.name}
                className="flex items-center gap-3 font-medium text-ink"
              >
                <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                  <Check className="size-3.5" strokeWidth={2.5} />
                </span>
                {tr(area.name)}
              </li>
            ))}
          </ul>
          <a
            href={localePath("/training", locale)}
            className="group mt-10 inline-flex items-center gap-2 font-semibold text-primary"
          >
            {tr("Explore training programmes")}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- closing */

function Closing() {
  const tr = useTranslate();
  const locale = useLocale();
  const { demo } = useSiteSettings();
  const phone = phones[0];
  const email = emails[0];
  const paths = [
    {
      icon: UserRound,
      eyebrow: "For candidates",
      title: "Start your application",
      action: demo ? "Try the application demo" : "Submit your CV",
      href: "/apply",
    },
    {
      icon: Building2,
      eyebrow: "For employers",
      title: "Build your workforce",
      action: "Request manpower",
      href: "/request-manpower",
    },
  ];

  return (
    <section id="contact" className="pb-24 sm:pb-32">
      <div className="container-x">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-ink px-6 py-14 text-ink-foreground sm:px-12 sm:py-20 lg:px-16">
          <img
            src={departure}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            width={1536}
            height={864}
            className="absolute inset-0 -z-20 h-full w-full object-cover object-[70%_center]"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink via-ink/85 to-ink/35 rtl:bg-linear-to-l" />
          <div className="max-w-2xl">
            <p className="eyebrow text-cyan">{tr("Take the first step")}</p>
            <h2 className="mt-5 text-balance text-[clamp(2.25rem,4.6vw,4rem)] font-normal leading-[1.04] !text-white">
              {tr("Your next chapter starts with a verified first step.")}
            </h2>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {paths.map(({ icon: Icon, eyebrow, title, action, href }) => (
              <a
                key={href}
                href={localePath(href, locale)}
                className="group flex items-center gap-5 rounded-2xl border border-white/15 bg-ink/60 p-6 transition-colors hover:border-cyan/50 hover:bg-ink/80 sm:p-7"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-ink">
                  <Icon className="size-5" strokeWidth={1.75} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-cyan">
                    {tr(eyebrow)}
                  </span>
                  <span className="mt-1 block font-display text-2xl text-white">
                    {tr(title)}
                  </span>
                  <span className="mt-1 block text-sm text-white/60">
                    {tr(action)}
                  </span>
                </span>
                <ArrowUpRight className="size-6 shrink-0 text-white/50 transition-colors group-hover:text-cyan" />
              </a>
            ))}
          </div>
          <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-white/75 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-10">
            {phone && (
              <a
                href={`tel:${phone.number.replace(/[^\d+]/g, "")}`}
                className="inline-flex items-center gap-2 hover:text-white"
              >
                <Phone className="size-4 text-cyan" /> {phone.number}
              </a>
            )}
            {email && (
              <a
                href={`mailto:${email.address}`}
                className="inline-flex items-center gap-2 hover:text-white"
              >
                <Mail className="size-4 text-cyan" /> {email.address}
              </a>
            )}
            <a
              href={localePath("/contact", locale)}
              className="underline underline-offset-4 hover:text-white"
            >
              {tr(
                "Speak with our Dhaka office. We reply to every genuine enquiry.",
              )}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
