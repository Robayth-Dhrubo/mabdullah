import { createFileRoute } from "@tanstack/react-router";
import type { CSSProperties } from "react";

import laosArrival from "@/assets/company/laos-arrival.jpg";
import laosDeparture from "@/assets/company/laos-departure.jpg";
import laosOnTheRoad from "@/assets/company/laos-on-the-road.jpg";
import laosSiteTeam from "@/assets/company/laos-site-team.jpg";
import laosTeam from "@/assets/company/laos-team-october.jpg";
import interviews from "@/assets/company/office-interviews.jpg";
import office from "@/assets/company/office-welcome.jpg";
import saudi from "@/assets/company/saudi-departure.jpg";
import vietnam from "@/assets/company/vietnam-online-interview.jpg";
import { Band, Head, PageClosing, TextLink } from "@/components/site/blocks";
import { Flag } from "@/components/site/flag";
import { Glow } from "@/components/site/glow";
import { LogoParticles } from "@/components/site/logo-particles";
import { CountUp, PageTabs, PhotoRibbon } from "@/components/site/moving";
import { PageShell } from "@/components/site/page-shell";
import { Owner } from "@/components/site/team-tree";
import { relatedBusinesses } from "@/lib/businesses";
import {
  leadership,
  mission as rawMission,
  profile as rawProfile,
  story,
  values as rawValues,
  vision as rawVision,
} from "@/lib/company";
import { useLocale, useLocalized, useLocalPath, useT } from "@/lib/i18n";
import { isPublicDestination } from "@/lib/publication";
import { centre, tradeAreas } from "@/lib/training";
import { LicenceCard } from "@/components/site/licence-card";
import { training } from "@/lib/training-photos";
import { useSiteSettings } from "@/lib/use-settings";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | M Abdullah International" },
      {
        name: "description",
        content:
          "Established in 2016, a government-approved manpower recruiting agency in Bangladesh, licence RL No. 2205.",
      },
    ],
  }),
  component: AboutPage,
});

const wall = [
  { src: laosTeam, alt: "A team of workers with their bags in Laos" },
  training.blocks,
  { src: office, alt: "Visitors at the front desk of our office" },
  training.workshop,
  {
    src: laosSiteTeam,
    alt: "Workers in helmets and safety vests at a hydropower project in Laos",
  },
  {
    src: saudi,
    alt: "Four workers in yellow company shirts at the airport",
  },
  { src: laosOnTheRoad, alt: "Workers sharing a meal on the road in Laos" },
  { src: interviews, alt: "Candidates waiting for interviews at the office" },
  {
    src: laosDeparture,
    alt: "Five workers outside the airport before flying to Laos",
  },
];

/** The company's own values, each said the way it is lived in the office. */
const lived: Record<string, string> = {
  Quality: "Test first, then send.",
  "Global reach": "Go where the work is.",
  Innovation: "Find the simpler way.",
  Integrity: "Put it in writing.",
  Commitment: "Finish what we start.",
  "Customer focus": "Listen before we recruit.",
};

/** Small diamonds behind the values: place, size, colour and a head start. */
const confetti = [
  [7, 14, 2.4, "#42af4d", 0],
  [19, 62, 1.5, "#3fbfcc", -4],
  [12, 84, 2, "#8fdcc4", -9],
  [30, 8, 1.3, "#0b8f84", -2],
  [69, 10, 1.7, "#3fbfcc", -7],
  [86, 22, 2.6, "#8fdcc4", -3],
  [79, 58, 1.4, "#42af4d", -11],
  [92, 76, 2.1, "#3fbfcc", -6],
  [63, 90, 1.6, "#42af4d", -1],
  [38, 94, 1.2, "#8fdcc4", -12],
] as const;

/** Where the company's own posts show it working in the last quarter of 2026. */
const now = [
  {
    country: "Laos",
    line: "Nine workers since November",
    photo: laosArrival,
  },
  { country: "Saudi Arabia", line: "Four more left in December", photo: saudi },
  {
    country: "Vietnam",
    line: "Ten cleared, more interviews soon",
    photo: vietnam,
  },
];

