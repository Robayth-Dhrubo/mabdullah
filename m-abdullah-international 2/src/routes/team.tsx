import { createFileRoute } from "@tanstack/react-router";
import {
  FileCheck2,
  Handshake,
  type LucideIcon,
  ReceiptText,
  Wrench,
} from "lucide-react";
import type { ReactNode } from "react";

import interviews from "@/assets/company/office-interviews.jpg";
import laosSiteTeam from "@/assets/company/laos-site-team.jpg";
import officeWelcome from "@/assets/company/office-welcome.jpg";
import raihan from "@/assets/company/raihan-shihab.jpg";
import saudiDeparture from "@/assets/company/saudi-departure.jpg";
import tvChannelOne from "@/assets/company/tv-channel-one.jpg";
import vietnamInterview from "@/assets/company/vietnam-online-interview.jpg";
import saudi from "@/assets/country-saudi.jpg";
import consultation from "@/assets/recruitment-consultation.jpg";
import {
  ActionLink,
  Band,
  Head,
  tel,
  useOfficeActions,
} from "@/components/site/blocks";
import { Flag } from "@/components/site/flag";
import { Glow } from "@/components/site/glow";
import { Headline } from "@/components/site/headline";
import { PageShell } from "@/components/site/page-shell";
import { departments as rawDepartments } from "@/lib/company";
import { companyPhotos } from "@/lib/company-life";
import { TeamTree } from "@/components/site/team-tree";
import { teamLoader } from "@/lib/page-loaders";
import { usePageData } from "@/lib/page-data";
import { useSiteSettings } from "@/lib/use-settings";
import { officeDirectory } from "@/lib/contact";
import { useLocalized, useT } from "@/lib/i18n";

export const Route = createFileRoute("/team")({
  loader: teamLoader,
  head: () => ({
    meta: [
      { title: "Our Team | M Abdullah International" },
      {
        name: "description",
        content:
          "Management, recruitment, documentation and training staff, and our representatives in the destination countries.",
      },
    ],
  }),
  component: TeamPage,
});

/** The photographs on the wall, in the places styles.css gives them. */
const wall = [
  [officeWelcome, "50% 40%"],
  [vietnamInterview, "50% 60%"],
  [tvChannelOne, "17% 50%"],
  [raihan, "50% 0%"],
  [laosSiteTeam, "50% 50%"],
  [interviews, "70% 50%"],
  [saudiDeparture, "30% 0%"],
].map(([photo, position]) => ({
  ...companyPhotos.find((item) => item.photo === photo)!,
  position,
}));

/** The order a candidate meets each group in, and what it does for them. */
const stages: { department: number; line: string; icon: LucideIcon }[] = [
  { department: 0, line: "Matches you to a job", icon: Handshake },
  { department: 3, line: "Trains and tests your trade", icon: Wrench },
  { department: 1, line: "Prepares your papers and visa", icon: FileCheck2 },
  {
    department: 2,
    line: "Takes payment, gives the receipt",
    icon: ReceiptText,
  },
];

const representatives = ["Saudi Arabia", "United Arab Emirates", "Qatar"];

export function TeamPage() {
  const { phones } = officeDirectory(useSiteSettings());
  const tr = useT();
  const people = usePageData<Awaited<ReturnType<typeof teamLoader>>>();
  const departments = useLocalized(rawDepartments);
  const { call, chat } = useOfficeActions();
  return (
    <PageShell
      overlap
      eyebrow="Our team"
      title="Every step"
      accent="has a face."
      intro="These are the people who answer for it, by name."
    >
      <div className="container-x">
        <ul className="photo-wall" data-reveal="list">
          {wall.map(({ photo, caption, width, height, position }, i) => (
            <li key={photo}>
              <img
                src={photo}
                alt={tr(caption)}
                width={width}
                height={height}
                loading={i ? "lazy" : "eager"}
                decoding="async"
                style={{ objectPosition: position }}
              />
            </li>
          ))}
        </ul>
      </div>

      {people.length > 0 && (
        <Band>
          <Head center title="Meet the people" accent="behind your file." />
          <div className="mt-12 sm:mt-16">
            <TeamTree people={people} />
          </div>
        </Band>
      )}

      <Band tone="sand">
        <Head center title="Who helps you," accent="step by step." />
        <ul className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {stages.map(({ department, line, icon: Icon }) => (
            <li key={line}>
              <span className="grid size-20 place-items-center rounded-full bg-panel text-cyan">
                <Icon aria-hidden className="size-8" strokeWidth={1.4} />
              </span>
              <h3 className="mt-6 text-balance text-2xl leading-tight">
                {tr(line)}
              </h3>
              <p className="mt-3 font-semibold text-primary">
                {tr(departments[department]!.name)}
              </p>
              <p className="mt-1.5 leading-relaxed text-muted-foreground">
                {departments[department]!.roles.join(" · ")}
              </p>
            </li>
          ))}
        </ul>
      </Band>

      <section className="relative isolate overflow-hidden bg-background pb-28 pt-20 sm:pt-24 lg:pb-40">
        <Glow />
        <ul
          className="container-x grid gap-x-10 gap-y-20 md:grid-cols-2"
          data-reveal="list"
        >
          <Doorway photo={saudi} title="Someone near you" accent="in the Gulf.">
            {representatives.map((country) => (
              <div
                key={country}
                className="flex min-h-11 flex-wrap items-center justify-center gap-x-3 text-ink"
              >
                <Flag country={country} size={26} />
                <span className="text-lg">{tr(country)}</span>
                {phones
                  .filter((phone) => phone.place === country)
                  .map(({ number: line }) => (
                    <a
                      key={line}
                      href={tel(line)}
                      className="inline-flex min-h-11 items-center font-semibold text-primary underline-offset-4 hover:underline"
                    >
                      {line}
                    </a>
                  ))}
              </div>
            ))}
          </Doorway>
          <Doorway
            photo={consultation}
            title="Not sure who to ask?"
            accent="Start with the office."
          >
            <div className="flex flex-wrap justify-center gap-3">
              {call && <ActionLink action={call} tone="pill" />}
              {chat && <ActionLink action={chat} tone="line" />}
              <ActionLink
                action={{ label: "All contact details", href: "/contact" }}
                tone="line"
              />
            </div>
          </Doorway>
        </ul>
      </section>
    </PageShell>
  );
}

/** A photograph, a heading and the way on. */
function Doorway({
  photo,
  title,
  accent,
  children,
}: {
  photo: string;
  title: string;
  accent: string;
  children: ReactNode;
}) {
  return (
    <li className="text-center">
      <img
        src={photo}
        alt=""
        loading="lazy"
        decoding="async"
        width={1200}
        height={750}
        className="aspect-[16/10] w-full rounded-[1.75rem] object-cover"
      />
      <h2 className="mt-9 text-balance text-[clamp(2rem,3.2vw,3rem)] leading-[1.08]">
        <Headline title={title} accent={accent} />
      </h2>
      <div className="mt-7">{children}</div>
    </li>
  );
}
