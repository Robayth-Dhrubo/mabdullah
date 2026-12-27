import { createFileRoute } from "@tanstack/react-router";
import { LocalDate } from "@/components/site/local-date";
import {
  AirVent,
  BrickWall,
  CalendarDays,
  Car,
  Clock,
  Construction,
  Droplets,
  Flame,
  Hammer,
  HardHat,
  Languages,
  PaintRoller,
  Zap,
  type LucideIcon,
} from "lucide-react";

import office from "@/assets/company/office-welcome.jpg";
import workshop from "@/assets/training-workshop.jpg";
import {
  Band,
  Head,
  IconBadge,
  PageClosing,
  useOfficeActions,
} from "@/components/site/blocks";
import { PageShell } from "@/components/site/page-shell";
import { localePath, useLocale, useLocalized, useT } from "@/lib/i18n";
import { usePageData } from "@/lib/page-data";
import { trainingLoader } from "@/lib/page-loaders";
import {
  centre as rawCentre,
  tradeAreas as rawTradeAreas,
} from "@/lib/training";

export const Route = createFileRoute("/training")({
  loader: trainingLoader,
  head: () => ({
    meta: [
      { title: "Raabed Technical Training Center | M Abdullah International" },
      {
        name: "description",
        content:
          "Our own training centre: welding, electrical, plumbing, HVAC, masonry, carpentry, scaffolding, automotive and workplace language training.",
      },
    ],
  }),
  component: TrainingPage,
});

const areaIcons: LucideIcon[] = [
  Zap,
  HardHat,
  Hammer,
  Flame,
  Droplets,
  AirVent,
  BrickWall,
  Languages,
  Car,
  Construction,
  PaintRoller,
];
/** Matches a course to its picture by the words the office uses for it. */
const courseIcons: [RegExp, LucideIcon][] = [
  [/weld/, Flame],
  [/electric/, Zap],
  [/plumb|pipe/, Droplets],
  [/mason|plaster/, BrickWall],
  [/scaffold/, Construction],
  [/language|english|arabic/, Languages],
  [/carpent/, Hammer],
  [/paint/, PaintRoller],
  [/hvac|air|refriger/, AirVent],
  [/auto|vehicle|driv/, Car],
];
const courseIcon = (slug: string) =>
  courseIcons.find(([words]) => words.test(slug))?.[1] ?? HardHat;

export function TrainingPage() {
  const tr = useT();
  const locale = useLocale();
  const number = new Intl.NumberFormat(locale);
  const centre = useLocalized(rawCentre);
  const areas = useLocalized(rawTradeAreas);
  const courses = usePageData<LoaderData>();
  const { call, chat } = useOfficeActions();

  return (
    <PageShell
      eyebrow="Raabed Technical Training Center"
      title="Trained here. Tested here. Then sent."
      intro={rawCentre.intro}
      image={workshop}
      imagePosition="50% 40%"
      actions={
        courses.length
          ? [{ label: "See open courses", href: "#courses" }, call]
          : [call]
      }
    >
      <Band tone="ink">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <Head
              light
              eyebrow="What we teach"
              title="Trades and languages, under one roof."
            />
            <ul className="mt-8 space-y-4">
              {centre.why.map((line) => (
                <li
                  key={line}
                  className="flex items-center gap-3 text-lg text-white/80"
                >
                  <span className="size-2 shrink-0 rounded-full bg-brand" />
                  {line}
                </li>
              ))}
            </ul>
          </div>
          <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-[1.5rem] bg-white/15 sm:grid-cols-3">
            {areas.map((area, i) => {
              const Icon = areaIcons[i] ?? HardHat;
              return (
                <li
                  key={area.name}
                  className="flex min-h-32 flex-col justify-between gap-5 bg-ink p-4 sm:p-5"
                >
                  <Icon
                    aria-hidden
                    className="size-7 text-cyan"
                    strokeWidth={1.5}
                  />
                  <span className="font-display text-base leading-tight text-white sm:text-lg">
                    {tr(area.name)}
                  </span>
                </li>
              );
            })}
            <li className="bg-ink" aria-hidden />
          </ul>
        </div>
      </Band>

      {courses.length > 0 && (
        <Band id="courses">
          <Head
            eyebrow="Courses"
            title={
              courses.length === 1
                ? "1 course taking students."
                : tr("{count} courses taking students.").replace(
                    "{count}",
                    number.format(courses.length),
                  )
            }
          />
          <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <li
                key={course.id}
                className="group relative flex flex-col rounded-[1.5rem] border bg-white p-6 transition-shadow hover:shadow-soft sm:p-7"
              >
                <IconBadge icon={courseIcon(course.slug)} large />
                <h3 className="mt-5 text-2xl font-normal leading-tight">
                  <a
                    className="after:absolute after:inset-0 after:rounded-[1.5rem] group-hover:text-primary"
                    href={localePath(
                      "/training/" + encodeURIComponent(course.slug),
                      locale,
                    )}
                  >
                    {tr(course.title)}
                  </a>
                </h3>
                <dl className="mt-auto grid grid-cols-2 gap-4 pt-7">
                  {course.duration && (
                    <div>
                      <dt className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <Clock aria-hidden className="size-4" />{" "}
                        {tr("Duration")}
                      </dt>
                      <dd className="mt-1 font-semibold text-ink">
                        {tr(course.duration)}
                      </dd>
                    </div>
                  )}
                  {course.nextIntake && (
                    <div>
                      <dt className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <CalendarDays aria-hidden className="size-4" />{" "}
                        {tr("Next intake")}
                      </dt>
                      <dd className="mt-1 font-semibold text-ink">
                        <LocalDate value={course.nextIntake} />
                      </dd>
                    </div>
                  )}
                </dl>
              </li>
            ))}
          </ul>
        </Band>
      )}

      <PageClosing
        eyebrow="Raabed Technical Training Center"
        title={
          courses.length
            ? "Register at either Dhaka office."
            : "Ask us about the next intake."
        }
        body="Bring your passport or national ID."
        image={office}
        actions={[
          { label: "Office addresses", href: "/contact" },
          chat ?? call,
        ]}
      />
    </PageShell>
  );
}

/** What the loader hands the page, shared by both languages. */
type LoaderData = Awaited<ReturnType<typeof trainingLoader>>;
