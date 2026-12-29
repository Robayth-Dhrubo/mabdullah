import { createFileRoute, notFound } from "@tanstack/react-router";
import { LocalDate } from "@/components/site/local-date";
import {
  Award,
  CalendarDays,
  Check,
  Clock,
  MapPin,
  UserRound,
  Wallet,
} from "lucide-react";

import { getCourses } from "@/api/public";
import {
  ActionLink,
  Band,
  Head,
  IconBadge,
  TextLink,
  useOfficeActions,
} from "@/components/site/blocks";
import { PhotoRibbon } from "@/components/site/moving";
import { PageShell } from "@/components/site/page-shell";
import { useT } from "@/lib/i18n";
import { usePageData } from "@/lib/page-data";
import { coursePhoto, trainingPhotos } from "@/lib/training-photos";

export async function loadCourse({ params }: { params: { slug: string } }) {
  const item = (await getCourses()).find(
    (course) => course.slug === params.slug,
  );
  if (!item) throw notFound();
  return item;
}

export const Route = createFileRoute("/training_/$slug")({
  loader: loadCourse,
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.title} | M Abdullah International`
          : "M Abdullah International",
      },
    ],
  }),
  component: CourseDetail,
});

export function CourseDetail() {
  const item = usePageData<Awaited<ReturnType<typeof loadCourse>>>();
  const t = useT();
  const { call, chat } = useOfficeActions();
  const photo = coursePhoto(item.slug);
  const details = [
    { icon: UserRound, label: "Eligibility", value: item.eligibility },
    { icon: MapPin, label: "Location", value: item.location },
    { icon: Wallet, label: "Fees", value: item.fees },
    { icon: Award, label: "Certificate", value: item.certificate },
  ].filter((detail) => detail.value);
  const facts = [
    { label: "Duration", value: item.duration && t(item.duration) },
    {
      label: "Next intake",
      value: item.nextIntake && <LocalDate value={item.nextIntake} />,
    },
    { label: "Schedule", value: item.schedule && t(item.schedule) },
  ].filter((fact) => fact.value);
  return (
    <PageShell
      title={item.title}
      eyebrow="Training"
      intro={item.description}
      image={photo.src}
      imageAlt={photo.alt}
      whole="aspect-[3/2]"
      facts={facts}
    >
      <Band>
        <div className="grid items-start gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          <div>
            <Head eyebrow="Skills" title="What you will learn." />
            <ul className="mt-8 divide-y border-y">
              {item.skills.map((skill) => (
                <li
                  key={skill}
                  className="flex items-center gap-4 py-5 font-display text-xl text-ink"
                >
                  <IconBadge icon={Check} /> {t(skill)}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <TextLink label="Back to Training" href="/training" />
            </div>
          </div>
          <aside className="rounded-[1.75rem] bg-panel p-7 text-white sm:p-9">
            <dl className="space-y-6">
              {details.map(({ icon: Icon, label, value }) => (
                <div key={label} className="relative ps-9">
                  <dt className="text-sm text-white/60">
                    <Icon
                      aria-hidden
                      className="absolute start-0 top-1 size-5 text-cyan"
                      strokeWidth={1.6}
                    />
                    {t(label)}
                  </dt>
                  <dd className="mt-0.5 text-lg leading-snug">
                    {label === "Fees" ? (
                      <bdi translate="no">{value}</bdi>
                    ) : (
                      t(value!)
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            {item.registration && (
              <p className="mt-8 border-t border-white/15 pt-6 text-white/75">
                {t(item.registration)}
              </p>
            )}
            <div className="mt-6 flex flex-wrap gap-3">
              {call && <ActionLink action={call} tone="white" />}
              {chat && <ActionLink action={chat} tone="outline" />}
            </div>
          </aside>
        </div>
      </Band>
      <div className="pb-14 sm:pb-20">
        <PhotoRibbon
          photos={trainingPhotos.filter(({ src }) => src !== photo.src)}
        />
      </div>
    </PageShell>
  );
}
