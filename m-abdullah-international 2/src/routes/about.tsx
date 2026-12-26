import { createFileRoute } from "@tanstack/react-router";
import {
  BriefcaseBusiness,
  Globe2,
  GraduationCap,
  Landmark,
  ShieldCheck,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

import laosDeparture from "@/assets/company/laos-departure.jpg";
import laosTeam from "@/assets/company/laos-team-october.jpg";
import office from "@/assets/company/office-welcome.jpg";
import saudi from "@/assets/company/saudi-departure.jpg";
import vietnam from "@/assets/company/vietnam-online-interview.jpg";
import qatar from "@/assets/country-qatar.jpg";
import consultation from "@/assets/recruitment-consultation.jpg";
import workshop from "@/assets/training-workshop.jpg";
import {
  Band,
  Head,
  IconBadge,
  PageClosing,
  Photo,
  TextLink,
} from "@/components/site/blocks";
import { Flag } from "@/components/site/flag";
import { PageShell } from "@/components/site/page-shell";
import {
  mission as rawMission,
  profile as rawProfile,
  strengths as rawStrengths,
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

/** Where the company's own posts show it working in the last quarter of 2026. */
const now = [
  {
    country: "Laos",
    line: "Nine workers since November",
    photo: laosDeparture,
  },
  { country: "Saudi Arabia", line: "Four more left in December", photo: saudi },
  {
    country: "Vietnam",
    line: "Ten cleared, more interviews soon",
    photo: vietnam,
  },
];

/** The strengths shown as small tiles. The other two have a photograph. */
const icons: Partial<Record<string, LucideIcon>> = {
  "Government approved": Landmark,
  "Industry expertise": BriefcaseBusiness,
  "Diverse workforce": UsersRound,
  "Quality assurance": ShieldCheck,
};

export function AboutPage() {
  const tr = useT();
  const locale = useLocale();
  const number = new Intl.NumberFormat(locale, { useGrouping: false });
  const { destinations, trades } = useSiteSettings();
  const profile = useLocalized(rawProfile);
  const mission = useLocalized(rawMission);
  const strengths = useLocalized(rawStrengths);
  const small = rawStrengths.flatMap((strength, i) => {
    const icon = icons[strength.title];
    return icon ? [{ ...strengths[i]!, icon }] : [];
  });
  const reach = strengths[2]!;
  const training = strengths[5]!;

  return (
    <PageShell
      eyebrow="About the company"
      title="A decade of licensed recruitment."
      intro="A government-approved agency in Dhaka, connecting Bangladeshi workers with employers abroad."
      image={office}
      imagePosition="50% 20%"
      facts={[
        { label: "Established", value: number.format(rawProfile.established) },
        { label: "Recruitment licence", value: rawProfile.licence },
        {
          label: "Destinations",
          value: number.format(destinations.filter(isPublicDestination).length),
        },
        { label: "Trade groups", value: number.format(trades.length) },
      ]}
    >
      <Band>
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
          <div>
            <Head eyebrow="Company overview" title="Who we are." />
            <p className="mt-5 max-w-lg text-xl leading-relaxed text-muted-foreground">
              {profile.intro}
            </p>
            <div className="mt-6">
              <TextLink label="See our services" href="/services" />
            </div>
          </div>
          <Photo
            src={laosTeam}
            alt="A team of workers with their bags in Laos"
            badge="Our workers in Laos, October 2026"
            badgeIcon={BriefcaseBusiness}
            className="aspect-[4/3] sm:aspect-[16/9]"
          />
        </div>
      </Band>

      <Band tone="sand">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Head
            eyebrow="November and December 2026"
            title="Where our people are going."
          />
          <TextLink label="See every departure" href="/success-stories" />
        </div>
        <ul className="mt-10 grid gap-4 sm:grid-cols-3">
          {now.map(({ country, line, photo }) => (
            <li
              key={country}
              className="relative isolate flex min-h-72 flex-col justify-end overflow-hidden rounded-[1.5rem] p-5 sm:min-h-96 sm:p-6"
            >
              <img
                src={photo}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-0 -z-20 h-full w-full object-cover"
              />
              <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/25 to-transparent" />
              <Flag country={country} size={36} />
              <h3 className="mt-3 text-2xl font-normal !text-white">
                {tr(country)}
              </h3>
              <p className="mt-1 text-white/80">{tr(line)}</p>
            </li>
          ))}
        </ul>
      </Band>

      <Band tone="ink">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
          <div>
            <p className="eyebrow text-cyan">{tr("Our vision")}</p>
            <blockquote className="mt-6 text-balance font-display text-[clamp(1.5rem,2.6vw,2.3rem)] font-normal leading-[1.28] text-white">
              {tr(rawVision)}
            </blockquote>
            <ul className="mt-8 flex flex-wrap gap-2.5">
              {rawValues.map((value) => (
                <li
                  key={value}
                  className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white/85"
                >
                  {tr(value)}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-cyan">{tr("Our mission")}</p>
            <ol className="mt-4 divide-y divide-white/15">
              {mission.map((item, i) => (
                <li key={item} className="flex items-baseline gap-5 py-4">
                  <span className="font-display text-2xl text-cyan">
                    {number.format(i + 1)}
                  </span>
                  <p className="text-lg leading-snug text-white">{item}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Band>

      <Band>
        <Head eyebrow="Why choose us" title="What sets us apart." />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <li className="relative isolate flex min-h-80 flex-col justify-end overflow-hidden rounded-[1.5rem] p-6 text-white sm:col-span-2 sm:p-8 lg:row-span-2">
            <img
              src={qatar}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 -z-20 h-full w-full object-cover"
            />
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/25 to-ink/5" />
            <IconBadge icon={Globe2} tone="ink" large />
            <h3 className="mt-5 text-3xl font-normal !text-white">
              {reach.title}
            </h3>
            <p className="mt-2 text-lg leading-relaxed text-white/80">
              {reach.body}
            </p>
          </li>
          {small.map(({ icon, title, body }) => (
            <li
              key={title}
              className="flex min-h-52 flex-col justify-between gap-8 rounded-[1.5rem] bg-secondary p-6"
            >
              <IconBadge icon={icon} />
              <div>
                <h3 className="text-xl font-normal leading-tight">{title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  {body}
                </p>
              </div>
            </li>
          ))}
          <li className="relative isolate flex min-h-64 flex-col justify-end overflow-hidden rounded-[1.5rem] p-6 text-white sm:col-span-2 sm:p-8 lg:col-span-4">
            <img
              src={workshop}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 -z-20 h-full w-full object-cover object-[50%_40%]"
            />
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/45 to-ink/5" />
            <IconBadge icon={GraduationCap} tone="ink" />
            <h3 className="mt-5 text-2xl font-normal !text-white">
              {training.title}
            </h3>
            <p className="mt-2 max-w-xl leading-relaxed text-white/80">
              {training.body}
            </p>
          </li>
        </ul>
      </Band>

      <PageClosing
        eyebrow="Take the first step"
        title="Looking for work abroad, or for workers?"
        image={consultation}
        actions={[
          { label: "Browse job circulars", href: "/jobs" },
          { label: "Request manpower", href: "/request-manpower" },
        ]}
      />
    </PageShell>
  );
}
