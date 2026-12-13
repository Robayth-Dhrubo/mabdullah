import { useT as useTranslate, useLocalPath } from "@/lib/i18n";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import heroImg from "@/assets/hero-workforce-v2.jpg";
import { Flag } from "@/components/site/flag";
import { useLocalized } from "@/lib/i18n";
import { PageShell } from "@/components/site/page-shell";
import { Section, SectionHead } from "@/components/site/section";
import {
  credentials as rawCredentials,
  profile as rawProfile,
} from "@/lib/company";
import { activeCountries as rawActiveCountries } from "@/lib/countries";
import { reasons as rawReasons } from "@/lib/employers";
import { workerCategories as rawWorkerCategories } from "@/lib/services";

export const Route = createFileRoute("/for-employers")({
  head: () => ({
    meta: [
      { title: "For Employers — M Abdullah International" },
      {
        name: "description",
        content:
          "Hiring skilled, semi-skilled and general workers from Bangladesh: a licensed agency with its own training centre and a representative in the Gulf.",
      },
    ],
  }),
  component: EmployersPage,
});

export function EmployersPage() {
  const localPath = useLocalPath();
  const tr = useTranslate();
  const credentials = useLocalized(rawCredentials);
  const profile = useLocalized(rawProfile);
  const activeCountries = useLocalized(rawActiveCountries);
  const reasons = useLocalized(rawReasons);
  const workerCategories = useLocalized(rawWorkerCategories);
  return (
    <PageShell
      breadcrumb="Home / For employers"
      eyebrow="For employers"
      title="Workers who can do the job on day one."
      intro="We recruit from Bangladesh for employers in the Gulf, Europe and Asia — under our own licence, from our own candidate pool, trade-tested at our own centre."
    >
      <Section>
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            <SectionHead
              eyebrow="Why us"
              title="What you get from working with the licence holder directly."
            />
            <dl className="mt-8 grid gap-6 sm:grid-cols-2">
              <Fact label="Established" value={String(profile.established)} />
              <Fact label="Recruitment licence" value={profile.licence} />
              <Fact
                label="Active destinations"
                value={String(activeCountries.length)}
              />
              <Fact
                label="Trade groups recruited"
                value={String(workerCategories.length)}
              />
            </dl>
          </div>
          <img
            src={heroImg}
            alt="Workers on site"
            loading="lazy"
            width={1600}
            height={1100}
            className="aspect-[4/3] w-full rounded-2xl object-cover"
          />
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason) => (
            <article
              key={reason.title}
              className="rounded-2xl border bg-card p-7"
            >
              <h3 className="font-display text-lg font-semibold text-ink">
                {reason.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {reason.body}
              </p>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="surface">
        <SectionHead
          eyebrow="Where we place"
          title="Destinations we already supply."
          intro="Workers we have placed are working in these markets. We will tell you honestly whether we have depth in yours."
        />
        <div className="mt-8 flex flex-wrap gap-3">
          {activeCountries.map((country) => (
            <span
              key={country.name}
              className="inline-flex items-center gap-2.5 rounded-full border bg-card px-4 py-2 text-sm font-medium text-ink"
            >
              <Flag country={country.name} size={20} className="!ring-border" />
              {tr(country.name)}
            </span>
          ))}
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionHead
              eyebrow="Credentials"
              title="What we hold, and what we don't claim."
            />
            <ul className="mt-8 space-y-4">
              {credentials.map((credential) => (
                <li
                  key={credential.name}
                  className="flex flex-wrap items-baseline justify-between gap-3 rounded-2xl border bg-card px-6 py-5"
                >
                  <div>
                    <p className="font-display text-base font-semibold text-ink">
                      {credential.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {credential.issuer}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-primary">
                      {credential.detail}
                    </p>
                    {credential.heldBy ? (
                      <p className="text-xs text-muted-foreground">
                        {tr("Held by")} {credential.heldBy}
                      </p>
                    ) : null}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border bg-ink p-8 md:p-10">
            <h2 className="font-display text-2xl font-semibold !text-ink-foreground">
              {tr("Tell us what you need")}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-foreground/75">
              {tr(
                "Send the trades, the headcount and the timeline. We will tell you what we can realistically supply and by when — including when the answer is that we cannot.",
              )}
            </p>
            <a
              href={localPath("/request-manpower")}
              className="mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-brand px-6 font-semibold text-ink"
            >
              {tr("Request manpower")} <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={localPath("/ethical-recruitment")}
              className="mt-4 block text-sm font-semibold text-brand hover:underline"
            >
              {tr("How we recruit, and what we will not do")}
            </a>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  const tr = useTranslate();
  return (
    <div className="rounded-2xl border bg-card px-6 py-5">
      <dt className="text-xs uppercase tracking-wide text-muted-foreground">
        {tr(label)}
      </dt>
      <dd className="mt-1.5 font-display text-2xl font-semibold text-ink">
        {value}
      </dd>
    </div>
  );
}
