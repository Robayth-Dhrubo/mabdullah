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

import {
  Band,
  Head,
  IconBadge,
  PageClosing,
  useOfficeActions,
} from "@/components/site/blocks";
import { Mosaic } from "@/components/site/mosaic";
import { PageShell } from "@/components/site/page-shell";
import { localePath, useLocale, useLocalized, useT } from "@/lib/i18n";
import { atTheCentre } from "@/lib/mosaic-photos";
import { usePageData } from "@/lib/page-data";
import { trainingLoader } from "@/lib/page-loaders";
import {
  centre as rawCentre,
  tradeAreas as rawTradeAreas,
} from "@/lib/training";
import { training } from "@/lib/training-photos";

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

/** Two large photographs among smaller ones. */
const wall = [
  { photo: training.steel, className: "col-span-2 row-span-2" },
  { photo: training.blocks, className: "" },
  { photo: training.lesson, className: "" },
  { photo: training.classroom, className: "" },
  { photo: training.plaster, className: "" },
  { photo: training.welding, className: "" },
  { photo: training.measure, className: "" },
  { photo: training.workshop, className: "col-span-2 row-span-2" },
  { photo: training.frame, className: "" },
  { photo: training.bench, className: "" },
];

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
      title="Trained here. Tested here."
      accent="Then sent."
      intro={rawCentre.intro}
      visual={
        <Mosaic
          {...atTheCentre}
          label="At work in the training centre."
          className="mx-auto w-full max-w-[38rem]"
        />
      }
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
              small
              title="Trades and languages,"
              accent="under one roof."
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
                  className="flex min-h-32 flex-col justify-between gap-5 bg-panel p-4 sm:p-5"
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
            <li className="bg-panel" aria-hidden />
          </ul>
        </div>
      </Band>

      <Band>
        <Head center title="Learning by doing." />
        <ul className="mt-12 grid auto-rows-[clamp(9.5rem,19vw,16rem)] grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {wall.map(({ photo, className }) => (
            <li
              key={photo.src}
              className={`group relative overflow-hidden rounded-[1.5rem] ${className}`}
            >
              <img
                src={photo.src}
                alt={tr(photo.alt)}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              <p
                aria-hidden
                className={`absolute inset-x-0 bottom-0 bg-linear-to-t from-deep/90 via-deep/55 to-transparent px-4 pb-4 pt-12 text-sm font-semibold leading-snug text-white sm:px-5 sm:text-base ${
                  className ? "" : "max-sm:hidden"
                }`}
              >
                {tr(photo.alt)}
              </p>
            </li>
          ))}
        </ul>
      </Band>

      {courses.length > 0 && (
        <Band id="courses" tone="sand">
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
                className="group relative flex flex-col rounded-[1.5rem] border bg-card p-6 transition-shadow hover:shadow-soft sm:p-7"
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
        title={
          courses.length
            ? "Register at either Dhaka office."
            : "Ask us about the next intake."
        }
        body="Bring your passport or national ID."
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
