import { createFileRoute } from "@tanstack/react-router";
import {
  Calculator,
  FileCheck2,
  GraduationCap,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

import qatar from "@/assets/country-qatar.jpg";
import saudi from "@/assets/country-saudi.jpg";
import uae from "@/assets/country-uae.jpg";
import consultation from "@/assets/recruitment-consultation.jpg";
import {
  Band,
  Head,
  IconBadge,
  PageClosing,
  useOfficeActions,
} from "@/components/site/blocks";
import { Flag } from "@/components/site/flag";
import { LeaderCard } from "@/components/site/leader-card";
import { PageShell } from "@/components/site/page-shell";
import {
  departments as rawDepartments,
  leadership as rawLeadership,
  officeTeam,
} from "@/lib/company";
import { useLocalized, useT } from "@/lib/i18n";

export const Route = createFileRoute("/team")({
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

const departmentIcons: LucideIcon[] = [
  UsersRound,
  FileCheck2,
  Calculator,
  GraduationCap,
];
const representatives = [
  { country: "Saudi Arabia", img: saudi },
  { country: "United Arab Emirates", img: uae },
  { country: "Qatar", img: qatar },
];

export function TeamPage() {
  const tr = useT();
  const leadership = useLocalized(rawLeadership);
  // The last group is the overseas representatives, shown by country instead.
  const departments = useLocalized(rawDepartments).slice(0, -1);
  const { call, chat } = useOfficeActions();
  return (
    <PageShell
      eyebrow="Our team"
      title="The people behind the company."
      intro="Every step has someone responsible for it."
    >
      <Band>
        <Head eyebrow="Management" title="Who runs the company." />
        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          {leadership.map((person, i) => (
            <LeaderCard key={person.name} person={person} accent={i === 0} />
          ))}
        </div>

        <div className="mt-16 sm:mt-24">
          <Head eyebrow="Office team" title="The people you will meet." />
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {officeTeam.map(({ name, role, photo }) => (
            <li
              key={name}
              className="overflow-hidden rounded-[1.25rem] border bg-secondary sm:rounded-[1.5rem]"
            >
              <img
                src={photo}
                alt=""
                width={480}
                height={600}
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="p-4 sm:p-6">
                <h3
                  translate="no"
                  className="text-lg font-normal leading-tight sm:text-xl"
                >
                  <bdi>{name}</bdi>
                </h3>
                {role && (
                  <p className="mt-1.5 text-sm font-semibold text-primary sm:text-base">
                    {tr(role)}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </Band>

      <Band tone="sand">
        <Head eyebrow="Departments" title="Who you will deal with." />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {departments.map((department, i) => (
            <article
              key={tr(department.name)}
              className="rounded-[1.5rem] bg-white p-6 sm:p-8"
            >
              <div className="flex items-center gap-4">
                <IconBadge icon={departmentIcons[i] ?? UsersRound} />
                <h3 className="text-2xl font-normal leading-tight">
                  {tr(department.name)}
                </h3>
              </div>
              <ul className="mt-6 flex flex-wrap gap-2">
                {department.roles.map((role) => (
                  <li
                    key={role}
                    className="rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-ink"
                  >
                    {role}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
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
              <div>
                <h3 className="text-2xl font-normal !text-white">
                  {tr(country)}
                </h3>
                <p className="mt-1 text-white/75">{tr("Representative")}</p>
              </div>
            </li>
          ))}
        </ul>
      </Band>

      <PageClosing
        eyebrow="Contact"
        title="Not sure who to ask? Start with the office."
        image={consultation}
        actions={[
          call,
          chat,
          { label: "All contact details", href: "/contact" },
        ]}
      />
    </PageShell>
  );
}
