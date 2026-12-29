import { createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowUpRight, BriefcaseBusiness } from "lucide-react";

import { getNotices } from "@/api/public";
import {
  ActionLink,
  Band,
  IconBadge,
  TextLink,
  useOfficeActions,
} from "@/components/site/blocks";
import { Flag } from "@/components/site/flag";
import { NoticeDate } from "@/components/site/notice-date";
import { noticeCountry } from "@/lib/notice-picture";
import { PageShell } from "@/components/site/page-shell";
import { Poster } from "@/components/site/poster";
import { useLocalPath, useT } from "@/lib/i18n";
import { usePageData } from "@/lib/page-data";

export async function loadNotice({ params }: { params: { slug: string } }) {
  const item = (await getNotices()).find((notice) => notice.id === params.slug);
  if (!item) throw notFound();
  return { item };
}

export const Route = createFileRoute("/notices_/$slug")({
  loader: loadNotice,
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.item.title} | M Abdullah International`
          : "M Abdullah International",
      },
    ],
  }),
  component: NoticeDetail,
});

export function NoticeDetail() {
  const { item } = usePageData<Awaited<ReturnType<typeof loadNotice>>>();
  const localPath = useLocalPath();
  const t = useT();
  const { call, chat } = useOfficeActions();
  const country = noticeCountry(item);
  return (
    <PageShell title={item.title} eyebrow={item.kind}>
      <Band>
        <div className="grid items-start gap-10 lg:grid-cols-[1.55fr_1fr] lg:gap-16">
          <article>
            <div className="flex items-center gap-5">
              <NoticeDate value={item.publishedOn} />
              {country && (
                <p className="flex items-center gap-2.5 font-semibold text-ink">
                  <Flag country={country} size={24} className="!ring-border" />
                  {t(country)}
                </p>
              )}
            </div>
            <p className="mt-8 whitespace-pre-line text-xl leading-[1.75] text-ink">
              {t(item.body)}
            </p>
            {item.attachmentUrl?.startsWith("https://") && (
              <div className="mt-8 rounded-[1.75rem] bg-secondary p-5 sm:p-7">
                <Poster
                  url={item.attachmentUrl}
                  words={item.words}
                  boxes={item.boxes}
                  label="View original notice"
                />
              </div>
            )}
            <div className="mt-8">
              <TextLink label="Back to Notices" href="/notices" />
            </div>
          </article>
          <aside className="space-y-4">
            {item.relatedJob && (
              <a
                href={localPath("/jobs/" + item.relatedJob.slug)}
                className="group block rounded-[1.5rem] bg-panel p-7 text-white"
              >
                <span className="flex items-start justify-between">
                  <IconBadge icon={BriefcaseBusiness} tone="light" />
                  <ArrowUpRight className="size-6 text-white/50 group-hover:text-cyan" />
                </span>
                <span className="mt-6 block text-white/65">
                  {t("Job circular")}
                </span>
                <span className="mt-1 block font-display text-2xl leading-tight">
                  {t(item.relatedJob.label)}
                </span>
              </a>
            )}
            <div className="rounded-[1.5rem] bg-secondary p-7">
              <p className="font-display text-2xl text-ink">
                {t("Questions about this?")}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                {call && <ActionLink action={call} tone="primary" />}
                {chat && <ActionLink action={chat} tone="quiet" />}
              </div>
            </div>
          </aside>
        </div>
      </Band>
    </PageShell>
  );
}
