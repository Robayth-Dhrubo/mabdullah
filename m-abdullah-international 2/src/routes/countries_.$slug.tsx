import { createFileRoute, notFound } from "@tanstack/react-router";
import { PageShell } from "@/components/site/page-shell";
import { usePageData } from "@/lib/page-data";
import { localePath, useLocale, useT } from "@/lib/i18n";
import { getDestinations } from "@/api/public";
import { getNotices, getJobs } from "@/api/public";

export async function loadCountry({ params }: { params: { slug: string } }) {
  const country = (await getDestinations()).find((c) => c.slug === params.slug);
  if (!country) throw notFound();
  const [{ jobs, sample }, { notices }] = await Promise.all([
    getJobs({ data: { includeClosed: false } }),
    getNotices(),
  ]);
  return {
    country,
    notices: notices.filter(
      (n) => n.countrySlug === country.slug || n.country === country.name,
    ),
    sample,
    jobs: jobs.filter((job) => job.countrySlug === country.slug),
  };
}

export const Route = createFileRoute("/countries_/$slug")({
  loader: loadCountry,
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.country.name} — M Abdullah International`
          : "M Abdullah International",
      },
    ],
  }),
  component: CountryDetail,
});

export function CountryDetail() {
  const { country, jobs, sample, notices } =
    usePageData<Awaited<ReturnType<typeof loadCountry>>>();
  const locale = useLocale();
  const t = useT();
  return (
    <PageShell title={country.name} eyebrow={country.region}>
      <article className="container-x max-w-3xl space-y-6 py-14 text-ink [&_a]:font-semibold [&_a]:text-primary [&_a]:underline [&_h2]:text-xl [&_dt]:font-semibold [&_ul]:list-inside [&_ul]:list-disc">
        <img
          className="aspect-video w-full rounded-2xl object-cover"
          src={country.img}
          alt={country.name}
        />
        {!country.isTarget && <h2>{t("Trades")}</h2>}
        {country.trades.length > 0 && (
          <p>{country.trades.map(t).join(" · ")}</p>
        )}
        <h2>{t(sample ? "Sample job circulars" : "Open job circulars")}</h2>
        {jobs.length ? (
          <ul>
            {jobs.map((job) => (
              <li key={job.slug}>
                <a href={localePath("/jobs/" + job.slug, locale)}>
                  {t(job.title)}
                </a>
                {!sample && job.salary && (
                  <span dir="ltr" translate="no">
                    {" "}
                    · {job.salary}
                  </span>
                )}
                {!sample && job.deadline && (
                  <span>
                    {" "}
                    · {t("Closing date")}{" "}
                    <bdi translate="no">{job.deadline}</bdi>
                  </span>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p>
            {t(
              sample
                ? "No sample circulars for this destination."
                : "No open circulars for this destination.",
            )}
          </p>
        )}
        {notices.length > 0 && (
          <>
            <h2>{t(sample ? "Sample notices" : "Notices")}</h2>
            <ul>
              {notices.map((n) => (
                <li key={n.id}>
                  <a
                    href={localePath(
                      "/notices/" + encodeURIComponent(n.id),
                      locale,
                    )}
                  >
                    {t(n.title)}
                  </a>
                </li>
              ))}
            </ul>
          </>
        )}
        <p>
          <a href={localePath("/process", locale)}>{t("Process and FAQs")}</a>
          {" · "}
          <a href={localePath("/countries", locale)}>
            {t("Back to " + "Countries")}
          </a>
        </p>
      </article>
    </PageShell>
  );
}
