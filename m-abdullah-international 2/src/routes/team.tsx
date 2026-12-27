import { createFileRoute } from "@tanstack/react-router";
import {
  Calculator,
  FileCheck2,
  GraduationCap,
  Phone,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

import qatar from "@/assets/country-qatar.jpg";
import saudi from "@/assets/country-saudi.jpg";
import uae from "@/assets/country-uae.jpg";
import office from "@/assets/company/office-interviews.jpg";
import {
  Band,
  Head,
  IconBadge,
  PageClosing,
  tel,
  useOfficeActions,
} from "@/components/site/blocks";
import { Flag } from "@/components/site/flag";
import { PageShell } from "@/components/site/page-shell";
import { departments as rawDepartments } from "@/lib/company";
import { TeamTree } from "@/components/site/team-tree";
import { teamLoader } from "@/lib/page-loaders";
import { usePageData } from "@/lib/page-data";
import { useSiteSettings } from "@/lib/use-settings";
import { officeDirectory } from "@/lib/contact";
import { useLocale, useLocalized, useT } from "@/lib/i18n";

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
const stages: { department: number; icon: LucideIcon; line: string }[] = [
  { department: 0, icon: UsersRound, line: "Matches you to a job" },
  { department: 3, icon: GraduationCap, line: "Trains and tests your trade" },
  { department: 1, icon: FileCheck2, line: "Prepares your papers and visa" },
  { department: 2, icon: Calculator, line: "Takes payment, gives the receipt" },
];

const representatives = [
  { country: "Saudi Arabia", img: saudi },
  { country: "United Arab Emirates", img: uae },
  { country: "Qatar", img: qatar },
];

export function TeamPage() {
  const { phones } = officeDirectory(useSiteSettings());
  const tr = useT();
  const number = new Intl.NumberFormat(useLocale());
  const people = usePageData<Awaited<ReturnType<typeof teamLoader>>>();
  const departments = useLocalized(rawDepartments);
  const { call, chat } = useOfficeActions();
  return (
    <PageShell
      overlap
      eyebrow="Our team"
      title="The people behind the company."
      intro="Every step has someone responsible for it."
    >
      <TeamTree people={people} />

      <Band tone="white">
        <Head eyebrow="Departments" title="Who helps you, step by step." />
        <ol className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {stages.map(({ department, icon, line }, i) => (
            <li
              key={line}
              className="flex flex-col rounded-[1.5rem] bg-secondary p-6 sm:p-7"
            >
              <div className="flex items-start justify-between">
                <IconBadge icon={icon} large />
                <span
                  aria-hidden
                  className="font-display text-4xl leading-none text-primary/25"
                >
                  {number.format(i + 1)}
                </span>
              </div>
              <h3 className="mt-6 text-2xl font-normal leading-tight">
                {tr(line)}
              </h3>
              <p className="mt-2 font-semibold text-primary">
                {tr(departments[department]!.name)}
              </p>
              <p className="mt-4 border-t pt-4 text-sm leading-relaxed text-muted-foreground">
                {departments[department]!.roles.join(" · ")}
              </p>
            </li>
          ))}
        </ol>
      </Band>

      <Band tone="ink">
        <Head
          light
          eyebrow="Overseas representatives"
          title="Someone near you in the Gulf."
        />
        <ul className="mt-10 grid gap-4 sm:grid-cols-3">
          {representatives.map(({ country, img }) => (
            <li
              key={country}
              className="relative isolate flex min-h-64 flex-col justify-between overflow-hidden rounded-[1.5rem] p-5 sm:min-h-80"
            >
              <img
                src={img}
                alt=""
                loading="lazy"
                className="absolute inset-0 -z-20 h-full w-full object-cover"
              />
              <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/20 to-transparent" />
              <Flag country={country} size={36} />
              <h3 className="text-2xl font-normal !text-white">
                {tr(country)}
              </h3>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap items-center gap-x-8 gap-y-3 rounded-[1.5rem] border border-white/15 p-5 sm:p-6">
          <p className="flex items-center gap-3 text-white/70">
            <Phone aria-hidden className="size-5 text-cyan" />
            {tr("Call us in Saudi Arabia")}
          </p>
          {phones
            .filter((phone) => phone.place === "Saudi Arabia")
            .map(({ number: line }) => (
              <a
                key={line}
                href={tel(line)}
                className="font-display text-xl text-white hover:text-cyan"
              >
                {line}
              </a>
            ))}
        </div>
      </Band>

      <PageClosing
        eyebrow="Contact"
        title="Not sure who to ask? Start with the office."
        image={office}
        actions={[
          call,
          chat,
          { label: "All contact details", href: "/contact" },
        ]}
      />
    </PageShell>
  );
}
