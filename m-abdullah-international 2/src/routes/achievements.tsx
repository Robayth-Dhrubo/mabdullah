import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  BadgeCheck,
  GraduationCap,
  HardHat,
  Plane,
  Stamp,
  Tv,
  type LucideIcon,
} from "lucide-react";

import logo from "@/assets/mabdullah-logo.png";
import proprietor from "@/assets/company/mahbub-alam-desk.jpg";
import candidates from "@/assets/company/two-candidates.jpg";
import {
  Band,
  Head,
  IconBadge,
  PageClosing,
  Photo,
  TextLink,
} from "@/components/site/blocks";
import { LocalDate } from "@/components/site/local-date";
import { PageShell } from "@/components/site/page-shell";
import {
  credentials as rawCredentials,
  leadership,
  profile as rawProfile,
} from "@/lib/company";
import {
  baira,
  broadcasts,
  companyPhotos,
  facebookFollowers,
  siteTeam,
} from "@/lib/company-life";
import { useLocale, useLocalized, useT } from "@/lib/i18n";

export const Route = createFileRoute("/achievements")({
  head: () => ({
    meta: [
      { title: "Achievements | M Abdullah International" },
      {
        name: "description",
        content:
          "Government licence RL No. 2205, BAIRA membership, live television discussions and workers on major projects abroad.",
      },
    ],
  }),
  component: AchievementsPage,
});

const icons: LucideIcon[] = [BadgeCheck, Plane, Stamp];
const studio = companyPhotos.find((item) => item.group === "On television")!;

