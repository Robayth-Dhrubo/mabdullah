import { createFileRoute } from "@tanstack/react-router";
import {
  Calculator,
  ChevronDown,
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
import world from "@/assets/route-map-world.svg";
import {
  ActionLink,
  Band,
  Head,
  TextLink,
  tel,
  useOfficeActions,
} from "@/components/site/blocks";
import { Flag } from "@/components/site/flag";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { countryHub } from "@/lib/destination-map";
import { departments as rawDepartments } from "@/lib/company";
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

/** A crop of the site's world map, with the three destinations shown below. */
function TeamRoutes() {
  const tr = useT();
  const dhaka = { x: 2704, y: 662 };
  return (
    <svg aria-hidden="true" viewBox="2080 498 820 265" className="team-routes">
      <image href={world} width="3600" height="1800" opacity=".62" />
      {representatives.map(({ country }) => {
        const hub = countryHub(country);
        if (!hub) return null;
        const [lon, lat] = hub.location;
        const x = (lon + 180) * 10;
        const y = (90 - lat) * 10;
        // Separate the lines at the Gulf end while keeping a common origin.
        const crest = y - (dhaka.x - x - 260) * 1.35;
        const arc = `M${x} ${y} Q${(x + dhaka.x) / 2} ${crest} ${dhaka.x} ${dhaka.y}`;
        return (
          <g key={country}>
            <path
              d={arc}
              stroke="#68dbcc"
              strokeWidth="1.8"
              strokeOpacity=".78"
              fill="none"
            />
            <circle cx={x} cy={y} r="11" fill="#68dbcc" opacity=".18" />
            <circle cx={x} cy={y} r="5" fill="#92f6e2" />
          </g>
        );
      })}
      <circle cx={dhaka.x} cy={dhaka.y} r="20" fill="#68dbcc" opacity=".18" />
      <circle
        cx={dhaka.x}
        cy={dhaka.y}
        r="11"
        stroke="#68dbcc"
        fill="var(--ink)"
        strokeWidth="1.5"
      />
      <circle cx={dhaka.x} cy={dhaka.y} r="5" fill="white" />
      <g textAnchor="middle" fill="white" fontWeight="600" fontSize="20">
        <text x="2310" y="697">
          {tr("The Gulf")}
        </text>
        <text x={dhaka.x} y="710">
          {tr("Dhaka")}
        </text>
      </g>
    </svg>
  );
}

export function TeamPage() {
  const { phones } = officeDirectory(useSiteSettings());
  const saudiPhones = phones.filter((phone) => phone.place === "Saudi Arabia");
  const tr = useT();
  const people = usePageData<Awaited<ReturnType<typeof teamLoader>>>();
  const departments = useLocalized(rawDepartments);
  const { call, chat } = useOfficeActions();
  return (
    <>
      <SiteHeader />
      <main>
        <section className="relative isolate overflow-hidden bg-ink">
          <div className="team-intro container-x relative py-7 sm:py-9 lg:py-10">
            <div className="relative z-1 md:max-w-[49%]">
              <p className="eyebrow flex items-center gap-3 text-cyan before:h-px before:w-8 before:bg-current">
                {tr("Company")}
              </p>
              <h1 className="mt-2 text-[clamp(2.6rem,4.6vw,4rem)] leading-[1.08] font-normal !text-white">
                {tr("Our team")}
              </h1>
              <p className="mt-3 text-pretty leading-relaxed text-white/80 sm:text-lg">
                {tr("Meet the people who support you from Dhaka to the Gulf.")}
              </p>
            </div>
            <TeamRoutes />
          </div>
        </section>
        <TeamTree people={people} />

        <Band tone="white">
          <div className="grid items-center gap-9 lg:grid-cols-2 lg:gap-16">
            <figure className="relative order-last overflow-hidden rounded-3xl lg:order-first lg:h-full">
              <img
                src={office}
                alt=""
                loading="lazy"
                className="aspect-[3/2] w-full object-cover lg:absolute lg:inset-0 lg:h-full"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/90 to-transparent px-7 pt-16 pb-6 font-semibold text-white">
                {tr("Dhaka office")}
              </figcaption>
            </figure>
            <div>
              <Head
                eyebrow="Departments"
                title="Who helps you, step by step."
              />
              <div className="mt-6 divide-y border-y">
                {stages.map(({ department, icon: Icon, line }) => {
                  const group = departments[department]!;
                  return (
                    <details key={line} className="group">
                      <summary className="flex cursor-pointer list-none items-center gap-4 py-4 hover:text-primary [&::-webkit-details-marker]:hidden">
                        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-secondary text-primary">
                          <Icon size={21} aria-hidden />
                        </span>
                        <span className="grow">
                          <span className="block font-bold">
                            {tr(group.name)}
                          </span>
                          <span className="text-sm text-muted-foreground">
                            {tr(line)}
                          </span>
                        </span>
                        <ChevronDown
                          size={18}
                          aria-hidden
                          className="shrink-0 text-primary group-open:rotate-180"
                        />
                      </summary>
                      <ul className="ms-[3.75rem] mb-5 list-inside list-disc space-y-1 text-sm marker:text-primary">
                        {group.roles.map((role) => (
                          <li key={role}>{role}</li>
                        ))}
                      </ul>
                    </details>
                  );
                })}
              </div>
            </div>
          </div>
        </Band>

        <Band tone="ink">
          <Head
            light
            eyebrow="Overseas representatives"
            title="Someone near you in the Gulf."
          />
          <ul className="mt-9 grid gap-4 sm:grid-cols-3">
            {representatives.map(({ country, img }) => (
              <li
                key={country}
                className="relative isolate flex min-h-44 items-end gap-3 overflow-hidden rounded-2xl p-5 sm:min-h-60 lg:min-h-72 lg:p-6"
              >
                <img
                  src={img}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 -z-20 size-full object-cover"
                />
                <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/20 to-transparent" />
                <div className="flex items-center gap-3">
                  <Flag country={country} size={32} />
                  <h3 className="text-xl leading-tight font-normal !text-white lg:text-2xl">
                    {tr(country)}
                  </h3>
                </div>
              </li>
            ))}
          </ul>
          {saudiPhones.length > 0 && (
            <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3">
              <p className="flex items-center gap-3 text-white/75">
                <Phone aria-hidden className="size-5 text-cyan" />
                {tr("Call us in Saudi Arabia")}
              </p>
              {saudiPhones.map(({ number }) => (
                <a
                  key={number}
                  dir="ltr"
                  href={tel(number)}
                  className="text-lg font-semibold text-white hover:text-cyan"
                >
                  {number}
                </a>
              ))}
            </div>
          )}
        </Band>

        <section className="bg-secondary">
          <div className="container-x flex flex-wrap items-center justify-between gap-6 py-12 lg:py-16">
            <h2 className="max-w-lg text-balance text-3xl font-normal leading-tight sm:text-4xl">
              {tr("Not sure who to ask? Start with the office.")}
            </h2>
            <div className="flex flex-wrap items-center gap-3">
              {call && <ActionLink action={call} tone="primary" />}
              {chat && <ActionLink action={chat} tone="quiet" />}
              <TextLink label="All contact details" href="/contact" />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
