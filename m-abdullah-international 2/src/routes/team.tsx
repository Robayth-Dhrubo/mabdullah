import { createFileRoute } from "@tanstack/react-router";

import saudi from "@/assets/country-saudi.jpg";
import {
  Band,
  Head,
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
const stages: { department: number; line: string }[] = [
  { department: 0, line: "Matches you to a job" },
  { department: 3, line: "Trains and tests your trade" },
  { department: 1, line: "Prepares your papers and visa" },
  { department: 2, line: "Takes payment, gives the receipt" },
];

const representatives = ["Saudi Arabia", "United Arab Emirates", "Qatar"];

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
      title="Every step"
      accent="has a face."
      intro="These are the people who answer for it, by name."
    >
      <TeamTree people={people} />

      <Band tone="white">
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.9fr]">
          <Head
            eyebrow="Departments"
            small
            title="Who helps you,"
            accent="step by step."
          />
          <ol className="border-t">
            {stages.map(({ department, line }, i) => (
              <li
                key={line}
                className="grid grid-cols-[2.75rem_1fr] items-baseline gap-x-4 gap-y-2 border-b py-6 sm:grid-cols-[4rem_1.1fr_1fr] sm:gap-x-6 sm:py-7"
              >
                <span
                  aria-hidden
                  className="font-display text-3xl leading-none text-primary sm:text-4xl"
                >
                  {number.format(i + 1)}
                </span>
                <h3 className="text-2xl font-normal leading-tight">
                  {tr(line)}
                </h3>
                <div className="col-start-2 sm:col-start-3">
                  <p className="font-semibold text-ink">
                    {tr(departments[department]!.name)}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {departments[department]!.roles.join(" · ")}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Band>

      <Band tone="ink">
        <div className="grid items-center gap-x-16 gap-y-10 lg:grid-cols-2">
          <div>
            <Head
              light
              eyebrow="Overseas representatives"
              small
              title="Someone near you"
              accent="in the Gulf."
            />
            <ul className="mt-8 border-t border-white/15">
              {representatives.map((country) => (
                <li
                  key={country}
                  className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-white/15 py-5"
                >
                  <Flag country={country} size={32} />
                  <h3 className="me-auto text-xl font-normal !text-white">
                    {tr(country)}
                  </h3>
                  <span className="flex flex-wrap gap-x-5 gap-y-1 max-sm:w-full max-sm:ps-12">
                    {phones
                      .filter((phone) => phone.place === country)
                      .map(({ number: line }) => (
                        <a
                          key={line}
                          href={tel(line)}
                          className="text-white/80 hover:text-cyan hover:underline"
                        >
                          {line}
                        </a>
                      ))}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <img
            src={saudi}
            alt=""
            loading="lazy"
            decoding="async"
            width={1200}
            height={800}
            className="aspect-[3/2] w-full rounded-[1.75rem] object-cover"
          />
        </div>
      </Band>

      <PageClosing
        title="Not sure who to ask?"
        accent="Start with the office."
        actions={[
          call,
          chat,
          { label: "All contact details", href: "/contact" },
        ]}
      />
    </PageShell>
  );
}
