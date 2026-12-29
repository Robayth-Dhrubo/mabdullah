import { createFileRoute } from "@tanstack/react-router";
import {
  ChevronDown,
  ArrowRight,
  CalendarClock,
  Check,
  CheckCircle2,
  ClipboardList,
  FileCheck2,
  Globe,
  PhoneCall,
  Plane,
  Search,
  Upload,
  UserCheck,
  Users,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { ActionLink, Head, useOfficeActions } from "@/components/site/blocks";
import { Flag } from "@/components/site/flag";
import { Glow } from "@/components/site/glow";
import { Diamond } from "@/components/site/lattice";
import { Mosaic } from "@/components/site/mosaic";
import { ChangingWord, CountryRibbon, CountUp } from "@/components/site/moving";
import { JobStatusBadge } from "@/components/site/job-status";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import interviews from "@/assets/company/office-interviews.jpg";
import office from "@/assets/company/office-welcome.jpg";
import raihan from "@/assets/company/raihan-shihab.jpg";
import twoCandidates from "@/assets/company/two-candidates.jpg";
import mapLand from "@/assets/route-map-land.svg";
import worldLand from "@/assets/route-map-world.svg";
import { byContinent } from "@/lib/countries";
import { routeLayout, routeTo, type Point } from "@/lib/destination-map";
import laosDeparture from "@/assets/company/laos-departure.jpg";
import { officeDirectory } from "@/lib/contact";
import type { JobStatus } from "@/lib/domain";
import { useT as useTranslate, useLocale, localePath } from "@/lib/i18n";
import { indexLoader } from "@/lib/page-loaders";
import { usePageData } from "@/lib/page-data";
import { steps } from "@/lib/process";
import { locales } from "@/lib/language";
import { noticeCountry, noticePicture } from "@/lib/notice-picture";
import { DOTS, MAP_VIEW, countryDots } from "@/lib/route-map";
import { workerCategories } from "@/lib/services";
import { centre, tradeAreas } from "@/lib/training";
import { useSiteSettings } from "@/lib/use-settings";

export const Route = createFileRoute("/")({
  loader: indexLoader,
  head: () => ({
    meta: [
      {
        title: "M Abdullah International | Overseas Employment from Bangladesh",
      },
      {
        name: "description",
        content:
          "Established in 2016, M Abdullah International (RL No. 2205) is a licensed agency in Dhaka recruiting Bangladeshi workers for verified jobs in Europe, Asia, the Middle East, Africa and the Americas.",
      },
      {
        property: "og:title",
        content: "M Abdullah International | Work abroad the verified way",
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
    <div className="recruitment-home relative min-h-screen bg-background">
      <SiteHeader variant="overlay" />
      <main>
        <Hero />
        <Introduction />
        <GlobalReach />
        <VerifyFirst />
        <Journey />
        <Training />
        <PublicUpdates />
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

/** The trades people leave for, in the place of one word of the headline. */
const trades = ["Work", "Weld", "Build", "Cook", "Drive"];

/** The company's own photographs, cut to the diamonds they are shown in. */
const photographs = import.meta.glob<string>("../assets/mosaic/*.webp", {
  eager: true,
  import: "default",
  query: "?url",
});
const pick = (size: "big" | "one", names: string) =>
  names.split(" ").map((name) => {
    const url = photographs[`../assets/mosaic/${size}-${name}.webp`];
    if (!url) throw new Error("There is no photograph " + name);
    return url;
  });
const middlePhotographs = pick(
  "big",
  "raihan site departure candidate-2 arrival saudi",
);
/** In this order they fill the diamonds, so that no two alike touch. */
const smallPhotographs = pick(
  "one",
  "departure-1 shirt site-1 terminal arrival-2 road-2 passport-1 site-3 interview departure-4 candidate-1 bag site-4 arrival-3 " +
    "office road-1 departure-2 site-2 arrival-1 waiting departure-5 passport-2 arrival-4 studio departure-3",
);

function Hero() {
  const tr = useTranslate();
  const locale = useLocale();
  const { destinations } = useSiteSettings();
  const live = destinations.filter((d) => d.active && !d.isTarget);
  const { target, inView } = useMotionInView<HTMLElement>();
  // Where nobody has checked the single words, the headline stays whole.
  const [before, after] = (locales as readonly string[]).includes(locale)
    ? tr("{word} abroad,").split("{word}")
    : [];

  return (
    <section
      ref={target}
      data-running={inView}
      className="home-hero relative isolate overflow-hidden bg-background"
    >
      <Glow />
      <div className="container-x grid items-center gap-x-10 gap-y-12 pb-10 pt-36 sm:pt-40 lg:grid-cols-[1.12fr_1fr] lg:pb-16 lg:pt-44">
        <div className="min-w-0">
          <h1 className="text-[clamp(2.6rem,1.85rem+3.9vw,4.6rem)] leading-[1.03] lg:text-[clamp(4.3rem,6.9vw,6.25rem)]">
            {after === undefined ? (
              tr("Work abroad,")
            ) : (
              <>
                <span className="sr-only">{tr("Work abroad,")}</span>
                <span aria-hidden translate="no" className="whitespace-nowrap">
                  {before}
                  <ChangingWord words={trades.map((word) => tr(word))} />
                  {after}
                </span>
              </>
            )}{" "}
            <span className="accent">{tr("the verified way.")}</span>
          </h1>
          <p className="mt-7 max-w-lg text-pretty text-lg leading-relaxed text-foreground/85 sm:text-xl">
            {tr(
              "Every job we recruit for is published under our licence. Check it, then apply directly, with no brokers in between.",
            )}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <ActionLink
              action={{ label: "Browse job circulars", href: "/jobs" }}
              tone="pill"
            />
            <ActionLink
              action={{
                label: "Track your application",
                href: "/status",
                icon: Search,
              }}
              tone="line"
            />
          </div>
        </div>
        <Mosaic
          large={middlePhotographs}
          small={smallPhotographs}
          label="From our office to the job site."
          className="mx-auto w-full max-w-[38rem]"
        />
      </div>
      {live.length > 0 && (
        <div className="relative border-t border-ink/10 text-ink">
          {live.length > 11 ? (
            <CountryRibbon countries={live} />
          ) : (
            <p className="container-x py-4 font-semibold">
              {live.map((d) => tr(d.name)).join(", ")}
            </p>
          )}
        </div>
      )}
    </section>
  );
}

/* ----------------------------------------------------------------- notices */

function PublicUpdates() {
  const { notices = [] } = usePageData<LoaderData>();
  const tr = useTranslate();
  const locale = useLocale();
  // The notice's own picture, or one of the office. Never the same one twice.
  const pictures: string[] = [];
  for (const { kind, title } of notices)
    pictures.push(
      [
        noticePicture(kind, noticeCountry({ title })),
        office,
        interviews,
        raihan,
      ]
        .filter((picture) => picture !== undefined)
        .find((picture) => !pictures.includes(picture)) ?? office,
    );
  return (
    <section className="py-20 sm:py-24 lg:py-32">
      <div className="container-x" data-reveal-children>
        <Head center title="Straight from" accent="the notice board." />
        {notices.length ? (
          <ul className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-3">
            {notices.map((notice, i) => {
              const picture = pictures[i]!;
              return (
                <li key={notice.id}>
                  <a
                    className="group block"
                    href={localePath(
                      "/notices/" + encodeURIComponent(notice.id),
                      locale,
                    )}
                  >
                    <span className="block overflow-hidden rounded-[1.75rem]">
                      <img
                        src={picture}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    </span>
                    <h3 className="mt-6 text-balance text-2xl leading-tight group-hover:underline group-hover:decoration-1 group-hover:underline-offset-4">
                      {tr(notice.title)}
                    </h3>
                    <span className="mt-4 inline-flex items-center gap-2 font-semibold text-primary">
                      {tr("Read the notice")}
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="mt-8 text-center text-lg text-muted-foreground">
            {tr("No current notices.")}
          </p>
        )}
        <div className="mt-14 flex justify-center">
          <ActionLink
            action={{ label: "All notices", href: "/notices" }}
            tone="line"
          />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ introduction */

function Introduction() {
  const tr = useTranslate();
  const { trades, destinations } = useSiteSettings();
  const sectors = trades ?? workerCategories;
  const countries = destinations.filter((d) => d.active && !d.isTarget).length;
  const stats = [
    {
      value: new Date().getUTCFullYear() - ESTABLISHED,
      label: "Years of licensed recruitment",
    },
    ...(countries ? [{ value: countries, label: "Target countries" }] : []),
    {
      value: sectors.reduce((sum, c) => sum + c.roles.length, 0),
      label: "Job roles recruited",
    },
    { value: tradeAreas.length, label: "Training programmes" },
  ];

  return (
    <section id="about" className="py-20 sm:py-24 lg:py-32">
      <div className="container-x" data-reveal-children>
        <Head
          center
          eyebrow="Who we are"
          title="Behind every worker,"
          accent="a family is waiting."
          intro="So every cost is in writing, the contract you sign is the one you work under, and if the job abroad differs from the promise, you call us."
        />
        <div className="mt-10 flex justify-center">
          <ActionLink
            action={{ label: "Read the company profile", href: "/about" }}
            tone="line"
          />
        </div>
        <ul className="mx-auto mt-16 grid max-w-5xl grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3 sm:gap-x-8">
          <li>
            <Diamond
              src={twoCandidates}
              alt="A candidate in the company shirt"
              position="24% 40%"
              accents={0}
            />
          </li>
          <li className="max-sm:order-last max-sm:col-span-2 max-sm:mx-auto max-sm:w-1/2">
            <Diamond
              src={raihan}
              alt="A worker with his travel papers at our Dhaka office"
              position="51% 40%"
              accents={1}
            />
          </li>
          <li>
            <Diamond
              src={twoCandidates}
              alt="A candidate in the company shirt"
              position="78% 40%"
              accents={2}
            />
          </li>
        </ul>
        <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-ink/12 pt-12 text-center lg:grid-cols-4">
          {stats.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse justify-end">
              <dt className="mt-2 text-muted-foreground">{tr(label)}</dt>
              <dd className="font-display text-6xl font-light leading-none text-primary sm:text-7xl">
                <CountUp value={value} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ global reach */

type Placement = "left" | "right" | "top" | "bottom";

/** Permanent map labels. Gulf and European states share a callout instead. */
const placements: Record<string, Placement> = {
  Indonesia: "bottom",
  Japan: "bottom",
  "South Korea": "top",
  Algeria: "bottom",
  Morocco: "left",
  Seychelles: "left",
  Mauritius: "bottom",
  Maldives: "left",
  Canada: "top",
  "United States": "right",
  Brazil: "bottom",
  Guyana: "top",
};

const placementClass: Record<Placement, string> = {
  right: "translate-x-3 -translate-y-1/2",
  left: "-translate-x-[calc(100%+0.75rem)] -translate-y-1/2",
  top: "-translate-x-1/2 -translate-y-[calc(100%+0.75rem)]",
  bottom: "-translate-x-1/2 translate-y-3",
};

type Posting = {
  /** Left out when the picture already says all there is: the country. */
  title?: string;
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

/** "all", or one of the company's headings such as "Middle East". */
type FilterId = string;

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
        strokeOpacity={highlighted || dimmed ? 0.8 : 0.45}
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
          {/* Fading the stroke itself, not the element, keeps 36 routes from
              each adding a see-through box that darkens the map.
              The halo follows the same curve as the core, without a point or flash. */}
          <use
            href={"#" + id}
            className="fiber-halo"
            strokeWidth="13"
            strokeOpacity=".08"
          />
          <use
            href={"#" + id}
            className="fiber-glow"
            strokeWidth="7"
            strokeOpacity=".16"
          />
          <use
            href={"#" + id}
            className="fiber-edge"
            strokeWidth="4"
            strokeOpacity=".26"
          />
          <use
            href={"#" + id}
            className="fiber-core"
            strokeWidth="2.25"
            strokeOpacity=".94"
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
  const { jobs } = usePageData<LoaderData>();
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
      id: "Middle East",
      regions: ["Middle East"],
      label: "Middle East",
      center: project([51.5, 25.8]),
      radius: 92 * scale,
      card: project([57, 13]),
      cardClass: "-translate-x-1/2",
      from: [0, 1],
    },
    {
      id: "Europe",
      regions: ["Schengen countries", "Non-Schengen European countries"],
      label: "Europe",
      center: project([11, 50]),
      radius: 215 * scale,
      card: project([-17.5, 66.5]),
      cardClass: "",
      from: [-0.71, -0.71],
    },
  ] as const;
  // Reserve the card footprint at the narrowest desktop breakpoint. A new
  // destination always takes priority over a regional label.
  const groups = callouts.flatMap((c) => {
    const places = plotted.filter((d) =>
      (c.regions as readonly string[]).includes(d.region),
    );
    if (!places.length) return [];
    const cardPositions: Point[] =
      c.id === "Europe"
        ? [c.card, [25, 15], [25, 560]]
        : [c.card, [770, 560], [1280, 560]];
    const cardHeight = places.length > 6 ? 245 : 210;
    const card = cardPositions.find(([left, top]) => {
      const x = c.id === "Middle East" ? left - 185 : left;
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
      c.id === "Europe" ? [card[0] + 175, card[1] + 80] : card;
    return [{ ...c, card, lineTo, places }];
  });
  const isOn = (name: string) =>
    active === name ||
    groups.some(
      (c) => c.id === active && c.places.some((d) => d.name === name),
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
      ...(d.trades[0] ? { title: d.trades[0] } : {}),
    };
  });
  if (!live.length) return null;
  const filters = [
    { id: "all", label: "All destinations", items: postings },
    ...byContinent(postings).map(({ name, countries }) => ({
      id: name,
      label: name,
      items: countries,
    })),
  ];
  // A dashboard edit may remove the last country in the selected region.
  const chosen = filters.find((f) => f.id === filter) ?? filters[0]!;
  // The company's own order, whether or not a country has a circular today.
  const visible = chosen.items;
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
      className="bg-deep relative isolate overflow-hidden py-20 text-ink-foreground sm:py-24 lg:py-32"
    >
      <Glow />
      <div id="countries" className="container-x" data-reveal-children>
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-balance text-[clamp(2.2rem,4.6vw,4rem)] leading-[1.07] !text-white">
            {live.length === 1 ? (
              tr("From Dhaka to one country.")
            ) : (locales as readonly string[]).includes(locale) ? (
              <>
                {tr("From Dhaka")}{" "}
                <span className="accent">
                  {tr("to {count} target countries.").replace(
                    "{count}",
                    number(live.length),
                  )}
                </span>
              </>
            ) : (
              <span className="accent">
                {tr("From Dhaka to {count} target countries.").replace(
                  "{count}",
                  number(live.length),
                )}
              </span>
            )}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-white/75 sm:text-xl">
            {tr(
              "Our Dhaka offices connect candidates in Bangladesh with overseas employers. Select a destination to see its recruitment details.",
            )}
          </p>
        </div>

        {/* Map */}
        <div className="mt-12">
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
                letterSpacing={locale === "en" ? 9 : 0}
                className="max-sm:hidden"
              >
                <text x={project([14, 8])[0]} y={project([14, 8])[1]}>
                  {tr("Africa").toLocaleUpperCase(locale)}
                </text>
                <text x={project([96, 52])[0]} y={project([96, 52])[1]}>
                  {tr("Asia").toLocaleUpperCase(locale)}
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
                    strokeDasharray={DOTS}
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
                  preferred ??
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
                        : "border-white/15 bg-panel/90 text-white"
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
                      ? "border-cyan bg-panel"
                      : "border-white/15 bg-panel/95"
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
            <h3 className="text-balance font-display text-[clamp(1.9rem,3.4vw,2.75rem)] !font-light leading-[1.08] !text-white">
              {tr(
                hasPostings
                  ? "Explore jobs by destination."
                  : "Target countries",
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
              className="h-12 w-full appearance-none truncate rounded-xl border border-white/30 bg-panel px-12 text-base font-semibold text-white"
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
                      ? "border-white bg-white text-deep"
                      : "border-white/15 text-white/75 hover:border-white/40 hover:text-white"
                  }`}
                >
                  {tr(f.label)}{" "}
                  <span className={selected ? "text-deep/70" : "text-white/70"}>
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
            "mt-6 grid gap-4 sm:mt-9 sm:grid-cols-2 lg:grid-cols-4" +
            (expanded ? "" : " compact-postings")
          }
        >
          {visible.map((posting) => (
            <PostingCard
              key={posting.slug}
              posting={posting}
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
                "inline-flex min-h-13 items-center gap-2 rounded-full border-[1.5px] border-white/60 px-7 font-semibold text-white hover:border-white hover:bg-white/10 " +
                (visible.length <= 4
                  ? "sm:hidden"
                  : visible.length <= 8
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
            className="group inline-flex min-h-13 items-center gap-2.5 rounded-full bg-pill px-7 font-semibold transition-[filter]"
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
  onActive,
}: {
  posting: Posting;
  onActive: (name: string | null) => void;
}) {
  const tr = useTranslate();
  const locale = useLocale();
  const number = useNumber();
  const handlers = {
    onMouseEnter: () => onActive(posting.country),
    onMouseLeave: () => onActive(null),
    onFocus: () => onActive(posting.country),
    onBlur: () => onActive(null),
  };
  const className =
    "group relative isolate flex h-full min-h-64 flex-col justify-end overflow-hidden rounded-[1.75rem] p-5 text-white";
  const content = (
    <>
      <img
        src={posting.img}
        alt=""
        loading="lazy"
        decoding="async"
        width={800}
        height={500}
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[50%_30%] transition-transform duration-[900ms] ease-out group-hover:scale-[1.06] group-focus-visible:scale-[1.06]"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-deep/95 via-deep/45 via-45% to-transparent" />
      {posting.status && (
        <span className="absolute start-4 top-4 rounded-full bg-card">
          <JobStatusBadge status={posting.status} />
        </span>
      )}
      <div className="flex items-center gap-3">
        <Flag country={posting.country} size={30} />
        <p className="font-display text-xl font-medium leading-tight">
          {tr(posting.country)}
        </p>
      </div>
      {posting.jobSlug && posting.title && (
        <h4 className="mt-3 text-lg font-semibold leading-snug text-white">
          {tr(posting.title)}
        </h4>
      )}
      {posting.positions !== undefined && (
        <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-white/80">
          <span className="inline-flex items-center gap-1.5">
            <Users className="size-4" />{" "}
            {posting.positions === 1
              ? tr("1 position")
              : tr("{count} positions").replace(
                  "{count}",
                  number(posting.positions),
                )}
          </span>
          {posting.contract && (
            <span className="inline-flex items-center gap-1.5">
              <CalendarClock className="size-4" /> {tr(posting.contract)}
            </span>
          )}
        </div>
      )}
      <span className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-white/85 group-hover:text-white">
        {tr(posting.jobSlug ? "View circular" : "Explore destination")}
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
      </span>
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

function VerifyFirst() {
  const number = useNumber();
  const tr = useTranslate();
  const locale = useLocale();
  const phone = officeDirectory(useSiteSettings()).phones[0];
  const checks = [
    {
      title: "Is the circular on this website?",
      body: "If a job offered in our name is not listed on our circulars page, we are not recruiting for it.",
      link: { label: "Open the circulars", href: "/jobs" },
    },
    {
      title: "Is it under RL No. 2205?",
      body: "Our recruitment licence is issued by the Government of Bangladesh. Ask to see it, and match the number.",
      link: { label: "See our licence", href: "/achievements" },
    },
    {
      title: "Did you receive a written receipt?",
      body: "Costs are stated in writing before you commit. Never pay anyone who will not give you a receipt.",
      link: { label: "Our ethical commitments", href: "/ethical-recruitment" },
    },
  ];

  return (
    <section className="wash py-20 sm:py-24 lg:py-32">
      <div className="container-x" data-reveal-children>
        <Head
          center
          title="Before you pay anyone,"
          accent="check three things."
          intro="Compare the offer with the published circular. If anything differs, call our office before paying."
        />
        <ol className="mt-16 grid gap-x-14 gap-y-12 md:grid-cols-3">
          {checks.map(({ title, body, link }, i) => (
            <li key={title}>
              <span
                aria-hidden
                className="accent !inline-block font-display text-8xl font-light leading-none"
              >
                {number(i + 1)}
              </span>
              <h3 className="mt-5 text-balance text-2xl leading-tight">
                {tr(title)}
              </h3>
              <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
                {tr(body)}
              </p>
              <a
                href={localePath(link.href, locale)}
                className="group mt-3 inline-flex min-h-11 items-center gap-2 font-semibold text-primary"
              >
                {tr(link.label)}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </a>
            </li>
          ))}
        </ol>
        {phone && (
          <p className="mt-16 text-center text-lg text-muted-foreground">
            {tr("Unsure about an offer? Call to verify")}
            <a
              href={`tel:${phone.number.replace(/[^\d+]/g, "")}`}
              className="mx-auto mt-2 block w-fit font-display text-4xl font-light text-ink hover:text-primary sm:text-5xl"
            >
              {phone.number}
            </a>
          </p>
        )}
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
    <section id="process" className="bg-background py-20 sm:py-24 lg:py-32">
      <div className="container-x grid items-start gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] lg:gap-x-16 xl:gap-x-24">
        <div className="journey-intro lg:sticky lg:top-28 lg:row-span-2">
          <div>
            <Head
              small
              title="Seven clear steps,"
              accent="from circular to departure."
              intro="You travel only once every document is in order. This is exactly what happens in between."
            />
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
                        {Array.from(
                          { length: phase.to - phase.from + 1 },
                          (_, i) => number(phase.from + 1 + i),
                        ).join(", ")}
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
                        <span className="mt-1 block font-display text-xl font-medium leading-snug text-ink sm:text-2xl">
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
            href={localePath("/process", locale)}
            className="inline-flex min-h-13 items-center gap-2 rounded-full border-[1.5px] border-ink px-7 font-semibold text-ink transition-colors hover:bg-ink hover:text-background"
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
  return (
    <section id="training" className="wash pt-20 sm:pt-24 lg:pt-32">
      <div className="container-x" data-reveal-children>
        <Head
          center
          eyebrow={centre.name}
          title="Skilled"
          accent="before they fly."
          intro="Practical trade and language training that prepares candidates for the standards employers expect on day one."
        />
        <ul className="mx-auto mt-9 flex max-w-3xl flex-wrap justify-center gap-2.5">
          {tradeAreas.slice(0, 8).map((area) => (
            <li
              key={area.name}
              className="rounded-full border border-ink/15 bg-card px-4 py-2 font-medium text-ink"
            >
              {tr(area.name)}
            </li>
          ))}
        </ul>
        <div className="mt-10 flex justify-center">
          <ActionLink
            action={{ label: "Explore training programmes", href: "/training" }}
            tone="pill"
          />
        </div>
      </div>
      <img
        src={laosDeparture}
        alt={tr("Five workers outside the airport before flying to Laos")}
        loading="lazy"
        decoding="async"
        width={1342}
        height={858}
        className="mt-10 h-[clamp(18rem,42vw,40rem)] w-full object-cover object-[50%_30%] [mask-image:linear-gradient(transparent,#000_34%)]"
      />
    </section>
  );
}

/* ----------------------------------------------------------------- closing */

function Closing() {
  const tr = useTranslate();
  const locale = useLocale();
  const { chat } = useOfficeActions();
  const more = [
    ["/services", "Recruitment services", "Eight services, one desk."],
    ["/related-businesses", "Related businesses", "One owner, four names."],
    [
      "/success-stories",
      "Success stories",
      "Real departures, with the date on every one.",
    ],
  ] as const;

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden bg-background pt-28 sm:pt-36 lg:pt-44"
    >
      <Glow />
      <div className="container-x" data-reveal-children>
        <Head
          center
          title="Your next chapter starts"
          accent="with a verified first step."
          intro="Speak with our Dhaka office. We reply to every genuine enquiry."
        />
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <ActionLink
            action={{ label: "Submit your CV", href: "/apply" }}
            tone="pill"
          />
          <ActionLink
            action={{ label: "Request manpower", href: "/request-manpower" }}
            tone="line"
          />
          {chat && <ActionLink action={chat} tone="line" />}
        </div>
        <ul className="mt-24 grid border-t border-ink/15 pb-12 sm:pb-16 md:grid-cols-3 md:gap-x-10">
          {more.map(([href, label, line]) => (
            <li key={href} className="border-b border-ink/15 md:border-0">
              <a
                href={localePath(href, locale)}
                className="group flex h-full items-center justify-between gap-4 py-7"
              >
                <span>
                  <span className="block font-display text-2xl text-ink">
                    {tr(label)}
                  </span>
                  <span className="mt-1 block text-ink/75">{tr(line)}</span>
                </span>
                <ArrowRight
                  aria-hidden
                  className="size-5 shrink-0 text-primary transition-transform duration-300 group-hover:translate-x-2 rtl:group-hover:-translate-x-2"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
