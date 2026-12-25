import { createFileRoute } from "@tanstack/react-router";
import {
  BriefcaseBusiness,
  GraduationCap,
  Quote,
  Route as RouteIcon,
  ArrowUpRight,
} from "lucide-react";

import departure from "@/assets/departure-hall.jpg";
import workforce from "@/assets/hero-workforce-v2.jpg";
import { Band, Head, IconBadge, PageClosing } from "@/components/site/blocks";
import { Flag } from "@/components/site/flag";
import { PageShell } from "@/components/site/page-shell";
import { localePath, useLocale, useLocalPath, useT } from "@/lib/i18n";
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
          "Genuine, consented accounts from candidates who trained and went to work abroad through M Abdullah International.",
      },
    ],
  }),
  component: StoriesPage,
});

const starts = [
  { icon: BriefcaseBusiness, title: "Find a job", href: "/jobs" },
  { icon: GraduationCap, title: "Learn a trade", href: "/training" },
  { icon: RouteIcon, title: "See the seven steps", href: "/process" },
];

export function StoriesPage() {
  const localPath = useLocalPath();
  const tr = useT();
  const locale = useLocale();
  const stories = usePageData<LoaderData>();

  return (
    <PageShell
      eyebrow="Success stories"
      title={stories.length ? "In their own words." : "Your story starts here."}
      intro="We publish a story only with that person's written permission."
      image={departure}
      imagePosition="65% 60%"
    >
      {stories.length > 0 && (
        <Band>
          <div className="grid gap-4 md:grid-cols-2">
            {stories.map((story) => (
              <article
                key={story.id}
                className="flex flex-col rounded-[1.75rem] bg-secondary p-7 sm:p-9"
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
                  <div>
                    <a
                      className="font-semibold text-ink hover:underline"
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
                </div>
              </article>
            ))}
          </div>
        </Band>
      )}
      <Band tone="sand">
        <Head eyebrow="Take the first step" title="Three ways to begin." />
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {starts.map(({ icon, title, href }) => (
            <li key={href}>
              <a
                href={localPath(href)}
                className="group flex min-h-36 flex-col md:min-h-52 justify-between rounded-[1.5rem] bg-white p-6 transition-shadow hover:shadow-soft sm:p-7"
              >
                <span className="flex items-start justify-between">
                  <IconBadge icon={icon} large />
                  <ArrowUpRight className="size-6 text-primary/50 group-hover:text-primary" />
                </span>
                <span className="font-display text-2xl text-ink">
                  {tr(title)}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Band>
      <PageClosing
        eyebrow="Worked abroad through us?"
        title="Tell us how it went."
        image={workforce}
        actions={[{ label: "Contact the office", href: "/contact" }]}
      />
    </PageShell>
  );
}

/** What the loader hands the page, shared by both languages. */
type LoaderData = Awaited<ReturnType<typeof success_storiesLoader>>;
