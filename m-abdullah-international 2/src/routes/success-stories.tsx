import { useT as useTranslate, useLocalPath } from "@/lib/i18n";
import { EmptySection } from "@/components/site/empty-section";
import { localePath, useLocale, useLocalized } from "@/lib/i18n";
import { success_storiesLoader } from "@/lib/page-loaders";
import { usePageData } from "@/lib/page-data";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Quote } from "lucide-react";

import { Flag } from "@/components/site/flag";
import { PageShell } from "@/components/site/page-shell";
import { NoteBand, Section, SectionHead } from "@/components/site/section";
import { storyFields as rawStoryFields } from "@/lib/media";
import { getStories } from "@/api/public";

export const Route = createFileRoute("/success-stories")({
  loader: success_storiesLoader,
  head: () => ({
    meta: [
      { title: "Success Stories — M Abdullah International" },
      {
        name: "description",
        content:
          "Genuine, consented accounts from candidates who trained and went to work abroad through M Abdullah International.",
      },
    ],
  }),
  component: StoriesPage,
});

export function StoriesPage() {
  const localPath = useLocalPath();
  const tr = useTranslate();
  const locale = useLocale();
  const storyFields = useLocalized(rawStoryFields);
  const successStories = usePageData<LoaderData>();

  return (
    <PageShell
      breadcrumb="Home / Success stories"
      eyebrow="Success stories"
      title="Candidate experiences abroad"
      intro="Personal accounts from candidates who have given permission to share their experiences."
    >
      {successStories.length ? (
        <Section>
          <div className="grid gap-6 md:grid-cols-2">
            {successStories.map((story) => (
              <article
                key={story.name}
                className="rounded-2xl border bg-card p-8"
              >
                <Quote className="h-7 w-7 text-primary/40" strokeWidth={1.5} />
                <p className="mt-4 text-base leading-relaxed text-ink">
                  {tr(story.story)}
                </p>
                <div className="mt-6 flex items-center gap-3 border-t pt-5">
                  <Flag
                    country={story.country}
                    size={28}
                    className="!ring-border"
                  />
                  <div>
                    <p className="font-display text-base font-semibold text-ink">
                      <a
                        className="hover:underline"
                        href={localePath(
                          "/success-stories/" + encodeURIComponent(story.id),
                          locale,
                        )}
                      >
                        {story.name}
                      </a>
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {tr(story.occupation)} · {tr(story.country)}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Section>
      ) : (
        <Section>
          <EmptySection
            title="No published stories yet"
            body="Learn how candidates prepare for interviews, training and departure."
            href={localPath("/process")}
            label="Recruitment process"
          />
        </Section>
      )}{" "}
    </PageShell>
  );
}

/** What the loader hands the page, shared by both languages. */
type LoaderData = Awaited<ReturnType<typeof success_storiesLoader>>;