export function AchievementsPage() {
  const tr = useT();
  const locale = useLocale();
  const number = new Intl.NumberFormat(locale, { useGrouping: false });
  const year = number.format(rawProfile.established);
  const [licence, ...memberships] = useLocalized(rawCredentials);
  return (
    <PageShell
      eyebrow="Achievements"
      title="Work you can see,"
      accent="a licence you can check."
      intro="Ten years of recruitment, on the record and on television."
      image={studio.photo}
      imageAlt={studio.caption}
      imagePosition="58% 50%"
      whole="aspect-[2/1]"
      facts={[
        { label: "Established", value: year },
        { label: "Recruitment licence", value: rawProfile.licence },
        {
          label: "Live TV discussions in 2026",
          value: number.format(broadcasts.length),
        },
        { label: "Followers on Facebook", value: facebookFollowers },
      ]}
    >
      <Band>
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div className="rounded-[2rem] bg-panel p-3 text-white shadow-lift sm:p-4">
            <div className="relative overflow-hidden rounded-[1.4rem] border border-white/25 px-6 py-10 text-center sm:px-10 sm:py-14">
              <img
                src={logo}
                alt=""
                width={72}
                height={72}
                className="mx-auto size-16"
              />
              <p className="eyebrow mt-6 text-cyan">
                {licence && tr(licence.name)}
              </p>
              <p
                translate="no"
                className="mt-4 font-display text-[clamp(2.6rem,6vw,4.5rem)] leading-none"
              >
                RL No. 2205
              </p>
              <p className="mt-5 text-lg text-white/75">{licence?.issuer}</p>
              <a
                href={baira.record}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-8 inline-flex min-h-12 items-center gap-2.5 rounded-full bg-white px-6 py-2.5 font-semibold text-deep transition-colors hover:bg-white/90"
              >
                <BadgeCheck className="size-4 text-primary" />
                {tr("Check it on the BAIRA website")}
                <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>
          <div>
            <Head
              eyebrow="Credentials"
              small
              title="Official licences"
              accent="and memberships."
            />
            <ul className="mt-8 divide-y border-y">
              {memberships.map((item, i) => (
                <li key={item.name} className="flex items-center gap-4 py-5">
                  <IconBadge icon={icons[i] ?? Stamp} />
                  <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-4 gap-y-2.5">
                    <div className="min-w-0 basis-44 grow">
                      <h3 className="text-xl font-normal">{tr(item.name)}</h3>
                      <p className="text-sm text-muted-foreground">
                        {item.issuer}
                      </p>
                    </div>
                    {item.heldBy && (
                      <span className="shrink-0 rounded-full bg-gold/25 px-3 py-1.5 text-xs font-semibold text-ink">
                        {tr("Held by")} {item.heldBy}
                      </span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Band>

      <Band tone="ink">
        <div className="grid gap-10 lg:grid-cols-[18rem_1fr] lg:gap-16">
          <figure className="flex items-center gap-5 lg:block">
            <img
              src={proprietor}
              alt=""
              width={640}
              height={800}
              loading="lazy"
              decoding="async"
              className="aspect-[4/5] w-32 shrink-0 rounded-[1.5rem] object-cover sm:w-44 lg:w-full"
            />
            <figcaption className="lg:mt-5">
              <span
                translate="no"
                className="block font-display text-2xl leading-tight text-white"
              >
                {leadership[0]!.name}
              </span>
              <span className="mt-1 block font-semibold text-cyan">
                {tr(leadership[0]!.role)}
              </span>
            </figcaption>
          </figure>
          <div>
            <Head
              light
              eyebrow="On television"
              small
              title="Asked to speak"
              accent="on jobs abroad."
              intro="Bangladeshi news channels invite our proprietor to discuss manpower export, live."
            />
            <ol className="mt-8 divide-y divide-white/15 border-y border-white/15">
              {broadcasts.map(({ date, channel, topic }) => (
                <li
                  key={date}
                  className="grid gap-x-8 gap-y-2 py-6 sm:grid-cols-[11rem_1fr]"
                >
                  <div>
                    <p
                      translate="no"
                      className="flex items-center gap-2.5 font-display text-xl text-white"
                    >
                      <Tv aria-hidden className="size-5 text-cyan" />
                      {channel}
                    </p>
                    <p className="mt-1 text-sm text-white/60">
                      <LocalDate value={date} />
                    </p>
                  </div>
                  <p className="text-lg leading-snug text-white/85">
                    {tr(topic)}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Band>

      <Band tone="sand">
        <article className="relative isolate overflow-hidden rounded-[2rem] bg-panel">
          <div className="relative">
            <img
              src={siteTeam.photo}
              alt={tr(siteTeam.alt)}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover object-[45%_50%] sm:aspect-[5/2]"
            />
            <div className="absolute inset-0 bg-linear-to-t from-deep via-deep/35 via-45% to-transparent max-sm:via-transparent max-sm:via-30%" />
          </div>
          <div className="p-6 sm:absolute sm:inset-x-0 sm:bottom-0 sm:p-10">
            <p className="flex items-center gap-2.5 font-semibold text-cyan">
              <HardHat aria-hidden className="size-5" />
              {tr("Work abroad")}
            </p>
            <h2 className="mt-3 text-[clamp(1.75rem,3.4vw,2.9rem)] font-normal leading-[1.1] !text-white">
              {tr(siteTeam.title)}
            </h2>
            <p className="mt-2 text-lg text-white/80">{tr(siteTeam.body)}</p>
          </div>
        </article>

        <div className="mt-14 grid items-center gap-10 sm:mt-20 lg:grid-cols-2 lg:gap-16">
          <Photo
            src={candidates}
            alt="Two candidates in the company shirt"
            badge="Trade-tested before selection"
            badgeIcon={GraduationCap}
          />
          <div>
            <Head
              eyebrow="Own technical training centre"
              small
              title="Raabed Technical Training Center"
              intro="We teach and test the trades we recruit for."
            />
            <div className="mt-6">
              <TextLink label="Explore training programmes" href="/training" />
            </div>
          </div>
        </div>
      </Band>

      <PageClosing
        title="Ask to see our licence,"
        accent="and match the number."
        actions={[
          { label: "Visit our offices", href: "/contact" },
          { label: "Our ethical commitments", href: "/ethical-recruitment" },
        ]}
      />
    </PageShell>
  );
}
