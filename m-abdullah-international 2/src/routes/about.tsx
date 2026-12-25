import { createFileRoute } from "@tanstack/react-router";
import {
  BadgeCheck,
  BriefcaseBusiness,
  Globe2,
  GraduationCap,
  Landmark,
  Plane,
  ShieldCheck,
  Stamp,
  UsersRound,
} from "lucide-react";

import qatar from "@/assets/country-qatar.jpg";
import workforce from "@/assets/hero-workforce-v2.jpg";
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
import { LeaderCard } from "@/components/site/leader-card";
import { PageShell } from "@/components/site/page-shell";
import {
  credentials as rawCredentials,
  leadership as rawLeadership,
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

const strengthIcons = [
  Landmark,
  BriefcaseBusiness,
  Globe2,
  UsersRound,
  ShieldCheck,
  GraduationCap,
];
const credentialIcons = [Landmark, BadgeCheck, Plane, Stamp];

export function AboutPage() {
  const tr = useT();
  const locale = useLocale();
  const number = new Intl.NumberFormat(locale, { useGrouping: false });
  const { destinations, trades } = useSiteSettings();
  const profile = useLocalized(rawProfile);
  const mission = useLocalized(rawMission);
  const strengths = useLocalized(rawStrengths);
  const leadership = useLocalized(rawLeadership);
  const credentials = useLocalized(rawCredentials);
  // The two widest tiles carry a photograph, the other four an icon.
  const photos: Record<number, string> = { 2: qatar, 5: workshop };
  const order = [0, 2, 4, 5, 1, 3];

  return (
    <PageShell
      eyebrow="About the company"
      title="A decade of licensed recruitment."
      intro="A government-approved agency in Dhaka, connecting Bangladeshi workers with employers abroad."
      image={consultation}
      imagePosition="50% 30%"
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
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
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
            src={workforce}
            alt="Workers on a construction site"
            badge="BAIRA member"
            badgeIcon={BadgeCheck}
            className="aspect-[16/11]"
          />
        </div>
      </Band>

      <Band tone="ink">
        <p className="eyebrow text-cyan">{tr("Our vision")}</p>
        <blockquote className="mt-6 max-w-5xl text-balance font-display text-[clamp(1.6rem,3.1vw,2.7rem)] font-normal leading-[1.25] text-white">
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
        <p className="eyebrow mt-14 text-cyan">{tr("Our mission")}</p>
        <ol className="mt-6 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {mission.map((item, i) => (
            <li key={item} className="border-t border-white/20 pt-5">
              <span className="font-display text-3xl text-cyan">
                {number.format(i + 1)}
              </span>
              <p className="mt-3 text-lg leading-snug text-white">{item}</p>
            </li>
          ))}
        </ol>
      </Band>

      <Band tone="sand">
        <Head eyebrow="Why choose us" title="What sets us apart." />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {order.map((index) => {
            const item = strengths[index]!;
            const photo = photos[index];
            return (
              <li
                key={item.title}
                className={`relative isolate flex min-h-60 flex-col justify-between gap-10 overflow-hidden rounded-[1.5rem] p-6 ${
                  photo
                    ? "bg-ink text-white sm:col-span-2"
                    : index === 0
                      ? "bg-primary text-white"
                      : "bg-white"
                }`}
              >
                {photo && (
                  <>
                    <img
                      src={photo}
                      alt=""
                      loading="lazy"
                      className="absolute inset-0 -z-20 h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/45 to-ink/5" />
                  </>
                )}
                <IconBadge
                  icon={strengthIcons[index]!}
                  tone={photo ? "ink" : index === 0 ? "light" : "soft"}
                />
                <div>
                  <h3
                    className={`text-2xl font-normal leading-tight ${photo || index === 0 ? "!text-white" : ""}`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-2 leading-relaxed ${photo || index === 0 ? "text-white/80" : "text-muted-foreground"}`}
                  >
                    {item.body}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </Band>

      <Band>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Head eyebrow="Management" title="The people responsible." />
          <TextLink label="Meet the whole team" href="/team" />
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          {leadership.map((person, i) => (
            <LeaderCard key={person.name} person={person} accent={i === 0} />
          ))}
        </div>

        <ul className="mt-16 grid gap-px overflow-hidden rounded-[1.5rem] border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {credentials.map((item, i) => (
            <li key={item.name} className="flex flex-col gap-5 bg-white p-6">
              <IconBadge icon={credentialIcons[i] ?? Stamp} />
              <div>
                <h3 className="text-lg font-normal">{tr(item.name)}</h3>
                <p className="mt-1 font-semibold text-primary">{item.detail}</p>
                {item.heldBy && (
                  <p className="mt-1 text-sm text-muted-foreground">
                    {tr("Held by")} {item.heldBy}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-muted-foreground">
          {tr("Fast Fly is our travel sister company, with its own licences.")}
        </p>
      </Band>

      <PageClosing
        eyebrow="Take the first step"
        title="Looking for work abroad, or for workers?"
        actions={[
          { label: "Browse job circulars", href: "/jobs" },
          { label: "Request manpower", href: "/request-manpower" },
        ]}
      />
    </PageShell>
  );
}
