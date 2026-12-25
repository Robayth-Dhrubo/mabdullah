import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Bell, Search } from "lucide-react";
import { useMemo, useState } from "react";

import {
  ActionLink,
  Band,
  IconBadge,
  useOfficeActions,
} from "@/components/site/blocks";
import { EmptySection } from "@/components/site/empty-section";
import { Flag } from "@/components/site/flag";
import { LocalDate } from "@/components/site/local-date";
import { NoticeDate } from "@/components/site/notice-date";
import { PageShell } from "@/components/site/page-shell";
import { localePath, useLocale, useLocalPath, useT } from "@/lib/i18n";
import { usePageData } from "@/lib/page-data";
import { noticesLoader } from "@/lib/page-loaders";

export const Route = createFileRoute("/notices")({
  loader: noticesLoader,
  head: () => ({
    meta: [
      { title: "Important Notices | M Abdullah International" },
      {
        name: "description",
        content:
          "Interview announcements, deadline reminders, training intakes and candidate instructions from M Abdullah International.",
      },
    ],
  }),
  component: NoticesPage,
});

const ALL = "All";

export function NoticesPage() {
  const localPath = useLocalPath();
  const tr = useT();
  const locale = useLocale();
  const notices = usePageData<LoaderData>();
  const [kind, setKind] = useState(ALL);
  const { call } = useOfficeActions();

  const kindsInUse = useMemo(
    () => [...new Set(notices.map((notice) => notice.kind))],
    [notices],
  );
  const [latest, ...older] = notices.filter(
    (notice) => kind === ALL || notice.kind === kind,
  );
  const link = (id: string) =>
    localePath("/notices/" + encodeURIComponent(id), locale);

  return (
    <PageShell
      eyebrow="Notices"
      title="Announcements worth acting on."
      intro="Interviews, closing dates and intakes. Check here before you travel."
    >
      <Band>
        {!latest ? (
          <EmptySection
            title="No current notices"
            body="For interview dates or changes to a circular, contact the office before travelling."
          />
        ) : (
          <>
            <div className="flex flex-wrap gap-2">
              {[ALL, ...kindsInUse].map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setKind(option)}
                  aria-pressed={kind === option}
                  className={`min-h-11 rounded-full border px-5 text-sm font-semibold transition-colors ${
                    kind === option
                      ? "border-ink bg-ink text-white"
                      : "bg-white text-ink hover:border-primary/40"
                  }`}
                >
                  {tr(option)}
                </button>
              ))}
            </div>

            <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1.55fr_1fr] lg:gap-12">
              <div>
                <article className="relative rounded-[1.75rem] bg-ink p-7 text-white sm:p-10">
                  <div className="flex flex-wrap items-center gap-3 text-sm">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 font-semibold">
                      <Bell aria-hidden className="size-4 text-cyan" />
                      {tr(latest.kind)}
                    </span>
                    {latest.country && (
                      <span className="inline-flex items-center gap-2 text-white/75">
                        <Flag country={latest.country} size={20} />
                        {tr(latest.country)}
                      </span>
                    )}
                    <span className="text-white/75">
                      <LocalDate value={latest.publishedOn} />
                    </span>
                  </div>
                  <h2 className="mt-6 text-balance text-[clamp(1.75rem,3vw,2.6rem)] font-normal leading-[1.15] !text-white">
                    <a
                      className="after:absolute after:inset-0 after:rounded-[1.75rem] hover:underline"
                      href={link(latest.id)}
                    >
                      {tr(latest.title)}
                    </a>
                  </h2>
                  <p className="mt-4 line-clamp-3 max-w-xl text-lg leading-relaxed text-white/75">
                    {tr(latest.body)}
                  </p>
                  <span className="mt-7 inline-flex items-center gap-2 font-semibold text-cyan">
                    {tr("Read the notice")} <ArrowRight className="size-4" />
                  </span>
                </article>

                <ul className="mt-4">
                  {older.map((notice) => (
                    <li
                      key={notice.id}
                      className="group relative flex items-center gap-5 border-b py-6"
                    >
                      <NoticeDate value={notice.publishedOn} />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-primary">
                          {tr(notice.kind)}
                        </p>
                        <h2 className="mt-1 text-xl font-normal leading-snug">
                          <a
                            className="after:absolute after:inset-0 group-hover:text-primary"
                            href={link(notice.id)}
                          >
                            {tr(notice.title)}
                          </a>
                        </h2>
                      </div>
                      <ArrowRight
                        aria-hidden
                        className="size-5 shrink-0 text-primary/50 group-hover:text-primary"
                      />
                    </li>
                  ))}
                </ul>
              </div>

              <aside className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                <a
                  href={localPath("/status")}
                  className="group rounded-[1.5rem] bg-secondary p-7"
                >
                  <span className="flex items-start justify-between">
                    <IconBadge icon={Search} />
                    <ArrowUpRight className="size-6 text-primary/50 group-hover:text-primary" />
                  </span>
                  <span className="mt-6 block font-display text-2xl text-ink">
                    {tr("Applied already?")}
                  </span>
                  <span className="mt-2 block text-muted-foreground">
                    {tr("Track your application")}
                  </span>
                </a>
                <div className="rounded-[1.5rem] border p-7">
                  <p className="font-display text-2xl text-ink">
                    {tr("Coming from outside Dhaka?")}
                  </p>
                  <p className="mb-5 mt-2 text-muted-foreground">
                    {tr("Call before you travel.")}
                  </p>
                  {call && <ActionLink action={call} tone="primary" />}
                </div>
              </aside>
            </div>
          </>
        )}
      </Band>
    </PageShell>
  );
}

/** What the loader hands the page, shared by both languages. */
type LoaderData = Awaited<ReturnType<typeof noticesLoader>>;
