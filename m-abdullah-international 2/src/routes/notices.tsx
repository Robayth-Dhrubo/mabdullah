import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CalendarClock,
  GraduationCap,
  Megaphone,
  MessagesSquare,
  Search,
  ShieldAlert,
  Stamp,
  type LucideIcon,
} from "lucide-react";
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
import { mapCountryNames } from "@/lib/destination-map";
import { localePath, useLocale, useLocalPath, useT } from "@/lib/i18n";
import { noticePicture } from "@/lib/notice-picture";
import { usePageData } from "@/lib/page-data";
import { noticesLoader } from "@/lib/page-loaders";
import { useSiteSettings } from "@/lib/use-settings";

export const Route = createFileRoute("/notices")({
  loader: noticesLoader,
  head: () => ({
    meta: [
      { title: "Notice Board | M Abdullah International" },
      {
        name: "description",
        content:
          "Interview announcements, new recruitment and safety warnings for candidates from M Abdullah International.",
      },
    ],
  }),
  component: NoticesPage,
});

const ALL = "All";

const icons: Partial<Record<string, LucideIcon>> = {
  Interview: MessagesSquare,
  "Recruitment update": Megaphone,
  Deadline: CalendarClock,
  Training: GraduationCap,
  Office: Building2,
  "Candidate instruction": ShieldAlert,
  "Procedure change": Stamp,
};
const iconFor = (kind: string) => icons[kind] ?? Megaphone;

/** The country chosen by staff, or the one named in the title. */
export const noticeCountry = (notice: { title: string; country?: string }) =>
  notice.country ??
  ["Bangladesh", ...mapCountryNames].find((name) =>
    new RegExp(`(^|\\W)${name}(\\W|$)`).test(notice.title),
  );

/** Widens the last row, so the board always closes without a gap. */
function noticeSpan(index: number, total: number) {
  const last = total % 3;
  const wide =
    index < total - last
      ? "xl:col-span-2"
      : last === 1
        ? "xl:col-span-6"
        : "xl:col-span-3";
  return total % 2 && index === total - 1 ? wide + " md:col-span-2" : wide;
}

