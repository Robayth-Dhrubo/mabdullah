import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { CalendarClock, Columns3, Inbox, X } from "lucide-react";
import { useContext, useEffect, useRef, useState } from "react";
import { adminGetApplications, adminGetJobs } from "@/api/admin";
import { CandidateReview, Stage } from "@/components/admin/review";
import { SearchContext } from "@/components/admin/access";
import { AdminPage, EmptyState } from "@/components/admin/shell";
import { NativeSelect } from "@/components/ui/native-select";
import { allows } from "@/lib/access";
import { stageLabel, type Application } from "@/lib/domain";
import {
  jobOf,
  matchApplications,
  officeLabel,
  reviewNotes,
  reviewSearch,
  stages,
  titleOf,
  type ReviewSearch,
} from "@/lib/recruitment";

export const Route = createFileRoute("/admin/applications")({
  validateSearch: reviewSearch,
  // Moving through an open queue should not reload every applicant.
  shouldReload: ({ cause }) => cause !== "stay",
  loader: async ({ context }) => {
    const [applications, jobs] = await Promise.all([
      adminGetApplications({ data: {} }),
      context.session.staff && allows(context.session.staff, "jobs")
        ? adminGetJobs()
        : [],
    ]);
    return { applications, jobs };
  },
  component: ApplicationsAdminPage,
});

function Candidate({
  a,
  selected,
  open,
  board = false,
}: {
  a: Application;
  selected: boolean;
  open: () => void;
  board?: boolean;
}) {
  const task = reviewNotes(a.internalNotes).task;
  const initials = a.fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
  return (
    <button
      type="button"
      aria-current={selected ? "true" : undefined}
      onClick={open}
      className={
        "flex w-full min-w-0 items-start gap-3 border-s-[3px] px-3 py-4 text-start text-sm hover:bg-secondary " +
        (selected
          ? "border-s-primary bg-[#e2f4ed]"
          : "border-s-transparent bg-card") +
        (board ? " rounded-lg shadow-sm" : "")
      }
    >
      <span
        aria-hidden
        className={
          "mt-0.5 hidden size-9 shrink-0 place-items-center rounded-full font-bold text-ink min-[375px]:grid " +
          (a.stage === "under_review"
            ? "bg-[#fbefd4]"
            : a.stage === "shortlisted"
              ? "bg-[#e1ecfb]"
              : "bg-[#ccece4]")
        }
      >
        {initials}
      </span>
      <span className="grid min-w-0 flex-1 gap-1">
        <span className="flex min-w-0 flex-wrap items-center justify-between gap-x-2">
          <strong className="font-extrabold">{a.fullName}</strong>
          {!board && (
            <time
              className="text-xs text-muted-foreground"
              dateTime={a.submittedAt}
            >
              {officeLabel(a.submittedAt)}
            </time>
          )}
        </span>
        <span className="block truncate text-[13px]">
          {[titleOf(a), a.country].filter(Boolean).join(" · ")}
        </span>
        <span className="flex flex-wrap items-center justify-between gap-1 text-xs text-muted-foreground">
          {a.reference}
          {!board && <Stage stage={a.stage} />}
        </span>
        {task && (
          <span className="flex items-center gap-1.5 text-xs font-semibold text-primary">
            <CalendarClock className="size-3.5 shrink-0" />
            {task.kind} · {officeLabel(task.day)} · {task.time}
          </span>
        )}
      </span>
    </button>
  );
}

