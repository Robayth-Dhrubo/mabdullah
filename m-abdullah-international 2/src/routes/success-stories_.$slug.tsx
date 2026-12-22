import { createFileRoute, notFound } from "@tanstack/react-router";
import { PageShell } from "@/components/site/page-shell";
import { usePageData } from "@/lib/page-data";
import { localePath, useLocale, useT } from "@/lib/i18n";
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
  const locale = useLocale();
  const t = useT();
  return (
    <PageShell
      translateTitle={false}
      title={item.name}
      eyebrow={"Success stories"}
    >
      <article className="container-x max-w-3xl space-y-6 py-14 text-ink [&_a]:font-semibold [&_a]:text-primary [&_a]:underline [&_h2]:text-xl [&_dt]:font-semibold [&_ul]:list-inside [&_ul]:list-disc">
        <p>
          {t(item.occupation)} · {t(item.country)}
        </p>
        <p className="whitespace-pre-line">{t(item.story)}</p>
        {item.mediaUrl?.startsWith("https://") && (
          <a href={item.mediaUrl} target="_blank" rel="noopener noreferrer">
            {t("View photo or video")}
          </a>
        )}
        <p>
          <a href={localePath("/success-stories", locale)}>
            {t("Back to " + "Success Stories")}
          </a>
        </p>
      </article>
    </PageShell>
  );
}
