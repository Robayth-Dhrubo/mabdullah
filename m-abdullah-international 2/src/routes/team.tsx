import { createFileRoute } from "@tanstack/react-router";
import {
  FileCheck2,
  Handshake,
  type LucideIcon,
  ReceiptText,
  Wrench,
} from "lucide-react";
import type { ReactNode } from "react";

import saudi from "@/assets/country-saudi.jpg";
import office from "@/assets/company/office-welcome.jpg";
import logo from "@/assets/mabdullah-logo.png";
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
import { TeamTree, Tree, TreeLevel } from "@/components/site/team-tree";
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
    <PageShell title="Meet the team">
      {people.length > 0 && (
        <section className="pb-14 pt-6 sm:pb-20 lg:pb-32 lg:pt-10">
          <div className="container-x">
            <TeamTree people={people} />
          </div>
        </section>
      )}

      <Band tone="sand">
        <Head center title="Who helps you," accent="step by step." />
        <div className="mt-12">
          <Tree wide={stages.length}>
            <p className="tree-root">
              <img src={logo} alt="" width={36} height={36} />
              <bdi translate="no">M Abdullah International</bdi>
            </p>
            <TreeLevel>
              {stages.map(({ department, line, icon: Icon }) => (
                <li key={line}>
                  <div className="tree-person">
                    <span className="portrait grid place-items-center bg-panel text-cyan">
                      <Icon
                        aria-hidden
                        className="size-[42%]"
                        strokeWidth={1.2}
                      />
                    </span>
                    <div className="min-w-0">
                      <h3 className="tree-name text-balance">{tr(line)}</h3>
                      <p className="mt-1 leading-snug text-primary">
                        {tr(departments[department]!.name)}
                      </p>
                      <ul className="mt-3 space-y-1 text-muted-foreground">
                        {departments[department]!.roles.map((role) => (
                          <li key={role}>{role}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              ))}
            </TreeLevel>
          </Tree>
        </div>
      </Band>

      <section className="relative isolate overflow-hidden bg-background pb-20 pt-14 sm:pb-28 sm:pt-20 lg:pb-40">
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
            photo={office}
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
