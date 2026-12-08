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
  coursePromise as rawCoursePromise,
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
  const locale = useLocale();
  const centre = useLocalized(rawCentre);
  const coursePromise = useLocalized(rawCoursePromise);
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
            alt="Trainees at work in the training centre workshop"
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
                {area.name}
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
            title={`${courses.length} course${courses.length === 1 ? "" : "s"} taking students.`}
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
                    {course.title}
                  </a>
                </h3>
                {course.description ? (
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {course.description}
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
                        {skill}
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
                        <dt className="text-muted-foreground">{label}</dt>
                        <dd className="text-right font-medium text-ink">
                          {value}
                        </dd>
                      </div>
                    ))}
                </dl>
                {course.registration ? (
                  <p className="mt-5 text-sm leading-relaxed text-ink">
                    {course.registration}
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </Section>
      ) : (
        <Section>
          <SectionHead
            eyebrow="Courses"
            title="Intakes open here."
            intro="The centre has not yet supplied course durations, schedules, intake dates or fees, so none are shown. Publishing a schedule we cannot keep would waste a candidate's trip to Dhaka."
          />
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.1fr_1fr]">
            <div className="rounded-2xl border bg-card p-8">
              <p className="eyebrow text-muted-foreground">
                Each published course will carry
              </p>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {coursePromise.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-ink"
                  >
                    <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-5">
              <NoteBand tone="sample">
                Current course availability, duration, fees and schedules are
                being confirmed by the centre and will appear on this page.
              </NoteBand>
              <div className="rounded-2xl border bg-card p-8">
                <h3 className="font-display text-xl font-semibold text-ink">
                  Want to enrol?
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Call or visit either office and ask for the training centre.
                  We will tell you which trades are taking students and what the
                  next intake looks like.
                </p>
                <a
                  href="/contact"
                  className="mt-5 inline-flex items-center gap-2 font-semibold text-primary hover:underline"
                >
                  Contact the office <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </Section>
      )}
    </PageShell>
  );
}

/** What the loader hands the page, shared by both languages. */
type LoaderData = Awaited<ReturnType<typeof trainingLoader>>;
