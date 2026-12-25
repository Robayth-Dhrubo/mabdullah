import { createFileRoute } from "@tanstack/react-router";
import {
  Archive,
  GraduationCap,
  Landmark,
  MapPinned,
  Route as RouteIcon,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

import workforce from "@/assets/hero-workforce-v2.jpg";
import workshop from "@/assets/training-workshop.jpg";
import uae from "@/assets/country-uae.jpg";
import {
  ActionLink,
  Band,
  Feature,
  Head,
  PageClosing,
  Photo,
} from "@/components/site/blocks";
import { Flag } from "@/components/site/flag";
import { PageShell } from "@/components/site/page-shell";
import { TradeIcon } from "@/components/site/trade-icon";
import { profile } from "@/lib/company";
import { demandSteps, reasons as rawReasons } from "@/lib/employers";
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

export function EmployersPage() {
  const tr = useT();
  const localPath = useLocalPath();
  const locale = useLocale();
  const number = new Intl.NumberFormat(locale, { useGrouping: false });
  const { destinations, trades } = useSiteSettings();
  const countries = destinations.filter(isPublicDestination);
  const reasons = useLocalized(rawReasons);
  const steps = useLocalized(demandSteps);

  return (
    <PageShell
      eyebrow="For employers"
      title="Workers who can do the job on day one."
      intro="Recruited in Bangladesh under our own licence, and trade-tested at our own centre."
      image={workforce}
      imagePosition="30% 30%"
      actions={[
        { label: "Request manpower", href: "/request-manpower" },
        { label: "Contact us", href: "/contact" },
      ]}
      facts={[
        { label: "Established", value: number.format(profile.established) },
        { label: "Recruitment licence", value: profile.licence },
        { label: "Destinations", value: number.format(countries.length) },
        { label: "Trade groups", value: number.format(trades.length) },
      ]}
    >
      <Band>
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <Photo
            src={workshop}
            alt="Trainees at the technical training centre"
            badge="Trade-tested before selection"
            badgeIcon={GraduationCap}
            className="aspect-[4/3] lg:aspect-[4/5]"
          />
          <div>
            <Head
              eyebrow="Why us"
              title="Work directly with the licence holder."
            />
            <div className="mt-9 grid gap-x-8 gap-y-8 sm:grid-cols-2">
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

      <Band tone="ink">
        <Head light eyebrow="Worker categories" title="Who you can hire." />
        <ul className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-6">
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
        <p className="eyebrow mt-14 text-cyan">{tr("Where we place")}</p>
        <ul className="mt-6 flex flex-wrap gap-2.5">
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

      <Band tone="sand">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <Head
            eyebrow="How it works"
            title="From your request to their arrival."
          />
          <ActionLink
            action={{ label: "Start a request", href: "/request-manpower" }}
            tone="primary"
          />
        </div>
        <ol className="mt-10 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="border-t-2 border-primary/30 pt-5">
              <span className="font-display text-3xl text-primary">
                {number.format(i + 1)}
              </span>
              <h3 className="mt-2 text-xl font-normal leading-snug">
                {step.title}
              </h3>
              <p className="mt-1.5 leading-relaxed text-muted-foreground">
                {step.body}
              </p>
            </li>
          ))}
        </ol>
      </Band>

      <PageClosing
        eyebrow="Tell us what you need"
        title="Send the trades, the headcount and the date."
        body="You get a realistic answer, even when it is no."
        image={uae}
        actions={[
          { label: "Request manpower", href: "/request-manpower" },
          { label: "Our ethical commitments", href: "/ethical-recruitment" },
        ]}
      />
    </PageShell>
  );
}