const difference: {
  title: string;
  body: string;
  /** Without one the licence itself is shown. */
  photo?: string;
  alt?: string;
  link: { label: string; href: string };
}[] = [
  {
    title: "A licence of our own",
    body: "RL No. 2205, issued by the Government of Bangladesh. Every job, every contract and every worker goes through it, and we never lend it to anyone.",
    link: { label: "See our licence", href: "/achievements" },
  },
  {
    title: "A training centre of our own",
    body: "At Raabed Technical Training Center we teach and test the trades we recruit for, so nobody finds out on the first day abroad that the job is too hard.",
    photo: training.lesson.src,
    alt: training.lesson.alt,
    link: { label: "Explore training programmes", href: "/training" },
  },
  {
    title: "Promises you can hold us to",
    body: "Your passport stays yours. Your costs are in writing. The contract you sign is the contract you work under.",
    photo: interviews,
    alt: "Candidates waiting for interviews at the office",
    link: { label: "Our ethical commitments", href: "/ethical-recruitment" },
  },
];

/** The other companies of the same owner: company profile, pages 10 to 18. */
const companies = [
  ...relatedBusinesses.map(({ name, country, intro, services, img }) => ({
    name,
    country,
    intro,
    services,
    img,
    href: "/related-businesses",
  })),
  {
    name: centre.name,
    country: "Bangladesh",
    intro:
      "Our own training centre, where workers learn a trade and a language before they travel.",
    services: tradeAreas.map(({ name }) => name),
    img: training.steel.src,
    href: "/training",
  },
];

const stops = [
  { id: "story", label: "Our story" },
  { id: "values", label: "Our values" },
  { id: "vision", label: "Our vision" },
  { id: "companies", label: "Our companies" },
  { id: "today", label: "Where we are now" },
  { id: "difference", label: "What makes us different" },
];

