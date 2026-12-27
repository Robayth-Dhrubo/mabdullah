import { createFileRoute } from "@tanstack/react-router";
import {
  Calculator,
  FileCheck2,
  GraduationCap,
  Phone,
  Tv,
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
import {
  departments as rawDepartments,
  leadership as rawLeadership,
  officeTeam,
} from "@/lib/company";
import { useSiteSettings } from "@/lib/use-settings";
import { officeDirectory } from "@/lib/contact";
import { useLocale, useLocalized, useT } from "@/lib/i18n";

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
  const [proprietor, gulf] = useLocalized(rawLeadership);
  const departments = useLocalized(rawDepartments);
  const { call, chat } = useOfficeActions();
  return (
    <PageShell
      overlap
      eyebrow="Our team"
      title="The people behind the company."
      intro="Every step has someone responsible for it."
    >
      <div
        className="relative z-10"
        style={{
          background: "linear-gradient(var(--ink) 9rem, transparent 9rem)",
        }}
      >
        <div className="container-x">
          <article className="grid overflow-hidden rounded-[2rem] bg-white shadow-lift md:grid-cols-[17rem_1fr] lg:grid-cols-[21rem_1fr]">
            <img
              src={proprietor!.photo}
              alt=""
              width={432}
              height={474}
              decoding="async"
              className="aspect-[4/3] w-full object-cover object-[50%_20%] md:aspect-auto md:h-full"
            />
            <div className="p-7 sm:p-10 lg:p-14">
              <p className="eyebrow text-primary">{proprietor!.role}</p>
              <h2
                translate="no"
                className="mt-4 text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.08]"
              >
                {proprietor!.name}
              </h2>
              <p className="mt-5 max-w-lg text-xl leading-relaxed text-muted-foreground">
                {proprietor!.bio}
              </p>
              <ul className="mt-8 grid gap-4 border-t pt-7">
                <li className="flex items-center gap-4">
                  <IconBadge icon={GraduationCap} />
                  <span>{proprietor!.education}</span>
                </li>
                <li className="flex items-center gap-4">
                  <IconBadge icon={Tv} />
                  <span>
                    {tr(
                      "Guest on Channel One and Desh TV in 2026, on jobs abroad",
                    )}
                  </span>
                </li>
              </ul>
            </div>
          </article>
        </div>
      </div>

      <Band>
        <Head eyebrow="Office team" title="The people you will meet." />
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
        <Head eyebrow="Departments" title="Who helps you, step by step." />
        <ol className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {stages.map(({ department, icon, line }, i) => (
            <li
              key={line}
              className="flex flex-col rounded-[1.5rem] bg-white p-6 sm:p-7"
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
        <div className="grid items-end gap-8 lg:grid-cols-2 lg:gap-16">
          <Head
            light
            eyebrow="Overseas representatives"
            title="Someone near you in the Gulf."
          />
          <div className="border-s-2 border-cyan ps-5">
            <p
              translate="no"
              className="font-display text-2xl leading-tight text-white"
            >
              {gulf!.name}
            </p>
            <p className="mt-1 font-semibold text-cyan">{gulf!.role}</p>
            <p className="mt-2 max-w-md text-white/70">{gulf!.bio}</p>
          </div>
        </div>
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
