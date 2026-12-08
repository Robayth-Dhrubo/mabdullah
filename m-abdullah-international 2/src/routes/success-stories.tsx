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
  const locale = useLocale();
  const storyFields = useLocalized(rawStoryFields);
  const successStories = usePageData<LoaderData>();

  return (
    <PageShell
      breadcrumb="Home / Success stories"
      eyebrow="Success stories"
      title="Real people, or nobody at all."
      intro="We publish a candidate's story only when that candidate has told it and agreed to it being shown. We do not invent testimonials, and we do not use a stranger's photograph."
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
                  {story.story}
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
                      {story.occupation} · {story.country}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Section>
      ) : (
        <Section>
          <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <SectionHead
                eyebrow="Nothing published yet"
                title="This page is waiting on the people in it."
                intro="The company is collecting stories from candidates who have gone abroad through us. Each one goes up only once that person has given written permission for their name, words and photograph to be used."
              />
              <div className="mt-8">
                <NoteBand>
                  An empty page is better than a fabricated one. A candidate
                  deciding who to trust with their savings deserves accounts
                  they can verify, not stock photographs with invented quotes
                  under them.
                </NoteBand>
              </div>
              <a
                href="/contact"
                className="mt-8 inline-flex items-center gap-2 font-semibold text-primary hover:underline"
              >
                Went abroad through us? Tell us your story{" "}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            <div className="rounded-2xl border bg-card p-8">
              <p className="eyebrow text-muted-foreground">
                Each published story will carry
              </p>
              <ul className="mt-5 space-y-3">
                {storyFields.map((field) => (
                  <li
                    key={field}
                    className="flex items-start gap-2.5 text-sm text-ink"
                  >
                    <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" />
                    {field}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>
      )}
    </PageShell>
  );
}

/** What the loader hands the page, shared by both languages. */
type LoaderData = Awaited<ReturnType<typeof success_storiesLoader>>;
