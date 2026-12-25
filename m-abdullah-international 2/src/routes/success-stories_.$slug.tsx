import { createFileRoute, notFound } from "@tanstack/react-router";
import { Quote } from "lucide-react";

import { Band, TextLink } from "@/components/site/blocks";
import { Flag } from "@/components/site/flag";
import { PageShell } from "@/components/site/page-shell";
import { usePageData } from "@/lib/page-data";
import { useT } from "@/lib/i18n";
import { getStories } from "@/api/public";

export async function loadStory({ params }: { params: { slug: string } }) {
  const item = (await getStories()).find((story) => story.id === params.slug);
  if (!item) throw notFound();
  return item;
}

export const Route = createFileRoute("/success-stories_/$slug")({
  loader: loadStory,
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.name} — M Abdullah International`
          : "M Abdullah International",
      },
    ],
  }),
  component: StoryDetail,
});

export function StoryDetail() {
  const item = usePageData<Awaited<ReturnType<typeof loadStory>>>();
  const t = useT();
  return (
    <PageShell
      translateTitle={false}
      title={item.name}
      eyebrow={"Success stories"}
    >
      <Band>
        <article className="mx-auto max-w-3xl">
          <p className="flex items-center gap-3 text-lg font-semibold text-ink">
            <Flag country={item.country} size={24} className="!ring-border" />
            {t(item.occupation)} · {t(item.country)}
          </p>
          <Quote
            aria-hidden
            className="mt-10 size-12 text-primary/25 rtl:-scale-x-100"
          />
          <p className="mt-4 whitespace-pre-line text-xl leading-[1.75] text-ink sm:text-2xl sm:leading-[1.65]">
            {t(item.story)}
          </p>
          {item.mediaUrl?.startsWith("https://") && (
            <a
              href={item.mediaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-12 items-center rounded-full border px-6 font-semibold text-primary hover:border-primary"
            >
              {t("View photo or video")}
            </a>
          )}
          <div className="mt-8">
            <TextLink label="Back to Success Stories" href="/success-stories" />
          </div>
        </article>
      </Band>
    </PageShell>
  );
}
