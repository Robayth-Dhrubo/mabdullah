import { createFileRoute, notFound } from "@tanstack/react-router";
import { PageShell } from "@/components/site/page-shell";
import { usePageData } from "@/lib/page-data";
import { localePath, useLocale, useT } from "@/lib/i18n";
import { getCourses } from "@/api/public";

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
          ? `${loaderData.title} — M Abdullah International`
          : "M Abdullah International",
      },
    ],
  }),
  component: CourseDetail,
});

export function CourseDetail() {
  const item = usePageData<Awaited<ReturnType<typeof loadCourse>>>();
  const locale = useLocale();
  const t = useT();
  return (
    <PageShell title={item.title} eyebrow={"Training"}>
      <article className="container-x max-w-3xl space-y-6 py-14 text-ink [&_a]:font-semibold [&_a]:text-primary [&_a]:underline [&_h2]:text-xl [&_dt]:font-semibold [&_ul]:list-inside [&_ul]:list-disc">
        <p>{t(item.description)}</p>
        <ul>
          {item.skills.map((skill) => (
            <li key={skill}>{t(skill)}</li>
          ))}
        </ul>
        <dl>
          {[
            ["Eligibility", item.eligibility],
            ["Duration", item.duration],
            ["Location", item.location],
            ["Schedule", item.schedule],
            ["Next intake", item.nextIntake],
            ["Fees", item.fees],
            ["Certificate", item.certificate],
          ].map(
            ([label, value]) =>
              value && (
                <div key={label}>
                  <dt>{t(label!)}</dt>
                  <dd>
                    {label === "Fees" || label === "Next intake" ? (
                      <bdi translate="no">{value}</bdi>
                    ) : (
                      t(value)
                    )}
                  </dd>
                </div>
              ),
          )}
        </dl>
        {item.registration && <p>{t(item.registration)}</p>}
        <a href={localePath("/contact", locale)}>
          {t("Contact the training office")}
        </a>
        <p>
          <a href={localePath("/training", locale)}>
            {t("Back to " + "Training")}
          </a>
        </p>
      </article>
    </PageShell>
  );
}
