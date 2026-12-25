import { createFileRoute } from "@tanstack/react-router";
import {
  ChevronDown,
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
  Phone,
  PhoneCall,
  Plane,
  ReceiptText,
  Search,
  ShieldCheck,
  Upload,
  UserCheck,
  UserRound,
  Users,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Flag } from "@/components/site/flag";
import { JobStatusBadge } from "@/components/site/job-status";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import departure from "@/assets/departure-hall.jpg";
import hero from "@/assets/hero-workforce-v2.jpg";
import logo from "@/assets/mabdullah-logo.png";
import consultation from "@/assets/recruitment-consultation.jpg";
import mapLand from "@/assets/route-map-land.svg";
import worldLand from "@/assets/route-map-world.svg";
import { routeLayout, routeTo, type Point } from "@/lib/destination-map";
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
import { useSiteSettings, whatsappLink } from "@/lib/use-settings";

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
    <div className="recruitment-home relative min-h-screen bg-[#f7f6f2]">
      <SiteHeader variant="overlay" />
      <main>
        <Hero />
        <Credentials />
        <Introduction />
        <PublicUpdates />
        <GlobalReach />
        <VerifyFirst />
        <Journey />
        <Training />
        <Closing />
      </main>
      <SiteFooter />
    </div>
  );
}

/* -------------------------------------------------------------------- hero */

function useMotionInView<T extends HTMLElement>(enabled = true) {
  const target = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!target.current || !enabled) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = typeof IntersectionObserver === "undefined";
    const sync = () => setInView(visible && !preference.matches);
    const observer = visible
      ? null
      : new IntersectionObserver(([entry]) => {
          visible = !!entry?.isIntersecting;
          sync();
        });
    observer?.observe(target.current);
    preference.addEventListener("change", sync);
    sync();
    return () => {
      observer?.disconnect();
      preference.removeEventListener("change", sync);
    };
  }, [enabled]);
  return { target, inView: enabled && inView };
}