export function NoticesPage() {
  const localPath = useLocalPath();
  const tr = useT();
  const locale = useLocale();
  const number = new Intl.NumberFormat(locale);
  const notices = usePageData<LoaderData>();
  const [kind, setKind] = useState(ALL);
  const { call, chat } = useOfficeActions();
  const { facebook } = useSiteSettings();

  const kinds = useMemo(
    () => [ALL, ...new Set(notices.map((notice) => notice.kind))],
    [notices],
  );
  const [latest, ...older] = notices.filter(
    (notice) => kind === ALL || notice.kind === kind,
  );
  const latestCountry = latest && noticeCountry(latest);
  const LatestIcon = iconFor(latest?.kind ?? "");
  const picture = latest && noticePicture(latest.kind, latestCountry);
  const link = (id: string) =>
    localePath("/notices/" + encodeURIComponent(id), locale);

  return (
    <PageShell
      title="Notice board"
      intro="Interviews, new recruitment and warnings. Check here before you travel or pay."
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
              {kinds.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setKind(option)}
                  aria-pressed={kind === option}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-5 text-sm font-semibold transition-colors ${
                    kind === option
                      ? "border-ink bg-ink text-white"
                      : "bg-white text-ink hover:border-primary/40"
                  }`}
                >
                  {tr(option)}
                  <span
                    className={
                      kind === option
                        ? "text-white/60"
                        : "text-muted-foreground"
                    }
                  >
                    {number.format(
                      option === ALL
                        ? notices.length
                        : notices.filter((notice) => notice.kind === option)
                            .length,
                    )}
                  </span>
                </button>
              ))}
            </div>

            <article className="mt-8 grid overflow-hidden rounded-[2rem] bg-ink text-white lg:grid-cols-[1.5fr_1fr]">
              <div className="p-7 sm:p-10 lg:p-12">
                <p className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                  <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 font-semibold">
                    <LatestIcon aria-hidden className="size-4 text-cyan" />
                    {tr(latest.kind)}
                  </span>
                  {latestCountry && (
                    <span className="inline-flex items-center gap-2 text-white/75">
                      <Flag country={latestCountry} size={22} />
                      {tr(latestCountry)}
                    </span>
                  )}
                  <span className="text-white/75">
                    <LocalDate value={latest.publishedOn} />
                  </span>
                </p>
                <h2 className="mt-6 text-balance text-[clamp(1.75rem,3.2vw,2.75rem)] font-normal leading-[1.15] !text-white">
                  <a className="hover:underline" href={link(latest.id)}>
                    {tr(latest.title)}
                  </a>
                </h2>
                <p className="mt-5 max-w-xl whitespace-pre-line text-lg leading-relaxed text-white/80">
                  {tr(latest.body)}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  {call && <ActionLink action={call} tone="white" />}
                  {chat && <ActionLink action={chat} tone="outline" />}
                </div>
              </div>
              {picture ? (
                <img
                  src={picture}
                  alt=""
                  decoding="async"
                  className="h-full w-full object-cover max-lg:aspect-[16/10]"
                />
              ) : (
                <span
                  aria-hidden
                  className="notice-panel grid min-h-48 place-items-center"
                >
                  <LatestIcon
                    strokeWidth={1}
                    className="size-24 text-cyan lg:size-40"
                  />
                </span>
              )}
            </article>

            {older.length > 0 && (
              <ul className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-6">
                {older.map((notice, i) => {
                  const country = noticeCountry(notice);
                  const Icon = iconFor(notice.kind);
                  return (
                    <li
                      key={notice.id}
                      className={`group relative flex flex-col rounded-[1.5rem] border bg-white p-6 transition-shadow hover:shadow-soft sm:p-7 ${noticeSpan(i, older.length)}`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <NoticeDate value={notice.publishedOn} />
                        <IconBadge icon={Icon} />
                      </div>
                      <p className="mt-6 flex items-center gap-2.5 text-sm font-semibold text-primary">
                        {country && (
                          <Flag
                            country={country}
                            size={22}
                            className="!ring-border"
                          />
                        )}
                        {tr(notice.kind)}
                      </p>
                      <h2 className="mt-2 text-2xl font-normal leading-tight">
                        <a
                          className="after:absolute after:inset-0 after:rounded-[1.5rem] group-hover:text-primary"
                          href={link(notice.id)}
                        >
                          {tr(notice.title)}
                        </a>
                      </h2>
                      <p className="mt-3 line-clamp-3 leading-relaxed text-muted-foreground">
                        {tr(notice.body)}
                      </p>
                      <span className="mt-auto inline-flex items-center gap-2 pt-6 font-semibold text-primary">
                        {tr("Read the notice")}
                        <ArrowRight
                          aria-hidden
                          className="size-4 transition-transform group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1"
                        />
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}
          </>
        )}
      </Band>

      <Band tone="sand">
        <div className="grid gap-4 md:grid-cols-2">
          <a
            href={localPath("/status")}
            className="group flex items-center gap-5 rounded-[1.5rem] bg-white p-6 sm:p-8"
          >
            <IconBadge icon={Search} large />
            <span className="min-w-0 flex-1">
              <span className="block font-display text-2xl leading-tight text-ink">
                {tr("Applied already?")}
              </span>
              <span className="mt-1 block text-muted-foreground">
                {tr("Track your application")}
              </span>
            </span>
            <ArrowUpRight className="size-6 text-primary/50 group-hover:text-primary" />
          </a>
          {facebook && (
            <a
              href={facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-5 rounded-[1.5rem] bg-white p-6 sm:p-8"
            >
              <IconBadge icon={Megaphone} large />
              <span className="min-w-0 flex-1">
                <span className="block font-display text-2xl leading-tight text-ink">
                  {tr("Follow us on Facebook")}
                </span>
                <span className="mt-1 block text-muted-foreground">
                  {tr("News from the office, as it happens")}
                </span>
              </span>
              <ArrowUpRight className="size-6 text-primary/50 group-hover:text-primary" />
            </a>
          )}
        </div>
      </Band>
    </PageShell>
  );
}

/** What the loader hands the page, shared by both languages. */
type LoaderData = Awaited<ReturnType<typeof noticesLoader>>;
