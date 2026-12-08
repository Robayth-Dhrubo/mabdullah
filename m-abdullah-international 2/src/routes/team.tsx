import { createFileRoute } from "@tanstack/react-router";

import { useLocalized } from "@/lib/i18n";
import { PageShell } from "@/components/site/page-shell";
import { NoteBand, Section, SectionHead } from "@/components/site/section";
import {
  departments as rawDepartments,
  leadership as rawLeadership,
} from "@/lib/company";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Our Team — M Abdullah International" },
      {
        name: "description",
        content:
          "Management, recruitment, documentation and training staff, and our representatives in the destination countries.",
      },
    ],
  }),
  component: TeamPage,
});

export function TeamPage() {
  const departments = useLocalized(rawDepartments);
  const leadership = useLocalized(rawLeadership);
  return (
    <PageShell
      breadcrumb="Home / About / Our Team"
      eyebrow="Our team"
      title="The people behind the company."
      intro="Each person handles a specific part of the process, so candidates and employers know exactly who to contact."
    >
      <Section>
        <SectionHead
          eyebrow="Management"
          title="Who runs the company."
          intro="The two people responsible for the agency and its overseas operations."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {leadership.map((person) => (
            <article
              key={person.name}
              className="flex flex-col overflow-hidden rounded-3xl border bg-card sm:flex-row"
            >
              <div className="flex h-48 w-full items-center justify-center bg-secondary text-sm text-muted-foreground sm:h-auto sm:w-52">
                Photograph
              </div>
              <div className="flex-1 p-7">
                <p className="eyebrow mb-3 text-primary">{person.role}</p>
                <h3 className="font-display text-xl font-semibold text-ink">
                  {person.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {person.bio}
                </p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="surface">
        <SectionHead
          eyebrow="Departments"
          title="Who you will deal with."
          intro="Recruitment, documentation, accounts, training and our overseas representatives."
        />
        <div className="mt-10 space-y-10">
          {departments.map((department) => (
            <div key={department.name}>
              <p className="eyebrow mb-5 text-muted-foreground">
                {department.name}
              </p>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {department.roles.map((role) => (
                  <article
                    key={role}
                    className="overflow-hidden rounded-2xl border bg-card transition-shadow hover:shadow-soft"
                  >
                    <div className="flex h-36 items-center justify-center bg-secondary text-xs text-muted-foreground">
                      Photograph
                    </div>
                    <div className="p-5">
                      <h3 className="font-display text-lg font-semibold text-ink">
                        Full name
                      </h3>
                      <p className="mt-1 text-sm font-medium text-primary">
                        {role}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10">
          <NoteBand>
            Names and photographs are supplied by the company and published only
            with each person's permission. Roles are shown until those arrive.
          </NoteBand>
        </div>
      </Section>
    </PageShell>
  );
}
