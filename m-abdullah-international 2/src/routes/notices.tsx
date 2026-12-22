import { useT as useTranslate, useLocalPath } from "@/lib/i18n";
import { EmptySection } from "@/components/site/empty-section";
import { localePath, useLocale } from "@/lib/i18n";
import { noticesLoader } from "@/lib/page-loaders";
import { usePageData } from "@/lib/page-data";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useMemo, useState } from "react";

import { Flag } from "@/components/site/flag";
import { PageShell } from "@/components/site/page-shell";
import { NoteBand, Section } from "@/components/site/section";
import { getNotices } from "@/api/public";

export const Route = createFileRoute("/notices")({
  loader: noticesLoader,
  head: () => ({
    meta: [
      { title: "Important Notices — M Abdullah International" },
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
  const tr = useTranslate();
  const locale = useLocale();
  const { notices, sample: noticesAreSample } = usePageData<LoaderData>();
  const [kind, setKind] = useState(ALL);

  const kindsInUse = useMemo(
    () => [...new Set(notices.map((notice) => notice.kind))],
    [notices],
  );
  const filtered = notices.filter(
    (notice) => kind === ALL || notice.kind === kind,
  );

  return (
    <PageShell
      breadcrumb="Home / Notices"
      eyebrow="Notices"
      title="Announcements worth acting on."
      intro="Interview calls, closing dates, training intakes and anything we need every candidate to know. Check here before you travel to the office."
    >
      <Section>
        {!notices.length ? (
          <EmptySection
            title="No current notices"
            body="For interview dates or changes to a circular, contact the office before travelling."
          />
        ) : (
          <>
            {noticesAreSample ? (
              <div className="mb-10">
                <NoteBand tone="sample">
                  {tr(
                    "Sample notices, shown so the page can be reviewed. Real announcements replace them once the company begins publishing.",
                  )}
                </NoteBand>
              </div>
            ) : null}

            <div className="flex flex-wrap gap-2 border-b pb-8">
              {[ALL, ...kindsInUse].map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setKind(option)}
                  aria-pressed={kind === option}
                  className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                    kind === option
                      ? "border-primary bg-primary text-primary-foreground"
                      : "bg-card text-ink hover:border-primary/40"
                  }`}
                >
                  {tr(option)}
                </button>
              ))}
            </div>

            <div className="mt-10 space-y-5">
              {filtered.map((notice) => (
                <article
                  key={notice.id}
                  className="rounded-2xl border bg-card p-7 md:p-8"
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">
                      {tr(notice.kind)}
                    </span>
                    {notice.country ? (
                      <span className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground">
                        <Flag
                          country={notice.country}
                          size={18}
                          className="!ring-border"
                        />
                        {tr(notice.country)}
                      </span>
                    ) : null}
                    <span className="text-xs text-muted-foreground">
                      <bdi>
                        {notice.publishedOn === "Sample notice"
                          ? tr(notice.publishedOn)
                          : notice.publishedOn}
                      </bdi>
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-xl font-semibold leading-snug text-ink">
                    <a
                      className="hover:underline"
                      href={localePath(
                        "/notices/" + encodeURIComponent(notice.id),
                        locale,
                      )}
                    >
                      {tr(notice.title)}
                    </a>
                  </h2>
                  <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">
                    {tr(notice.body)}
                  </p>
                  {notice.relatedJob ? (
                    <a
                      href={localPath(
                        "/jobs/" + encodeURIComponent(notice.relatedJob.slug),
                      )}
                      className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                    >
                      {tr(notice.relatedJob.label)}{" "}
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : null}
                </article>
              ))}
            </div>
          </>
        )}{" "}
      </Section>

      <Section tone="surface">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-2xl border bg-card px-8 py-7">
          <div>
            <p className="font-display text-xl font-semibold text-ink">
              {tr("Applied already?")}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              {tr(
                "Check where your application stands with the reference number we gave you.",
              )}
            </p>
          </div>
          <a
            href={localPath("/status")}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 font-semibold text-primary-foreground"
          >
            {tr("Check application status")}{" "}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </Section>
    </PageShell>
  );
}

/** What the loader hands the page, shared by both languages. */
type LoaderData = Awaited<ReturnType<typeof noticesLoader>>;
