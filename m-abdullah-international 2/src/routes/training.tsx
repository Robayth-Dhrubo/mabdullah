import { useT as useTranslate, useLocalPath } from "@/lib/i18n";
import { EmptySection } from "@/components/site/empty-section";
import { localePath, useLocale, useLocalized } from "@/lib/i18n";
import { trainingLoader } from "@/lib/page-loaders";
import { usePageData } from "@/lib/page-data";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import trainingImg from "@/assets/training-workshop.jpg";
import { PageShell } from "@/components/site/page-shell";
import { NoteBand, Section, SectionHead } from "@/components/site/section";
import {
  centre as rawCentre,
  tradeAreas as rawTradeAreas,
} from "@/lib/training";
import { getCourses } from "@/api/public";

export const Route = createFileRoute("/training")({
  loader: trainingLoader,
  head: () => ({
    meta: [
      { title: "Raabed Technical Training Center — M Abdullah International" },
      {
        name: "description",
        content:
          "Our own training centre: welding, electrical, plumbing, HVAC, masonry, carpentry, scaffolding, automotive and workplace language training.",
      },
    ],
  }),
  component: TrainingPage,
});

export function TrainingPage() {
  const localPath = useLocalPath();
  const tr = useTranslate();
  const locale = useLocale();
  const centre = useLocalized(rawCentre);
  const tradeAreas = useLocalized(rawTradeAreas);
  const courses = usePageData<LoaderData>();

  return (
    <PageShell
      breadcrumb="Home / Training"
      eyebrow="Raabed Technical Training Center"
      title="Trained here. Tested here. Then sent."
      intro="Our own centre, not a partner's. Candidates are taught the trade and assessed on it before an employer ever sees their name."
    >
      <Section>
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div>
            <SectionHead eyebrow="The centre" title={centre.name} />
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              {centre.intro}
            </p>
            <ul className="mt-8 space-y-4">
              {centre.why.map((line) => (
                <li key={line} className="flex items-start gap-3">
                  <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand" />
                  <p className="text-base leading-relaxed text-ink">{line}</p>
                </li>
              ))}
            </ul>
          </div>
          <img
            src={trainingImg}
            alt={tr("Trainees at work in the training centre workshop")}
            loading="lazy"
            width={1600}
            height={1104}
            className="aspect-[4/3] w-full rounded-2xl object-cover"
          />
        </div>
      </Section>
      <Section tone="surface">
        <SectionHead
          eyebrow="What we teach"
          title={`${tradeAreas.length} trade and language programmes.`}
          intro="These are the areas the centre covers. Course dates and enrolment are published below once each intake is confirmed."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tradeAreas.map((area) => (
            <article key={area.name} className="rounded-2xl border bg-card p-6">
              <h3 className="font-display text-lg font-semibold text-ink">
                {tr(area.name)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {area.body}
              </p>
            </article>
          ))}
        </div>
      </Section>
      {courses.length > 0 ? (
        <Section>
          <SectionHead
            eyebrow="Courses"
            title={
              courses.length === 1
                ? "1 course taking students."
                : tr("{count} courses taking students.").replace(
                    "{count}",
                    new Intl.NumberFormat(locale).format(courses.length),
                  )
            }
            intro="Each one below is confirmed by the centre. Register at either office."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {courses.map((course) => (
              <article
                key={course.id}
                className="rounded-2xl border bg-card p-8"
              >
                <h3 className="font-display text-xl font-semibold text-ink">
                  <a
                    className="hover:underline"
                    href={localePath(
                      "/training/" + encodeURIComponent(course.slug),
                      locale,
                    )}
                  >
                    {tr(course.title)}
                  </a>
                </h3>
                {course.description ? (
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {tr(course.description)}
                  </p>
                ) : null}
                {course.skills.length > 0 ? (
                  <ul className="mt-4 space-y-2">
                    {course.skills.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-start gap-2.5 text-sm text-muted-foreground"
                      >
                        <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" />
                        {tr(skill)}
                      </li>
                    ))}
                  </ul>
                ) : null}
                <dl className="mt-5 space-y-2 border-t pt-5 text-sm">
                  {[
                    ["Duration", course.duration],
                    ["Schedule", course.schedule],
                    ["Next intake", course.nextIntake],
                    ["Location", course.location],
                    ["Who can enrol", course.eligibility],
                    ["Fees", course.fees],
                    ["Certificate", course.certificate],
                  ]
                    .filter(([, value]) => Boolean(value))
                    .map(([label, value]) => (
                      <div key={label} className="flex justify-between gap-4">
                        <dt className="text-muted-foreground">
                          {tr(label ?? "")}
                        </dt>
                        <dd className="text-right font-medium text-ink">
                          {label === "Next intake" || label === "Fees" ? (
                            <bdi translate="no">{value}</bdi>
                          ) : (
                            tr(value ?? "")
                          )}
                        </dd>
                      </div>
                    ))}
                </dl>
                {course.registration ? (
                  <p className="mt-5 text-sm leading-relaxed text-ink">
                    {tr(course.registration)}
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </Section>
      ) : (
        <Section>
          <EmptySection
            title="No open training intakes"
            body="Ask the training centre about the next intake, eligibility and fees."
            href={localPath("/contact")}
            label="Contact the office"
          />
        </Section>
      )}{" "}
    </PageShell>
  );
}

/** What the loader hands the page, shared by both languages. */
type LoaderData = Awaited<ReturnType<typeof trainingLoader>>;
