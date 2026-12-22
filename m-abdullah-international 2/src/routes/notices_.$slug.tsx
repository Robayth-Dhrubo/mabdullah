import { createFileRoute, notFound } from "@tanstack/react-router";
import { PageShell } from "@/components/site/page-shell";
import { usePageData } from "@/lib/page-data";
import { localePath, useLocale, useT } from "@/lib/i18n";
import { getNotices } from "@/api/public";

export async function loadNotice({ params }: { params: { slug: string } }) {
  const { notices, sample } = await getNotices();
  const item = notices.find((notice) => notice.id === params.slug);
  if (!item) throw notFound();
  return { item, sample };
}

export const Route = createFileRoute("/notices_/$slug")({
  loader: loadNotice,
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.item.title} — M Abdullah International`
          : "M Abdullah International",
      },
    ],
  }),
  component: NoticeDetail,
});

export function NoticeDetail() {
  const { item, sample } =
    usePageData<Awaited<ReturnType<typeof loadNotice>>>();
  const locale = useLocale();
  const t = useT();
  return (
    <PageShell title={item.title} eyebrow={item.kind}>
      <article className="container-x max-w-3xl space-y-6 py-14 text-ink [&_a]:font-semibold [&_a]:text-primary [&_a]:underline [&_h2]:text-xl [&_dt]:font-semibold [&_ul]:list-inside [&_ul]:list-disc">
        {sample && (
          <p className="rounded-xl bg-secondary p-4">
            {t(
              "This example is for review only. Do not pay or travel in response to it.",
            )}
          </p>
        )}
        <p>
          <bdi>
            {item.publishedOn === "Sample notice"
              ? t(item.publishedOn)
              : item.publishedOn}
          </bdi>{" "}
          · {t(item.country ?? "All destinations")}
        </p>
        <p className="whitespace-pre-line">{t(item.body)}</p>
        {item.relatedJob && (
          <a href={localePath("/jobs/" + item.relatedJob.slug, locale)}>
            {t(item.relatedJob.label)}
          </a>
        )}
        {item.attachmentUrl?.startsWith("https://") && (
          <a
            className="block"
            href={item.attachmentUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("View original notice")}
          </a>
        )}
        <p>
          <a href={localePath("/notices", locale)}>
            {t("Back to " + "Notices")}
          </a>
        </p>
      </article>
    </PageShell>
  );
}
