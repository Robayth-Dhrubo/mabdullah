import { useT as useTranslate, useLocalPath } from "@/lib/i18n";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";

import { useLocalized } from "@/lib/i18n";
import { PageShell } from "@/components/site/page-shell";
import { NoteBand, Section, SectionHead } from "@/components/site/section";
import {
  credentials as rawCredentials,
  leadership as rawLeadership,
  mission as rawMission,
  profile as rawProfile,
  strengths as rawStrengths,
  values as rawValues,
  vision as rawVision,
} from "@/lib/company";

import hero from "@/assets/hero-workforce-v2.jpg";
import training from "@/assets/training-workshop.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — M Abdullah International" },
      {
        name: "description",
        content:
          "Established in 2016, a government-approved manpower recruiting agency in Bangladesh, licence RL No. 2205.",
      },
    ],
  }),
  component: AboutPage,
});

export function AboutPage() {
  const localPath = useLocalPath();
  const tr = useTranslate();
  const credentials = useLocalized(rawCredentials);
  const leadership = useLocalized(rawLeadership);
  const mission = useLocalized(rawMission);
  const profile = useLocalized(rawProfile);
  const strengths = useLocalized(rawStrengths);
  const values = useLocalized(rawValues);
  const vision = useLocalized(rawVision);
  return (
    <PageShell
      breadcrumb="Home / About"
      eyebrow="About the company"
      title="A decade of licensed recruitment."
      intro="Company history, leadership, values and the credentials behind the work."
    >
      <Section>
        <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionHead eyebrow="Company overview" title="Who we are." />
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              {profile.intro}
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              {tr(
                "Our workforce spans construction, hospitality, manufacturing, healthcare support and agriculture — electricians, welders, masons, drivers, cleaners, nurses, cooks and more.",
              )}
            </p>
            <dl className="mt-10 overflow-hidden rounded-2xl border">
              {[
                ["Company name", profile.name],
                ["Established", String(profile.established)],
                ["Recruitment licence", profile.licence],
                ["Business", profile.business],
                ["Country of origin", profile.origin],
              ].map(([label, value], i) => (
                <div
                  key={label}
                  className={`flex items-center justify-between gap-6 px-5 py-4 text-sm ${
                    i % 2 === 0 ? "bg-secondary/50" : "bg-card"
                  }`}
                >
                  <dt className="text-muted-foreground">{tr(label ?? "")}</dt>
                  <dd className="text-right font-semibold text-ink">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <img
            src={hero}
            alt="Workers on a construction site"
            loading="lazy"
            width={900}
            height={1100}
            className="aspect-[4/5] w-full rounded-3xl object-cover shadow-soft"
          />
        </div>
      </Section>

      <Section tone="surface">
        <SectionHead
          eyebrow="Mission, vision and values"
          title="What we work towards."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl bg-ink p-9">
            <p className="eyebrow mb-4 text-cyan">{tr("Our vision")}</p>
            <p className="text-lg leading-relaxed text-ink-foreground/85">
              {vision}
            </p>
          </div>
          <div className="rounded-3xl border bg-card p-9">
            <p className="eyebrow mb-4 text-primary">{tr("Our mission")}</p>
            <ul className="space-y-4">
              {mission.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-base leading-relaxed text-muted-foreground"
                >
                  <Check className="mt-1 h-4 w-4 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          {values.map((value) => (
            <span
              key={value}
              className="rounded-full border bg-card px-4 py-2 text-sm font-medium text-ink"
            >
              {value}
            </span>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHead
          eyebrow="Management"
          title="The people responsible."
          intro="Two people carry the company and its overseas operations."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {leadership.map((person) => (
            <article
              key={person.name}
              className="overflow-hidden rounded-3xl border bg-card"
            >
              <div className="p-8">
                <p className="eyebrow mb-3 text-primary">{person.role}</p>
                <h3 className="font-display text-2xl font-semibold text-ink">
                  {person.name}
                </h3>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  {person.bio}
                </p>
              </div>
            </article>
          ))}
        </div>
        <Link
          to={localPath("/team") as "/team"}
          className="mt-8 inline-flex items-center gap-2 font-semibold text-primary hover:underline"
        >
          {tr("Meet the whole team")} <ArrowUpRight className="h-4 w-4" />
        </Link>
      </Section>

      <Section tone="ink">
        <SectionHead
          eyebrow="Why choose us"
          light
          title="Strengths employers and candidates rely on."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {strengths.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-ink-foreground/10 bg-ink-foreground/5 p-6"
            >
              <h3 className="font-semibold text-ink-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-foreground/70">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.1fr]">
          <img
            src={training}
            alt="Trainees at the technical training centre"
            loading="lazy"
            width={900}
            height={700}
            className="aspect-[4/3] w-full rounded-3xl object-cover shadow-soft"
          />
          <div>
            <SectionHead
              eyebrow="Licences and memberships"
              title="Credentials, and whose they are."
              intro="Documents are published only once the company confirms they are current and approved for public display."
            />
            <ul className="mt-8 space-y-4">
              {credentials.map((item) => (
                <li key={item.name} className="rounded-2xl border bg-card p-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-semibold text-ink">{tr(item.name)}</h3>
                    <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">
                      {item.detail}
                    </span>
                    {item.heldBy ? (
                      <span className="rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-ink">
                        {tr("Held by")} {item.heldBy}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {item.issuer}
                  </p>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <NoteBand>
                {tr(
                  "IATA and ATAB accreditation belongs to Fast Fly, our travel sister concern, not to the recruitment agency. We keep the two separate so nobody is misled about which company holds which credential.",
                )}
              </NoteBand>
            </div>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
