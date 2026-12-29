import { createFileRoute } from "@tanstack/react-router";
import {
  Archive,
  BadgeCheck,
  BicepsFlexed,
  Globe2,
  GraduationCap,
  Handshake,
  Landmark,
  MapPinned,
  Route as RouteIcon,
  ShieldCheck,
  TrendingUp,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

import siteTeam from "@/assets/company/laos-site-team.jpg";
import proprietor from "@/assets/company/mahbub-alam-desk.jpg";
import {
  Band,
  Feature,
  Head,
  PageClosing,
  Photo,
  Timeline,
} from "@/components/site/blocks";
import { Flag } from "@/components/site/flag";
import { PageTabs } from "@/components/site/moving";
import { PageShell } from "@/components/site/page-shell";
import { TradeIcon } from "@/components/site/trade-icon";
import { profile } from "@/lib/company";
import {
  demandSteps,
  qualities as rawQualities,
  reasons as rawReasons,
} from "@/lib/employers";
import { useLocale, useLocalized, useLocalPath, useT } from "@/lib/i18n";
import { isPublicDestination } from "@/lib/publication";
import { useSiteSettings } from "@/lib/use-settings";

export const Route = createFileRoute("/for-employers")({
  head: () => ({
    meta: [
      { title: "For Employers | M Abdullah International" },
      {
        name: "description",
        content:
          "Hiring skilled, semi-skilled and general workers from Bangladesh: a licensed agency with its own training centre and a representative in the Gulf.",
      },
    ],
  }),
  component: EmployersPage,
});

const icons: LucideIcon[] = [
  Landmark,
  GraduationCap,
  UsersRound,
  RouteIcon,
  MapPinned,
  Archive,
];

const qualityIcons: LucideIcon[] = [
  BicepsFlexed,
  ShieldCheck,
  TrendingUp,
  Handshake,
  Globe2,
];

export function EmployersPage() {
  const tr = useT();
  const localPath = useLocalPath();
  const locale = useLocale();
  const number = new Intl.NumberFormat(locale, { useGrouping: false });
  const { destinations, trades } = useSiteSettings();
  const countries = destinations.filter(isPublicDestination);
  const reasons = useLocalized(rawReasons);
  const qualities = useLocalized(rawQualities);
  const steps = useLocalized(demandSteps);

  return (
    <PageShell
      eyebrow="For employers"
      title="Workers who can do the job"
      accent="on day one."
      intro="Recruited in Bangladesh under our own licence, and trade-tested at our own centre."
      image={siteTeam}
      imagePosition="62% 50%"
      actions={[
        { label: "Request manpower", href: "/request-manpower" },
        { label: "Contact us", href: "/contact" },
      ]}
      facts={[
        { label: "Established", value: number.format(profile.established) },
        { label: "Recruitment licence", value: profile.licence },
        { label: "Target countries", value: number.format(countries.length) },
        { label: "Trade groups", value: number.format(trades.length) },
      ]}
    >
      <PageTabs
        stops={[
          { id: "why", label: "Why work with us" },
          { id: "workers", label: "Why workers from Bangladesh" },
          { id: "trades", label: "Who you can hire" },
          { id: "steps", label: "How it works" },
        ]}
      />

      <Band id="why">
        <div className="grid items-center gap-10 md:grid-cols-[0.8fr_1.2fr] lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <Photo
            src={proprietor}
            alt="Proprietor"
            badge="Proprietor"
            badgeIcon={BadgeCheck}
            className="aspect-square object-top sm:aspect-[4/3] lg:aspect-[4/5]"
          />
          <div>
            <Head
              small
              eyebrow="Why us"
              title="Work directly"
              accent="with the licence holder."
            />
            <div className="mt-9 grid gap-x-8 gap-y-8 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
              {reasons.map((reason, i) => (
                <Feature
                  key={reason.title}
                  icon={icons[i]!}
                  title={reason.title}
                  body={reason.body}
                />
              ))}
            </div>
          </div>
        </div>
      </Band>

      <Band tone="sand" id="workers">
        <Head
          center
          title="Why employers choose"
          accent="Bangladeshi workers."
        />
        <ul className="mx-auto mt-14 flex max-w-6xl flex-wrap justify-center gap-x-10 gap-y-12 text-center">
          {qualities.map(({ title, body }, i) => {
            const Icon = qualityIcons[i]!;
            return (
              <li key={title} className="w-full max-w-xs">
                <span className="mx-auto grid size-20 place-items-center rounded-full bg-panel text-cyan">
                  <Icon aria-hidden className="size-8" strokeWidth={1.4} />
                </span>
                <h3 className="mt-5 text-2xl leading-tight">{title}</h3>
                <p className="mt-2 text-lg leading-relaxed text-muted-foreground">
                  {body}
                </p>
              </li>
            );
          })}
        </ul>
      </Band>

      <Band tone="ink" id="trades">
        <Head
          light
          center
          eyebrow="Worker categories"
          title="Who you"
          accent="can hire."
        />
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {trades.map((trade) => (
            <li
              key={trade.slug}
              className="flex min-h-40 flex-col justify-between gap-6 rounded-[1.25rem] border border-white/15 p-4 sm:p-5 lg:p-4 xl:p-5"
            >
              <TradeIcon slug={trade.slug} />
              <p className="font-display text-base leading-tight text-white sm:text-lg lg:text-base xl:text-lg">
                {tr(trade.name)}
              </p>
            </li>
          ))}
        </ul>
        <p className="eyebrow mt-14 text-center text-cyan">
          {tr("Target countries")}
        </p>
        <ul className="mt-6 flex flex-wrap justify-center gap-2.5">
          {countries.map((country) => (
            <li key={country.slug}>
              <a
                href={localPath(
                  "/countries/" + encodeURIComponent(country.slug),
                )}
                className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-white/20 px-4 font-semibold text-white hover:border-cyan"
              >
                <Flag country={country.name} size={20} />
                {tr(country.name)}
              </a>
            </li>
          ))}
        </ul>
      </Band>

      <Band tone="sand" id="steps">
        <Head
          center
          eyebrow="How it works"
          title="From your request"
          accent="to their arrival."
        />
        <Timeline steps={steps} />
      </Band>

      <PageClosing
        title="Send us the trades,"
        accent="the headcount and the date."
        body="You get a realistic answer, even when it is no."
        actions={[
          { label: "Request manpower", href: "/request-manpower" },
          { label: "Our ethical commitments", href: "/ethical-recruitment" },
        ]}
      />
    </PageShell>
  );
}