export function AboutPage() {
  const tr = useT();
  const locale = useLocale();
  const localPath = useLocalPath();
  const number = new Intl.NumberFormat(locale, { useGrouping: false });
  const { destinations, trades } = useSiteSettings();
  const mission = useLocalized(rawMission);
  const head = leadership[0]!;
  const facts = [
    {
      value: new Date().getUTCFullYear() - rawProfile.established,
      label: "Years of licensed recruitment",
    },
    {
      value: destinations.filter(isPublicDestination).length,
      label: "Target countries",
    },
    { value: trades.length, label: "Trade groups" },
    {
      value: trades.reduce((sum, trade) => sum + trade.roles.length, 0),
      label: "Job roles recruited",
    },
  ];

  return (
    <PageShell
      eyebrow="Company profile"
      title="A company"
      accent="you can check."
      intro="One government licence. Two offices in Dhaka. A training centre of our own. And people who answer for every step."
      actions={[
        { label: "See how we help", href: "/services" },
        { label: "Meet the team", href: "/team" },
      ]}
      opening={<LogoParticles />}
    >
      <PageTabs stops={stops} />

      <div className="py-10 sm:py-14">
        <PhotoRibbon photos={wall} />
      </div>

      <section id="story" className="pb-14 pt-8 sm:pb-20 lg:pb-32 lg:pt-16">
        <div className="container-x" data-reveal-children>
          <Head center title="Our story" />
          <div className="mx-auto mt-8 max-w-3xl space-y-6 text-pretty text-center text-xl leading-relaxed text-foreground/85">
            {story.map((paragraph, i) => (
              <p
                key={paragraph}
                className={
                  i === story.length - 1 ? "font-semibold text-ink" : undefined
                }
              >
                {tr(paragraph)}
              </p>
            ))}
          </div>
          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-ink/12 pt-10 text-center sm:mt-16 sm:pt-12 md:grid-cols-4">
            {facts.map(({ value, label }) => (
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

      <section
        id="values"
        className="bg-deep relative isolate overflow-hidden py-16 text-center sm:py-24 lg:py-36"
      >
        <Glow />
        <div aria-hidden className="confetti">
          {confetti.map(([x, y, size, colour, start]) => (
            <i
              key={x}
              style={
                {
                  "--dx": x + "%",
                  "--dy": y + "%",
                  "--dw": size + "rem",
                  "--dc": colour,
                  "--dd": start + "s",
                } as CSSProperties
              }
            />
          ))}
        </div>
        <div className="container-x" data-reveal-children>
          <Head
            light
            center
            title="What we hold on to"
            intro="Six values. This is what each of them means on an ordinary day."
          />
          <ul className="mx-auto mt-16 grid max-w-4xl gap-y-11">
            {rawValues.map((value) => (
              <li key={value}>
                <p className="text-balance font-display text-3xl font-light leading-tight text-white sm:text-4xl">
                  {tr(lived[value]!)}
                </p>
                <p className="mt-2 text-cyan">{tr(value)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Band id="vision">
        <div className="grid items-center gap-x-10 gap-y-12 md:grid-cols-[0.8fr_1.2fr] lg:gap-x-16 lg:grid-cols-[1fr_1.15fr]">
          <Owner name={head.name} role={head.role} />
          <div>
            <Head title="Our vision" />
            <p className="mt-7 text-pretty font-display text-[clamp(1.35rem,2vw,1.75rem)] font-light leading-[1.45] text-ink">
              {tr(rawVision)}
            </p>
            <h3 className="mt-12 text-2xl">{tr("Our mission")}</h3>
            <ol className="mt-4">
              {mission.map((item, i) => (
                <li
                  key={item}
                  className="flex items-baseline gap-6 border-t border-ink/12 py-4"
                >
                  <span className="w-8 shrink-0 font-display text-4xl font-light text-primary">
                    {number.format(i + 1)}
                  </span>
                  <p className="text-lg leading-snug">{item}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Band>

      <Band tone="sand" id="companies">
        <Head
          center
          title="One owner,"
          accent="four companies."
          intro="M Abdullah International finds the job. Three sister companies teach the trade, book the flight and do building work in the UAE."
        />
        <ul className="mt-14 grid gap-5 lg:grid-cols-3">
          {companies.map(({ name, country, intro, services, img, href }) => (
            <li
              key={name}
              className="group relative flex flex-col overflow-hidden rounded-[2rem] bg-card md:flex-row lg:flex-col"
            >
              <span className="block shrink-0 overflow-hidden md:w-2/5 lg:w-auto">
                <img
                  src={img}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] md:aspect-auto md:h-full lg:aspect-[16/10] lg:h-auto"
                />
              </span>
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <p className="flex items-center gap-3 font-semibold text-primary">
                  <Flag country={country} size={26} className="!ring-border" />
                  {tr(country)}
                </p>
                <h3 className="mt-4 text-[1.75rem] leading-tight">
                  <a
                    href={localPath(href)}
                    translate="no"
                    className="after:absolute after:inset-0"
                  >
                    {name}
                  </a>
                </h3>
                <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
                  {tr(intro)}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {services.map((service, i) => (
                    <li
                      key={service}
                      className={`rounded-full border border-ink/15 px-3.5 py-1.5 text-[0.9375rem] text-ink ${i > 5 ? "max-lg:hidden" : ""}`}
                    >
                      {tr(service)}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </Band>

      <Band tone="ink" id="today">
        <Head
          center
          eyebrow="November and December 2026"
          title="Where our people"
          accent="are going."
        />
        <ul className="mt-14 grid gap-4 sm:grid-cols-3">
          {now.map(({ country, line, photo }) => (
            <li
              key={country}
              className="group relative isolate flex min-h-80 flex-col justify-end overflow-hidden rounded-[2rem] p-6 sm:min-h-[27rem] sm:p-7"
            >
              <img
                src={photo}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 -z-10 bg-linear-to-t from-deep via-deep/25 to-transparent" />
              <Flag country={country} size={36} />
              <h3 className="mt-3 text-3xl !text-white">{tr(country)}</h3>
              <p className="mt-1 text-lg text-white/85">{tr(line)}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex justify-center">
          <TextLink label="See every departure" href="/success-stories" />
        </div>
      </Band>

      <Band id="difference">
        <Head center title="What makes us" accent="different." />
        {difference.map(({ title, body, photo, alt = "", link }, i) => (
          <article
            key={title}
            className="mt-14 grid items-center gap-x-10 gap-y-7 md:grid-cols-2 lg:mt-24 lg:gap-x-16"
          >
            {photo ? (
              <img
                src={photo}
                alt={tr(alt)}
                loading="lazy"
                decoding="async"
                className={`aspect-[4/3] w-full rounded-[2rem] object-cover ${i % 2 ? "md:order-last" : ""}`}
              />
            ) : (
              <LicenceCard />
            )}
            <div className="max-w-xl">
              <h3 className="text-balance text-3xl !font-light leading-tight sm:text-4xl">
                {tr(title)}
              </h3>
              <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
                {tr(body)}
              </p>
              <div className="mt-5">
                <TextLink label={link.label} href={link.href} />
              </div>
            </div>
          </article>
        ))}
      </Band>

      <PageClosing
        title="Looking for work abroad,"
        accent="or for workers?"
        actions={[
          { label: "Browse job circulars", href: "/jobs" },
          { label: "Request manpower", href: "/request-manpower" },
        ]}
      />
    </PageShell>
  );
}
