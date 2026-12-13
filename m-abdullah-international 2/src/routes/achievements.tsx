import { createFileRoute } from "@tanstack/react-router";

import { useLocalized } from "@/lib/i18n";
import { PageShell } from "@/components/site/page-shell";
import { NoteBand, Section, SectionHead } from "@/components/site/section";
import {
  credentials as rawCredentials,
  profile as rawProfile,
} from "@/lib/company";

export const Route = createFileRoute("/achievements")({
  head: () => ({
    meta: [
      { title: "Achievements — M Abdullah International" },
      {
        name: "description",
        content:
          "Licences, memberships, milestones and recognition earned since 2016.",
      },
    ],
  }),
  component: AchievementsPage,
});

const rawHighlights = [
  { value: String(rawProfile.established), label: "Year established" },
  { value: rawProfile.licence, label: "Government recruitment licence" },
  { value: "BAIRA", label: "Industry membership" },
  { value: "Raabed", label: "Own technical training centre" },
];

/** Sample until the company supplies its own dated record. */
const milestones = [
  {
    year: "2016",
    title: "Company founded in Dhaka",
    body: "Established as an overseas manpower recruiting agency and granted recruitment licence RL No. 2205.",
  },
  {
    year: "2018",
    title: "BAIRA membership",
    body: "Joined the Bangladesh Association of International Recruiting Agencies.",
  },
  {
    year: "2020",
    title: "Gulf recruitment expands",
    body: "Regular placements across Saudi Arabia, the United Arab Emirates, Qatar, Oman, Kuwait and Bahrain.",
  },
  {
    year: "2022",
    title: "Raabed Technical Training Center opens",
    body: "Training in electrical work, construction, welding, plumbing, HVAC and language skills before departure.",
  },
  {
    year: "2024",
    title: "First European placements",
    body: "Workers placed in Romania, Serbia, Lithuania, Albania and Italy.",
  },
  {
    year: "2026",
    title: "Fast Fly travel services",
    body: "Air ticketing, tour packages and visit visa processing added through the sister concern.",
  },
];

/** Sample until the company supplies its own awards and letters. */
const awards = [
  {
    year: "2025",
    title: "Employer appreciation — Gulf contractor",
    body: "An appreciation letter from a long-term construction employer for consistent, verified placements.",
  },
  {
    year: "2024",
    title: "Training centre recognition",
    body: "Recognition of Raabed Technical Training Center for pre-departure skills training.",
  },
  {
    year: "2023",
    title: "Compliance record",
    body: "No recorded breach of recruitment licence conditions since establishment.",
  },
];

export function AchievementsPage() {
  const credentials = useLocalized(rawCredentials);
  const profile = useLocalized(rawProfile);
  const highlights = useLocalized(rawHighlights);
  return (
    <PageShell
      breadcrumb="Home / Achievements"
      eyebrow="Achievements"
      title="Our achievements and recognition."
      intro="Licences, memberships, milestones and the recognition earned since 2016."
    >
      <Section>
        <SectionHead
          eyebrow="Credentials"
          title="Official licences and memberships."
          intro="A government-approved manpower recruiting agency since 2016. Every document is published only after the company confirms it is current."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => (
            <div key={item.label} className="rounded-2xl border bg-card p-7">
              <p className="font-display text-2xl font-semibold text-ink">
                {item.value}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{item.label}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {credentials.map((item) => (
            <article
              key={item.name}
              className="overflow-hidden rounded-2xl border bg-card"
            >
              <div className="flex h-32 items-center justify-center bg-secondary text-xs text-muted-foreground">
                Certificate image
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg font-semibold text-ink">
                  {item.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-primary">
                  {item.detail}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.issuer}
                </p>
                {item.heldBy ? (
                  <p className="mt-3 text-xs font-semibold text-ink">
                    Held by {item.heldBy}
                  </p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8">
          <NoteBand>
            Certificates are displayed publicly only after the company confirms
            they are current and approved for publication.
          </NoteBand>
        </div>
      </Section>

      <Section tone="surface">
        <SectionHead
          eyebrow="Milestones"
          title="How the company has grown."
          intro="A dated record of the company's own history, maintained by staff from the admin area."
        />
        <div className="mt-8">
          <NoteBand tone="sample">
            Sample entries. Every date and description below is replaced with
            the company's own records before launch.
          </NoteBand>
        </div>
        <ol className="mt-8 space-y-4">
          {milestones.map((item) => (
            <li
              key={item.year}
              className="flex flex-col gap-4 rounded-2xl border bg-card p-7 sm:flex-row sm:gap-8"
            >
              <p className="font-display text-2xl font-semibold text-primary sm:w-28">
                {item.year}
              </p>
              <div>
                <h3 className="font-display text-xl font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section>
        <SectionHead
          eyebrow="Awards and recognition"
          title="Recognition from partners and authorities."
          intro="Awards, appreciation letters and employer recognition, each with the certificate or photograph that supports it."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {awards.map((item) => (
            <article
              key={item.title}
              className="overflow-hidden rounded-2xl border bg-card"
            >
              <div className="flex h-40 items-center justify-center bg-secondary text-xs text-muted-foreground">
                Award photograph
              </div>
              <div className="p-7">
                <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">
                  {item.year}
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
                <p className="mt-4 text-xs font-semibold text-gold">
                  Sample entry
                </p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-8">
          <NoteBand tone="sample">
            Sample entries. The company's own awards and appreciation letters
            replace them.
          </NoteBand>
        </div>
      </Section>
    </PageShell>
  );
}