function Hero() {
  const tr = useTranslate();
  const locale = useLocale();
  const number = useNumber();
  const { destinations } = useSiteSettings();
  const { jobs, sample } = usePageData<LoaderData>();
  const live = destinations.filter((d) => d.active && !d.isTarget);
  const featured = jobs.find(
    (j) => j.status === "open" || j.status === "closing-soon",
  );
  const { target, inView } = useMotionInView<HTMLElement>();

  return (
    <section
      ref={target}
      data-running={inView}
      className="home-hero relative isolate flex min-h-[min(100svh,58rem)] items-center overflow-hidden bg-ink text-ink-foreground"
    >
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
      <span
        className="hero-atmosphere pointer-events-none absolute inset-0 -z-20 overflow-hidden rtl:-scale-x-100"
        aria-hidden="true"
      />
      <div className="absolute inset-x-0 top-0 -z-10 h-44 bg-linear-to-b from-ink/90 via-ink/35 to-transparent" />

      <div className="container-x grid items-end gap-12 pb-10 pt-44 sm:pb-16 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-16 lg:pt-48">
        <div className="min-w-0 max-w-2xl animate-rise">
          <p className="inline-flex items-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-3.5 py-1.5 text-[0.8125rem] font-semibold text-cyan">
            <ShieldCheck className="size-4" />
            {tr("For candidates")}
          </p>
          <h1 className="mt-7 [overflow-wrap:anywhere] text-[clamp(2.6rem,7vw,6rem)] font-normal leading-[0.98] tracking-[-0.03em] !text-white">
            {tr("Work abroad,")}{" "}
            <em className="block text-cyan">{tr("the verified way.")}</em>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/90">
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

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-white/20 pt-6">
            <a href="#destinations" className="group flex items-center gap-3">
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
              <p className="text-sm leading-snug text-white/80">
                <span className="block font-semibold text-white group-hover:underline group-hover:underline-offset-4">
                  {tr("{count} destinations").replace(
                    "{count}",
                    number(live.length),
                  )}
                </span>
                {live.some(
                  (d) => d.region.includes("America") || d.region === "Oceania",
                )
                  ? tr("International network")
                  : tr("Gulf, Europe and Asia")}
              </p>
            </a>
            <p className="text-sm leading-snug text-white/80">
              <span className="block font-semibold text-white">
                {tr("Since 2016")}
              </span>
              {tr("Licensed recruitment")}
            </p>
            <a
              href={localePath("/request-manpower", locale)}
              className="group text-sm leading-snug text-white/80 hover:text-white"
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
            <a
              href={localePath(
                "/jobs/" + encodeURIComponent(featured.slug),
                locale,
              )}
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
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------- credentials */

function PublicUpdates() {
  const { notices = [], sample } = usePageData<LoaderData>();
  const tr = useTranslate();
  const locale = useLocale();
  return (
    <section className="container-x pb-14 md:pb-20">
      <div className="grid gap-5 border-t border-ink/15 pt-7 md:grid-cols-2 md:gap-14">
        <div>
          <p className="eyebrow mb-2 text-primary">{tr("Explore")}</p>
          {[
            ["/services", "Recruitment services"],
            ["/related-businesses", "Related businesses"],
            ["/success-stories", "Success stories"],
          ].map(([href, label]) => (
            <a
              className="flex min-h-12 items-center justify-between gap-2 border-b border-ink/10 font-semibold hover:text-primary"
              key={href}
              href={localePath(href!, locale)}
            >
              {tr(label!)}
              <ArrowUpRight className="size-4 shrink-0" />
            </a>
          ))}
        </div>
        <div>
          <a
            href={localePath("/notices", locale)}
            className="eyebrow mb-2 inline-flex items-center gap-2 text-primary hover:underline"
          >
            {tr(sample ? "Sample notices" : "Notices")}{" "}
            <ArrowUpRight className="size-4" />
          </a>
          {notices.length ? (
            notices.map((notice) => (
              <a
                className="flex min-h-12 items-center border-b border-ink/10 py-2 text-sm font-medium hover:text-primary"
                key={notice.id}
                href={localePath(
                  "/notices/" + encodeURIComponent(notice.id),
                  locale,
                )}
              >
                {tr(notice.title)}
              </a>
            ))
          ) : (
            <p className="py-3 text-muted-foreground">
              {tr("No current notices.")}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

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
              "M Abdullah International — Your Trusted Partner for Overseas Employment",
            )}
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            {tr(
              "Based in Bangladesh, we connect skilled, semi-skilled and non-skilled workers with overseas employers. We source and screen candidates, arrange interviews and guide applicants through the recruitment process.",
            )}
          </p>
          <div className="mt-8 grid grid-cols-2 gap-x-6 border-b border-ink/15">
            {stats.map(({ value, label }) => (
              <div key={label} className="border-t border-ink/15 py-5">
                <p className="font-display text-4xl leading-none tracking-[-0.03em] text-primary sm:text-5xl">
                  {value}
                </p>
                <p className="mt-2 text-sm leading-snug text-muted-foreground">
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
            className="relative aspect-[5/4] w-full rounded-[1.75rem] bg-secondary object-cover shadow-lift md:aspect-[4/5]"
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
    regions: ["Middle East", "North Africa", "Africa"],
  },
  {
    id: "asia",
    label: "Asia",
    regions: [
      "Central Asia",
      "Southeast Asia",
      "South Asia",
      "East Asia",
      "Asia",
    ],
  },
  {
    id: "americas",
    label: "Americas",
    regions: ["North America", "South America", "Americas"],
  },
  { id: "oceania", label: "Oceania", regions: ["Oceania"] },
] as const;

type FilterId = (typeof regionFilters)[number]["id"];

function at([x, y]: [number, number]) {
  return {
    left: `${(x / MAP_VIEW.width) * 100}%`,
    top: `${(y / MAP_VIEW.height) * 100}%`,
  };
}

/** A feathered band of light travels along the route, fading at both ends. */
function RouteArc({
  slug,
  origin,
  point,
  index,
  count,
  running,
  highlighted,
  dimmed,
}: {
  slug: string;
  origin: Point;
  point: Point;
  index: number;
  count: number;
  running: boolean;
  highlighted: boolean;
  dimmed: boolean;
}) {
  const id = "arc-" + slug;
  const dx = point[0] - origin[0];
  const dy = point[1] - origin[1];
  // Start and finish fully outside the line so there's no flash on repeat.
  const start = -0.36 * dx + " " + -0.36 * dy;
  const end = dx + " " + dy;
  // Keep about five lights in transit. A focused route repeats without a long gap.
  const phase = (index * 0.381966 + 0.15) % 1;
  const period = highlighted ? 8 : Math.max(8, count * 1.2);
  return (
    <g
      aria-hidden="true"
      pointerEvents="none"
      opacity={dimmed ? 0.15 : 1}
      className="transition-opacity duration-300"
    >
      <defs>
        <path
          id={id}
          d={routeTo(origin, point)}
          vectorEffect="non-scaling-stroke"
        />
      </defs>
      <use
        href={"#" + id}
        fill="none"
        stroke={"url(#route-" + slug + ")"}
        strokeLinecap="round"
        className="route-track"
        strokeWidth={highlighted ? 2 : 1.25}
        opacity={highlighted || dimmed ? 0.8 : 0.45}
      />
      {running && (
        <g
          className="route-flow"
          fill="none"
          stroke={"url(#fiber-" + slug + ")"}
          strokeLinecap="round"
        >
          <defs>
            <linearGradient
              id={"fiber-" + slug}
              href="#fiber-stops"
              gradientUnits="userSpaceOnUse"
              x1={origin[0]}
              y1={origin[1]}
              x2={point[0]}
              y2={point[1]}
              gradientTransform={"translate(" + start + ")"}
            >
              <animateTransform
                attributeName="gradientTransform"
                type="translate"
                values={start + ";" + end + ";" + end}
                keyTimes={"0;" + (7.65 / period).toFixed(5) + ";1"}
                dur={period + "s"}
                begin={(-phase * period).toFixed(3) + "s"}
                repeatCount="indefinite"
              />
            </linearGradient>
          </defs>
          {/* The halo follows the same curve as the core, without a point or flash. */}
          <use
            href={"#" + id}
            className="fiber-halo"
            strokeWidth="13"
            opacity=".08"
          />
          <use
            href={"#" + id}
            className="fiber-glow"
            strokeWidth="7"
            opacity=".16"
          />
          <use
            href={"#" + id}
            className="fiber-edge"
            strokeWidth="4"
            opacity=".26"
          />
          <use
            href={"#" + id}
            className="fiber-core"
            strokeWidth="2.25"
            opacity=".94"
          />
        </g>
      )}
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
  const directory = useRef<HTMLDivElement>(null);
  const live = destinations.filter((d) => d.active && !d.isTarget);
  const { plotted, project, scale, world, dotTransform, origin } =
    routeLayout(destinations);
  const { target, inView } = useMotionInView<HTMLDivElement>(
    plotted.length > 0,
  );
  function selectRegion(id: FilterId) {
    setFilter(id);
    setExpanded(false);
    setActive(null);
  }

  const liveNames = new Map(plotted.map((d) => [d.canonical, d.name]));
  // Regional membership comes from the same records as the posting filters.
  const callouts = [
    {
      id: "gulf",
      region: "Gulf",
      label: "The Gulf",
      center: project([51.5, 25.8]),
      radius: 92 * scale,
      card: project([57, 13]),
      cardClass: "-translate-x-1/2",
      from: [0, 1],
    },
    {
      id: "europe",
      region: "Europe",
      label: "Europe",
      center: project([19.5, 47]),
      radius: 118 * scale,
      card: project([-17.5, 66.5]),
      cardClass: "",
      from: [-0.71, -0.71],
    },
  ] as const;
  // Reserve the card footprint at the narrowest desktop breakpoint. A new
  // destination always takes priority over a regional label.
  const groups = callouts.flatMap((c) => {
    const places = plotted.filter((d) => d.region === c.region);
    if (!places.length) return [];
    const cardPositions: Point[] =
      c.id === "europe"
        ? [c.card, [25, 15], [25, 560]]
        : [c.card, [770, 560], [1280, 560]];
    const cardHeight = places.length > 6 ? 245 : 210;
    const card = cardPositions.find(([left, top]) => {
      const x = c.id === "gulf" ? left - 185 : left;
      return (
        x >= 0 &&
        x + 370 <= 1500 &&
        top + cardHeight <= 820 &&
        !plotted.some(
          ({ point: [px, py] }) =>
            px > x - 14 &&
            px < x + 384 &&
            py > top - 14 &&
            py < top + cardHeight,
        )
      );
    });
    if (!card) return [];
    const lineTo: Point =
      c.id === "europe" ? [card[0] + 175, card[1] + 80] : card;
    return [{ ...c, card, lineTo, places }];
  });
  const isOn = (name: string) =>
    active === name ||
    groups.some(
      (c) => c.id === active && c.places.some((d) => d.name === name),
    );
  const continents = new Set(
    live.map((d) => {
      if (d.region.includes("Africa")) return "Africa";
      if (
        d.region.includes("Asia") ||
        d.region === "Gulf" ||
        d.region === "Middle East"
      )
        return "Asia";
      return d.region;
    }),
  );
  const reachTitle =
    live.length === 1
      ? "From Dhaka to one country."
      : continents.size === 3
        ? "From Dhaka to {count} countries across three continents."
        : "From Dhaka to {count} countries.";
  const hasWorldwideRoutes = Array.from(continents).some(
    (c) => !["Africa", "Asia", "Europe"].includes(c),
  );

  const postings: Posting[] = live.map((d) => {
    const job = jobs.find(
      (j) =>
        j.country === d.name && j.status !== "closed" && j.status !== "draft",
    );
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
    return {
      ...base,
      trade: "Destination guide",
      title: d.trades[0] || d.name,
    };
  });
  if (!live.length) return null;
  const filters = regionFilters
    .map(({ id, label, regions }) => ({
      id,
      label,
      items: regions.length
        ? postings.filter((p) =>
            (regions as readonly string[]).includes(p.region),
          )
        : postings,
    }))
    .filter((f) => f.items.length);
  // A dashboard edit may remove the last country in the selected region.
  const chosen = filters.find((f) => f.id === filter) ?? filters[0]!;
  // Put destinations with circulars first even when the client adds new countries.
  const visible = [...chosen.items].sort(
    (a, b) => Number(Boolean(b.jobSlug)) - Number(Boolean(a.jobSlug)),
  );
  const hasPostings = visible.some((item) => item.jobSlug);
  function toggleDirectory() {
    setExpanded(!expanded);
    if (expanded) {
      directory.current?.scrollIntoView({ block: "start" });
      directory.current?.focus({ preventScroll: true });
    }
  }

  return (
    <section
      id="destinations"
      className="relative bg-ink py-20 text-ink-foreground sm:py-24"
    >
      <div id="countries" className="container-x">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <p className="eyebrow text-cyan">{tr("Global reach")}</p>
            <h2 className="mt-5 text-balance text-[clamp(2.25rem,4.6vw,4rem)] font-normal leading-[1.04] !text-white">
              {tr(reachTitle).replace("{count}", number(live.length))}
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-white/80 md:col-span-5">
            {tr(
              hasWorldwideRoutes
                ? "Our Dhaka offices connect candidates in Bangladesh with overseas employers. Select a destination to see its recruitment details."
                : "Our network runs from two offices in Dhaka to employers across the Gulf, Europe and Asia, with a representative on the ground in the GCC.",
            )}
          </p>
        </div>

        {/* Map */}
        <div className="mt-12 overflow-hidden rounded-[1.75rem] border border-white/10 bg-[radial-gradient(ellipse_at_70%_45%,rgba(84,190,200,0.12),transparent_60%)] p-3 sm:p-6">
          <div
            ref={target}
            className="route-map relative aspect-[1500/820] w-full"
            data-running={inView}
            dir="ltr"
            onMouseLeave={() => setActive(null)}
          >
            {!world && (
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
            )}
            <svg
              viewBox={`0 0 ${MAP_VIEW.width} ${MAP_VIEW.height}`}
              className="absolute inset-0 h-full w-full"
              role="group"
              aria-label={tr(
                "Map of recruitment routes from Dhaka to each destination",
              )}
            >
              <defs>
                <linearGradient id="fiber-stops">
                  <stop offset="0" stopColor="#1bc6b8" stopOpacity="0" />
                  <stop offset=".05" stopColor="#1bc6b8" stopOpacity=".12" />
                  <stop offset=".105" stopColor="#29ead0" stopOpacity=".55" />
                  <stop offset=".15" stopColor="#53f8d9" stopOpacity=".92" />
                  <stop offset=".18" stopColor="#9bffe8" />
                  <stop offset=".21" stopColor="#53f8d9" stopOpacity=".92" />
                  <stop offset=".255" stopColor="#29ead0" stopOpacity=".55" />
                  <stop offset=".31" stopColor="#1bc6b8" stopOpacity=".12" />
                  <stop offset=".36" stopColor="#1bc6b8" stopOpacity="0" />
                </linearGradient>
                <radialGradient id="dhaka-glow">
                  <stop
                    offset="0"
                    style={{ stopColor: "var(--brand)", stopOpacity: 0.16 }}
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
                    x1={origin[0]}
                    y1={origin[1]}
                    x2={point[0]}
                    y2={point[1]}
                  >
                    <stop offset="0" style={{ stopColor: "var(--brand)" }} />
                    <stop offset="1" style={{ stopColor: "var(--cyan)" }} />
                  </linearGradient>
                ))}
              </defs>

              {world && (
                <image
                  href={worldLand}
                  {...world}
                  aria-hidden="true"
                  pointerEvents="none"
                />
              )}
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
                    transform={dotTransform}
                    d={d}
                    fill="none"
                    strokeWidth="5.6"
                    strokeLinecap="round"
                    style={{
                      stroke:
                        name === "Bangladesh" ? "var(--brand)" : "var(--cyan)",
                      opacity:
                        name === "Bangladesh"
                          ? 0.75
                          : active
                            ? isOn(liveNames.get(name) ?? name)
                              ? 1
                              : 0.3
                            : 0.55,
                      transition: "opacity 300ms",
                    }}
                  />
                ))}

              <circle
                cx={origin[0]}
                cy={origin[1]}
                r="110"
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
                  origin={origin}
                  point={point}
                  index={index}
                  count={plotted.length}
                  running={inView}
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
                    style={{ fill: isOn(name) ? "var(--cyan)" : "#b6d4d4" }}
                    stroke="var(--ink)"
                    strokeWidth="1.5"
                  />
                </a>
              ))}

              {/* Dhaka */}
              <circle
                className="route-origin"
                cx={origin[0]}
                cy={origin[1]}
                r="9"
                style={{ fill: "var(--brand)" }}
                stroke="#bbddce"
                strokeWidth="2"
              />
            </svg>

            {/* Labels */}
            <div className="pointer-events-none absolute inset-0 hidden md:block">
              {plotted.map(({ name, slug, point, canonical }) => {
                const [x, y] = point;
                const preferred = placements[canonical];
                const nearby = plotted.some(
                  (other) =>
                    other.slug !== slug &&
                    Math.abs(other.point[0] - x) < 195 &&
                    Math.abs(other.point[1] - y) < 105,
                );
                // Show distant additions by name. Crowded pins reveal their
                // label on hover or focus, in the direction with space.
                const reveal =
                  active === name ||
                  (!nearby && !Object.hasOwn(countryDots, canonical));
                const placement =
                  (nearby && preferred === "right" ? undefined : preferred) ??
                  (reveal
                    ? x < 180
                      ? "right"
                      : x > 1320
                        ? "left"
                        : y < 110
                          ? "bottom"
                          : "top"
                    : undefined);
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
                        ? "z-10 border-cyan bg-cyan text-ink"
                        : "border-white/15 bg-ink/90 text-white"
                    }`}
                  >
                    <Flag country={canonical} size={16} />
                    {tr(name)}
                  </a>
                );
              })}
              <span
                style={at(origin)}
                className={
                  "absolute flex items-center gap-2 whitespace-nowrap rounded-full border border-[#448977] bg-[#17483e] px-3 py-1.5 text-xs font-bold text-[#c3e8d8] shadow-lg " +
                  (origin[0] > 1120 ||
                  plotted.some(
                    ({ point: [x, y] }) =>
                      x > origin[0] &&
                      x - origin[0] < 365 &&
                      Math.abs(y - origin[1]) < 48,
                  )
                    ? "-translate-x-1/2 translate-y-5"
                    : "translate-x-5 -translate-y-1/2")
                }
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
                    {places.slice(0, 6).map((d) => (
                      <Flag key={d.slug} country={d.canonical} size={18} />
                    ))}
                    {places.length > 6 && (
                      <span className="text-[10px]">
                        +{number(places.length - 6)}
                      </span>
                    )}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 px-1 text-xs text-white/80 sm:mt-6">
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
          ref={directory}
          tabIndex={-1}
          className="mt-16 flex scroll-mt-6 flex-wrap items-end justify-between gap-6"
        >
          <div className="max-w-xl">
            <p className="eyebrow text-cyan">
              {tr(
                !hasPostings
                  ? "Destination guide"
                  : sample
                    ? "Sample job postings"
                    : "Opportunities by destination",
              )}
            </p>
            <h3 className="mt-4 text-balance font-display text-[clamp(1.9rem,3.4vw,2.75rem)] font-normal leading-[1.08] !text-white">
              {tr(
                hasPostings
                  ? "Explore jobs by destination."
                  : "Countries we work in",
              )}
            </h3>
          </div>
          <label className="relative flex w-full items-center sm:hidden">
            <span className="sr-only">{tr("Filter by region")}</span>
            <Globe
              className="pointer-events-none absolute start-4 size-5 text-cyan"
              aria-hidden
            />
            <select
              className="h-12 w-full appearance-none truncate rounded-xl border border-white/30 bg-ink px-12 text-base font-semibold text-white"
              value={chosen.id}
              onChange={(event) =>
                selectRegion(event.currentTarget.value as FilterId)
              }
              aria-controls="destination-postings"
            >
              {filters.map((f) => (
                <option key={f.id} value={f.id}>
                  {tr(f.label)} ({number(f.items.length)})
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute end-4 size-5"
              aria-hidden
            />
          </label>
          <div
            className="hidden flex-wrap gap-2 sm:flex"
            role="group"
            aria-label={tr("Filter by region")}
          >
            {filters.map((f) => {
              const count = f.items.length;
              const selected = chosen.id === f.id;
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
                  <span className={selected ? "text-ink/70" : "text-white/70"}>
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
            "mt-6 grid gap-5 sm:mt-9 sm:grid-cols-2 lg:grid-cols-3" +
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
              onClick={toggleDirectory}
              className={
                "inline-flex min-h-12 items-center gap-2 rounded-full border border-white/40 px-6 font-semibold text-white hover:border-white " +
                (visible.length <= 4
                  ? "sm:hidden"
                  : visible.length <= 6
                    ? "lg:hidden"
                    : "")
              }
            >
              {tr(expanded ? "Show fewer" : "Show all destinations")}
              {!expanded && (
                <span className="text-cyan">({number(visible.length)})</span>
              )}
              <ChevronDown
                aria-hidden
                className={expanded ? "size-4 rotate-180" : "size-4"}
              />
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
      <div className="relative aspect-[16/8] overflow-hidden bg-white/5">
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
            <p className="font-semibold leading-tight text-white">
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
    <a
      href={localePath("/jobs/" + encodeURIComponent(posting.jobSlug), locale)}
      className={className}
      {...handlers}
    >
      {content}
    </a>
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
  { label: "Find and check", from: 0, to: 2, tone: "ocean" },
  { label: "Apply and assess", from: 3, to: 4, tone: "amber" },
  { label: "Prepare and travel", from: 5, to: 6, tone: "jade" },
];

function phaseOf(index: number) {
  return phases.find((p) => index >= p.from && index <= p.to) ?? phases[0]!;
}

function revealStep(id: string) {
  if (!/^process-step-\d+$/.test(id)) return;
  const panel = document.getElementById(id)?.querySelector("details");
  if (panel) panel.open = true;
}

function Journey() {
  const number = useNumber();
  const tr = useTranslate();
  const locale = useLocale();

  // Phase links, bookmarked steps and language changes all target the same IDs.
  useEffect(() => {
    const reveal = () => revealStep(window.location.hash.slice(1));
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, []);

  return (
    <section id="process" className="bg-white py-20 sm:py-24">
      <div className="container-x grid items-start gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] lg:gap-x-16 xl:gap-x-24">
        <div className="journey-intro lg:sticky lg:top-10 lg:row-span-2">
          <div>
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
          <ol className="mt-7 grid gap-2 sm:grid-cols-3 lg:grid-cols-1">
            {phases.map((phase) => (
              <li key={phase.label} data-phase={phase.tone}>
                <a
                  className="phase-link group flex h-full items-center gap-3 rounded-xl border px-4 py-3 sm:flex-wrap sm:gap-y-1 lg:flex-nowrap"
                  href={"#process-step-" + (phase.from + 1)}
                  onClick={() => revealStep("process-step-" + (phase.from + 1))}
                >
                  <span className="flex flex-1 flex-wrap items-center justify-between gap-x-3 gap-y-1">
                    <span className="font-bold">{tr(phase.label)}</span>
                    <span className="text-sm text-ink/75">
                      {tr("Steps")}{" "}
                      <bdi dir="ltr">
                        {number(phase.from + 1, 2)}–{number(phase.to + 1, 2)}
                      </bdi>
                    </span>
                  </span>
                  <ChevronDown
                    className="size-4 shrink-0 motion-safe:transition-transform motion-safe:group-hover:translate-y-0.5"
                    aria-hidden
                  />
                </a>
              </li>
            ))}
          </ol>
        </div>

        <ol className="journey-track relative">
          {steps.map((step, i) => {
            const Icon = stepIcons[i] ?? Check;
            const phase = phaseOf(i);
            return (
              <li
                id={"process-step-" + (i + 1)}
                key={step.title}
                data-phase={phase.tone}
                className="relative scroll-mt-8 pb-3 last:pb-0"
              >
                <article className="ms-12 rounded-2xl border sm:ms-16">
                  <details open={i === 0} className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-2xl p-4 sm:px-6 sm:py-5">
                      <span className="phase-pin absolute start-0 top-5 grid size-9 place-items-center rounded-full text-white sm:size-11">
                        <Icon
                          className="size-5"
                          strokeWidth={1.75}
                          aria-hidden
                        />
                      </span>
                      <span>
                        <span className="phase-caption block text-xs font-bold uppercase tracking-[0.12em]">
                          {tr("Step")} {number(i + 1, 2)}
                        </span>
                        <span className="mt-1 block font-display text-xl leading-snug text-ink sm:text-2xl">
                          {tr(step.title)}
                        </span>
                      </span>
                      <ChevronDown
                        className="size-5 shrink-0 motion-safe:transition-transform group-open:rotate-180"
                        aria-hidden
                      />
                    </summary>
                    <div className="px-4 pb-5 sm:px-6 sm:pb-6">
                      <p className="leading-relaxed text-ink/85">
                        {tr(step.body)}
                      </p>
                      <p className="phase-tip mt-4 flex items-start gap-2 border-t pt-4 text-sm font-semibold">
                        <CheckCircle2
                          className="mt-0.5 size-4 shrink-0"
                          aria-hidden
                        />
                        {tr(stepTips[i] ?? "")}
                      </p>
                    </div>
                  </details>
                </article>
              </li>
            );
          })}
        </ol>
        <div className="flex flex-wrap items-center gap-3 lg:col-start-2 lg:ms-16">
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
  const settings = useSiteSettings();
  const whatsapp = whatsappLink(settings);
  const { demo } = settings;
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
            {whatsapp && (
              <a
                className="underline underline-offset-4 hover:text-white"
                rel="noopener noreferrer"
                target="_blank"
                href={whatsapp}
              >
                {tr("WhatsApp us")}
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
