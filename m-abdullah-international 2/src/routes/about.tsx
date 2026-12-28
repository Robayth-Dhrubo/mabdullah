import { createFileRoute } from "@tanstack/react-router";
import type { CSSProperties } from "react";

import laosArrival from "@/assets/company/laos-arrival.jpg";
import laosDeparture from "@/assets/company/laos-departure.jpg";
import laosOnTheRoad from "@/assets/company/laos-on-the-road.jpg";
import laosSiteTeam from "@/assets/company/laos-site-team.jpg";
import laosTeam from "@/assets/company/laos-team-october.jpg";
import proprietor from "@/assets/company/mahbub-alam-portrait.jpg";
import interviews from "@/assets/company/office-interviews.jpg";
import office from "@/assets/company/office-welcome.jpg";
import saudi from "@/assets/company/saudi-departure.jpg";
import vietnam from "@/assets/company/vietnam-online-interview.jpg";
import workshop from "@/assets/training-workshop.jpg";
import { Band, Head, PageClosing, TextLink } from "@/components/site/blocks";
import { Flag } from "@/components/site/flag";
import { Glow } from "@/components/site/glow";
import { Lattice } from "@/components/site/lattice";
import { LogoParticles } from "@/components/site/logo-particles";
import { CountUp, PageTabs, PhotoRibbon } from "@/components/site/moving";
import { PageShell } from "@/components/site/page-shell";
import type { Arrangement } from "@/lib/lattice";
import {
  leadership,
  mission as rawMission,
  profile as rawProfile,
  story,
  values as rawValues,
  vision as rawVision,
} from "@/lib/company";
import { useLocale, useLocalized, useT } from "@/lib/i18n";
import { isPublicDestination } from "@/lib/publication";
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
  { src: office, alt: "Visitors at the front desk of our office" },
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
  photo: string;
  alt: string;
  position?: string;
  arrangement: Arrangement;
  link: { label: string; href: string };
}[] = [
  {
    title: "A licence of our own",
    body: "RL No. 2205, issued by the Government of Bangladesh. Every job, every contract and every worker goes through it, and we never lend it to anyone.",
    photo: office,
    alt: "Visitors at the front desk of our office",
    arrangement: "group",
    link: { label: "See our licence", href: "/achievements" },
  },
  {
    title: "A training centre of our own",
    body: "At Raabed Technical Training Center we teach and test the trades we recruit for, so nobody finds out on the first day abroad that the job is too hard.",
    photo: workshop,
    alt: "Trainees learning welding and electrical work at Raabed Technical Training Center",
    position: "22% 60%",
    arrangement: "mirrored",
    link: { label: "Explore training programmes", href: "/training" },
  },
  {
    title: "Promises you can hold us to",
    body: "Your passport stays yours. Your costs are in writing. The contract you sign is the contract you work under.",
    photo: laosDeparture,
    alt: "Five workers outside the airport before flying to Laos",
    position: "50% 30%",
    arrangement: "group",
    link: { label: "Our ethical commitments", href: "/ethical-recruitment" },
  },
];

const stops = [
  { id: "story", label: "Our story" },
  { id: "values", label: "Our values" },
  { id: "vision", label: "Our vision" },
  { id: "today", label: "Where we are now" },
  { id: "difference", label: "What makes us different" },
];

export function AboutPage() {
  const tr = useT();
  const locale = useLocale();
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

      <section id="story" className="pb-20 pt-10 sm:pb-24 lg:pb-32 lg:pt-16">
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
          <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-ink/12 pt-12 text-center lg:grid-cols-4">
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
        className="bg-deep relative isolate overflow-hidden py-24 text-center sm:py-28 lg:py-36"
      >
        <Glow dark />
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
        <div className="grid items-center gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.15fr]">
          <figure>
            <Lattice
              pictures={[
                {
                  src: proprietor,
                  alt: "Proprietor",
                  position: "47% 30%",
                  arrangement: "portrait",
                },
              ]}
              className="mx-auto max-w-[36rem]"
            />
            <figcaption className="mt-5 text-center">
              <bdi
                translate="no"
                className="block font-display text-xl font-medium text-ink"
              >
                {head.name}
              </bdi>
              <span className="text-muted-foreground">{tr(head.role)}</span>
            </figcaption>
          </figure>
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

      <Band tone="sand" id="today">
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
        {difference.map(
          ({ title, body, photo, alt, position, arrangement, link }, i) => (
            <article
              key={title}
              className="mt-16 grid items-center gap-x-16 gap-y-8 lg:mt-24 lg:grid-cols-2"
            >
              <Lattice
                pictures={[
                  {
                    src: photo,
                    alt,
                    arrangement,
                    ...(position ? { position } : {}),
                  },
                ]}
                className={`mx-auto w-full max-w-[34rem] ${i % 2 ? "lg:order-last" : ""}`}
              />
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
          ),
        )}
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
