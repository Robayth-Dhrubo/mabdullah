import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Plane, Quote, Stamp } from "lucide-react";

import onTheRoad from "@/assets/company/laos-on-the-road.jpg";
import {
  Band,
  Head,
  PageClosing,
  useOfficeActions,
} from "@/components/site/blocks";
import { Flag } from "@/components/site/flag";
import { LocalDate } from "@/components/site/local-date";
import { PageShell } from "@/components/site/page-shell";
import {
  countedSince,
  departures,
  peopleTo,
  placedCandidate,
  siteTeam,
} from "@/lib/company-life";
import { localePath, useLocale, useT } from "@/lib/i18n";
import { usePageData } from "@/lib/page-data";
import { success_storiesLoader } from "@/lib/page-loaders";

export const Route = createFileRoute("/success-stories")({
  loader: success_storiesLoader,
  head: () => ({
    meta: [
      { title: "Success Stories | M Abdullah International" },
      {
        name: "description",
        content:
          "Workers who left for Saudi Arabia, Laos and Vietnam through M Abdullah International, with dates and photographs.",
      },
    ],
  }),
  component: StoriesPage,
});

export function StoriesPage() {
  const tr = useT();
  const locale = useLocale();
  const number = new Intl.NumberFormat(locale);
  const stories = usePageData<LoaderData>();
  const { call } = useOfficeActions();

  return (
    <PageShell
      eyebrow="Success stories"
      title="From our office"
      accent="to the job site."
      intro="Real workers and real departures, with the date on every one."
      image={onTheRoad}
      imageAlt="Workers sharing a meal on the road in Laos"
      whole="aspect-[3/2]"
      facts={[
        { label: "Workers to Laos", value: number.format(peopleTo("Laos")) },
        {
          label: "Workers to Saudi Arabia",
          value: number.format(peopleTo("Saudi Arabia")),
        },
        {
          label: "Cleared for Vietnam",
          value: number.format(peopleTo("Vietnam")),
        },
        { label: "Counted since", value: tr(countedSince) },
      ]}
    >
      <Band>
        <article className="grid overflow-hidden rounded-[2rem] bg-panel text-white lg:grid-cols-[1.25fr_1fr]">
          <img
            src={placedCandidate.photo}
            alt=""
            width={1110}
            height={712}
            decoding="async"
            className="aspect-[4/3] h-full w-full object-cover object-[45%_50%]"
          />
          <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
            <p className="flex items-center gap-3 font-semibold text-cyan">
              <Flag country={placedCandidate.country} size={32} />
              {tr(placedCandidate.country)}
            </p>
            <h2
              translate="no"
              className="mt-5 text-[clamp(2rem,4vw,3.25rem)] font-normal leading-[1.08] !text-white"
            >
              {placedCandidate.name}
            </h2>
            <p className="mt-5 inline-flex items-center gap-2.5 self-start rounded-full bg-white/10 px-5 py-2.5 font-semibold">
              <Stamp aria-hidden className="size-4 text-cyan" />
              {tr(placedCandidate.visa)}
            </p>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/75">
              {tr(placedCandidate.body)}
            </p>
          </div>
        </article>
      </Band>

      <Band tone="sand">
        <Head
          eyebrow="Departures"
          center
          title="Who left,"
          accent="and when."
        />
        <ol className="mt-10 grid gap-4 md:grid-cols-2">
          {departures.map((departure) => (
            <li
              key={departure.title}
              className="flex flex-col overflow-hidden rounded-[1.75rem] bg-card"
            >
              {departure.photo ? (
                <img
                  src={departure.photo}
                  alt={tr(departure.alt ?? "")}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover object-[50%_25%]"
                />
              ) : (
                <div className="page-intro relative isolate flex aspect-[16/10] flex-col justify-between overflow-hidden bg-panel p-6 text-white sm:p-8">
                  <Plane
                    aria-hidden
                    className="size-9 text-cyan"
                    strokeWidth={1.4}
                  />
                  <p className="font-display text-[clamp(5rem,11vw,9rem)] leading-[0.8]">
                    {number.format(departure.people)}
                  </p>
                </div>
              )}
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                  <Flag
                    country={departure.country}
                    size={26}
                    className="!ring-border"
                  />
                  <span className="font-semibold text-primary">
                    {tr(departure.country)}
                  </span>
                  <span className="text-muted-foreground">
                    <LocalDate value={departure.date} />
                  </span>
                </p>
                <h3 className="mt-4 text-2xl font-normal leading-tight">
                  {tr(departure.title)}
                </h3>
                <p className="mt-2 text-lg leading-relaxed text-muted-foreground">
                  {tr(departure.body)}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <article className="mt-4 overflow-hidden rounded-[1.75rem] bg-card">
          <img
            src={siteTeam.photo}
            alt={tr(siteTeam.alt)}
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full object-cover object-[45%_50%] sm:aspect-[5/2]"
          />
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 p-6 sm:p-8">
            <Flag
              country={siteTeam.country}
              size={36}
              className="!ring-border"
            />
            <div className="min-w-0 flex-1 basis-56">
              <h3 className="text-2xl font-normal leading-tight">
                {tr(siteTeam.title)}
              </h3>
              <p className="mt-1 text-lg text-muted-foreground">
                {tr(siteTeam.body)}
              </p>
            </div>
          </div>
        </article>
      </Band>

      {stories.length > 0 && (
        <Band>
          <Head
            eyebrow="Their words"
            center
            title="In their"
            accent="own words."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {stories.map((story) => (
              <article
                key={story.id}
                className="group relative flex flex-col rounded-[1.75rem] bg-secondary p-7 sm:p-9"
              >
                <Quote
                  aria-hidden
                  className="size-9 text-primary/40"
                  strokeWidth={1.4}
                />
                <p className="mt-5 line-clamp-6 font-display text-xl leading-relaxed text-ink">
                  {tr(story.story)}
                </p>
                <div className="mt-auto flex items-center gap-3 pt-7">
                  <Flag
                    country={story.country}
                    size={32}
                    className="!ring-border"
                  />
                  <div className="min-w-0 flex-1">
                    <a
                      className="font-semibold text-ink after:absolute after:inset-0 after:rounded-[1.75rem] group-hover:underline"
                      href={localePath(
                        "/success-stories/" + encodeURIComponent(story.id),
                        locale,
                      )}
                    >
                      {story.name}
                    </a>
                    <p className="text-sm text-muted-foreground">
                      {tr(story.occupation)} · {tr(story.country)}
                    </p>
                  </div>
                  <ArrowUpRight
                    aria-hidden
                    className="size-5 text-primary/50 group-hover:text-primary"
                  />
                </div>
              </article>
            ))}
          </div>
        </Band>
      )}

      <PageClosing
        title="Start"
        accent="where they started."
        actions={[
          { label: "Browse job circulars", href: "/jobs" },
          { label: "Submit your CV", href: "/apply" },
          call,
        ]}
      />
    </PageShell>
  );
}

/** What the loader hands the page, shared by both languages. */
type LoaderData = Awaited<ReturnType<typeof success_storiesLoader>>;