function ApplicationsAdminPage() {
  const { applications, jobs } = Route.useLoaderData();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const router = useRouter();
  const { query, clear } = useContext(SearchContext);
  const [feedback, setFeedback] = useState("");
  const board = search.view === "pipeline";
  const reviewing = !!search.candidate;
  const options = new Map(
    jobs.map((j) => [j.slug, [j.title, j.country].filter(Boolean).join(" · ")]),
  );
  for (const a of applications)
    if (!options.has(jobOf(a)))
      options.set(jobOf(a), a.job?.title || "General registration");
  const countries = Array.from(
    new Set(applications.map((a) => a.country).filter((c): c is string => !!c)),
  ).sort();
  const shown = matchApplications(applications, search, query);
  if (search.stage === "received")
    shown.sort((a, b) => Date.parse(a.submittedAt) - Date.parse(b.submittedAt));
  const index = search.candidate
    ? shown.findIndex((a) => a.id === search.candidate)
    : 0;
  const current = shown[index];
  const job = jobs.find((j) => j.slug === search.job);
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (current && list.current) {
      const item = list.current.querySelector<HTMLElement>(
        '[aria-current="true"]',
      );
      if (item) {
        const box = list.current.getBoundingClientRect(),
          row = item.getBoundingClientRect();
        if (row.bottom > box.bottom || row.top < box.top)
          list.current.scrollTop += row.top - box.top;
      }
    }
  }, [current, reviewing]);
  const change = async (next: ReviewSearch, replace = false) => {
    await navigate({ search: next, replace, resetScroll: false });
  };
  function filters(patch: Record<string, unknown>) {
    setFeedback("");
    void change(reviewSearch({ ...search, candidate: undefined, ...patch }));
  }
  async function open(id?: string, replace = false) {
    await change(reviewSearch({ ...search, candidate: id }), replace);
    if (id) {
      document
        .querySelector<HTMLElement>("[data-review-heading]")
        ?.focus({ preventScroll: true });
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  const controls = (
    <div
      className={
        "grid min-w-0 gap-3 p-3 text-xs font-bold sm:p-4 " +
        (board ? "sm:grid-cols-3" : "grid-cols-1 min-[400px]:grid-cols-2")
      }
    >
      <label className="min-w-0">
        Job
        <NativeSelect
          className="mt-1.5 font-medium"
          value={search.job ?? ""}
          onChange={(e) => filters({ job: e.target.value })}
        >
          <option value="">All jobs</option>
          {Array.from(options, ([slug, label]) => (
            <option key={slug} value={slug}>
              {label}
            </option>
          ))}
          {search.job && !options.has(search.job) && (
            <option value={search.job}>Unavailable job</option>
          )}
        </NativeSelect>
      </label>
      <label className="min-w-0">
        Stage
        <NativeSelect
          className="mt-1.5 font-medium"
          value={search.stage ?? ""}
          onChange={(e) => filters({ stage: e.target.value })}
        >
          <option value="">All stages</option>
          {stages.map((s) => (
            <option key={s} value={s}>
              {stageLabel[s]}
            </option>
          ))}
        </NativeSelect>
      </label>
      {(countries.length > 1 || search.country) && (
        <label className={"min-w-0 " + (board ? "" : "min-[400px]:col-span-2")}>
          Destination
          <NativeSelect
            className="mt-1.5 font-medium"
            value={search.country ?? ""}
            onChange={(e) => filters({ country: e.target.value })}
          >
            <option value="">All destinations</option>
            {countries.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </NativeSelect>
        </label>
      )}
    </div>
  );
  const detail = current ? (
    <CandidateReview
      key={current.id}
      row={current}
      index={index}
      count={shown.length}
      board={board}
      onGo={(i) => {
        setFeedback("");
        void open(shown[i]?.id, true);
      }}
      onBack={() => {
        setFeedback("");
        void open(undefined, true);
      }}
      onSaved={async (action, stage) => {
        const move =
          action !== "save" || !!(search.stage && stage !== search.stage);
        const next = shown[index + 1] ?? shown[index - 1];
        await router.invalidate({ sync: true });
        if (move)
          await open(
            action === "remove" || (board && action === "save")
              ? undefined
              : next?.id,
            true,
          );
        setFeedback(
          action === "remove"
            ? "Application deleted."
            : "Saved " + current.reference + " · " + stageLabel[stage],
        );
      }}
    />
  ) : null;
  return (
    <AdminPage title="Applications" area="applications">
      <div
        className={
          "mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 " +
          (reviewing ? "max-[900px]:hidden" : "")
        }
      >
        <div
          className="inline-flex max-w-full flex-wrap rounded-lg border border-input bg-white p-0.5"
          role="group"
          aria-label="Application view"
        >
          {[
            { label: "Inbox", value: false, Icon: Inbox },
            { label: "Pipeline", value: true, Icon: Columns3 },
          ].map(({ label, value, Icon }) => (
            <button
              type="button"
              key={label}
              aria-pressed={board === value}
              onClick={() => filters({ view: value ? "pipeline" : undefined })}
              className={
                "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-md px-3 text-sm font-bold sm:px-6 " +
                (board === value
                  ? "bg-primary text-white"
                  : "hover:bg-secondary")
              }
            >
              <Icon aria-hidden className="size-4" />
              {label}
              {board === value && " (" + shown.length + ")"}
            </button>
          ))}
        </div>
        {(query || search.stage || search.job || search.country) && (
          <button
            type="button"
            className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-primary"
            onClick={() => {
              clear();
              filters({ job: "", stage: "", country: "" });
            }}
          >
            <X className="size-4" />
            Clear filters{query && " · " + query}
          </button>
        )}
      </div>
      <p
        role="status"
        className="mb-3 text-sm font-semibold text-primary empty:hidden"
      >
        {feedback}
      </p>
      {reviewing && !current ? (
        <div className="rounded-xl border bg-white p-6">
          <p>This application is no longer in the current list.</p>
          <button
            className="min-h-11 font-bold text-primary"
            onClick={() => void open()}
          >
            Back to results
          </button>
        </div>
      ) : board && !reviewing ? (
        <div className="space-y-4">
          {job && (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="font-display text-2xl font-semibold">
                  {job.title}
                </h2>
                <p className="mt-1 text-sm">
                  {job.country} · {job.vacancies} vacancies
                  {job.deadlineDate
                    ? " · Deadline " +
                      officeLabel(job.deadlineDate, {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })
                    : ""}
                </p>
              </div>
              <Link
                className="inline-flex min-h-11 items-center text-sm font-bold text-primary"
                to="/admin/jobs"
                search={{ job: job.slug }}
              >
                View circular
              </Link>
            </div>
          )}
          <div className="rounded-xl border bg-card">{controls}</div>
          {!shown.length ? (
            <NoResults empty={!applications.length} />
          ) : (
            <div className="grid items-start gap-4 sm:grid-cols-2 min-[1250px]:grid-cols-4">
              {stages
                .filter((s) => !search.stage || search.stage === s)
                .map((s) => {
                  const rows = shown.filter((a) => a.stage === s);
                  return (
                    <section
                      key={s}
                      className="min-w-0 rounded-xl border bg-[#edf2f2] p-2"
                    >
                      <h3 className="flex items-center justify-between gap-1 px-1.5 py-3">
                        <Stage stage={s} />
                        <span className="grid min-w-6 place-items-center rounded-md bg-white px-1 py-1 text-xs font-bold tabular-nums">
                          {rows.length}
                        </span>
                      </h3>
                      <div className="grid gap-2 sm:max-h-[55dvh] sm:overflow-y-auto">
                        {rows.map((a) => (
                          <Candidate
                            key={a.id}
                            a={a}
                            selected={false}
                            board
                            open={() => void open(a.id)}
                          />
                        ))}
                      </div>
                    </section>
                  );
                })}
            </div>
          )}
        </div>
      ) : board ? (
        <div className="mx-auto max-w-3xl rounded-xl border bg-card">
          {detail}
        </div>
      ) : (
        <div className="grid min-w-0 items-start rounded-xl border bg-card min-[900px]:grid-cols-[minmax(20rem,38%)_minmax(0,1fr)]">
          <section
            aria-label="Application inbox"
            className={
              "min-w-0 min-[900px]:sticky min-[900px]:top-[4.5rem] lg:top-3 min-[900px]:border-e " +
              (reviewing ? "max-[900px]:hidden" : "")
            }
          >
            {controls}
            <div
              ref={list}
              className="divide-y overflow-y-auto rounded-b-xl border-t min-[900px]:max-h-[calc(100dvh-18rem)] lg:max-h-[calc(100dvh-14rem)] min-[900px]:min-h-44"
            >
              {shown.map((a) => (
                <Candidate
                  key={a.id}
                  a={a}
                  selected={current === a}
                  open={() => {
                    setFeedback("");
                    void open(a.id);
                  }}
                />
              ))}
              {!shown.length && <NoResults empty={!applications.length} />}
            </div>
          </section>
          <div
            className={
              "min-w-0 rounded-xl " + (reviewing ? "" : "max-[900px]:hidden")
            }
          >
            {detail ?? (
              <div className="p-8 text-sm text-muted-foreground">
                Select an application to see its details.
              </div>
            )}
          </div>
        </div>
      )}
    </AdminPage>
  );
}

function NoResults({ empty }: { empty: boolean }) {
  return (
    <EmptyState
      title={empty ? "No applications yet" : "No matching applications"}
      body={
        empty
          ? "Submitted applications will appear here."
          : "Try another name, reference or filter."
      }
    />
  );
}
