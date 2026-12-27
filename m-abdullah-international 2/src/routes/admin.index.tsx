import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarClock,
  ChevronRight,
  Columns3,
  Inbox,
  Users,
} from "lucide-react";
import { useState } from "react";
import { adminGetDesk, getStats } from "@/api/admin";
import {
  adminItems,
  AdminPage,
  EmptyState,
  Panel,
} from "@/components/admin/shell";
import { allows, areaInfo } from "@/lib/access";
import { officeDay, officeLabel } from "@/lib/recruitment";
import { useSiteSettings } from "@/lib/use-settings";

export const Route = createFileRoute("/admin/")({
  loader: async () => {
    const [desk, stats] = await Promise.all([adminGetDesk(), getStats()]);
    return { desk, stats };
  },
  component: Today,
});

function Today() {
  const { desk, stats } = Route.useLoaderData();
  const staff = Route.useRouteContext().session.staff!;
  const { intakeEnabled } = useSiteSettings();
  const [day, setDay] = useState(desk.today);
  const week = Array.from({ length: 7 }, (_, i) =>
    officeDay(i, Date.parse(desk.today)),
  );
  const upcoming = desk.events.filter((e) => e.day === day);
  const overdue = desk.events.filter((e) => e.day < desk.today);
  const attention = [
    {
      label: "New applications",
      value: desk.received,
      area: "applications",
      to: "/admin/applications",
      icon: Users,
      search: { stage: "received" },
    },
    {
      label: "Unanswered enquiries",
      value: desk.pending,
      area: "enquiries",
      to: "/admin/enquiries",
      icon: Inbox,
      search: {},
    },
    {
      label: "Circulars closing within three days",
      value: desk.closing,
      area: "jobs",
      to: "/admin/jobs",
      icon: CalendarClock,
      search: { closing: true },
    },
  ] as const;
  const waiting = attention.filter((item) => allows(staff, item.area));
  const website = adminItems.filter(
    (i) =>
      i.area &&
      allows(staff, i.area) &&
      (areaInfo[i.area].group === "Website" ||
        i.area === "jobs" ||
        i.area === "destinations"),
  );
  const counts: Record<string, string> = {
    jobs: stats.openJobs + " open",
    notices: stats.liveNotices + " live",
    stories: stats.unpublishedStories + " unpublished",
  };
  const schedule = allows(staff, "applications") || allows(staff, "jobs");
  const events = (items: typeof upcoming) => (
    <ul className="divide-y">
      {items.map((e) => (
        <li key={e.type + e.id}>
          <Link
            to={e.type === "job" ? "/admin/jobs" : "/admin/applications"}
            search={e.type === "job" ? { job: e.id } : { candidate: e.id }}
            className="flex items-center gap-3 py-3 hover:text-primary"
          >
            <span className="shrink-0 text-sm font-bold tabular-nums">
              {e.day === day ? e.time : officeLabel(e.day)}
            </span>
            <span className="min-w-0 flex-1 border-s-2 border-primary/40 ps-3 text-sm">
              <strong className="block">{e.name}</strong>
              <span className="text-xs text-muted-foreground">
                {e.description}
                {e.day !== day && " · " + e.time}
              </span>
            </span>
            <ChevronRight aria-hidden className="size-4 shrink-0" />
          </Link>
        </li>
      ))}
    </ul>
  );
  return (
    <AdminPage
      title="Today"
      intro={
        officeLabel(desk.today, {
          weekday: "long",
          day: "numeric",
          month: "long",
        }) + " · Dhaka office"
      }
      action={
        desk.next ? (
          <Link
            to="/admin/applications"
            search={{ candidate: desk.next, stage: "received" }}
            className="inline-flex min-h-11 items-center gap-3 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white"
          >
            {allows(staff, "applications", "edit")
              ? "Review next application"
              : "View next application"}
            <ArrowRight className="size-4" />
          </Link>
        ) : undefined
      }
    >
      {!intakeEnabled && (
        <p
          role="status"
          className="mb-5 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950"
        >
          <strong>Online forms are closed.</strong> Visitors cannot apply or
          send enquiries.{" "}
          {staff.administrator ? (
            <Link className="font-bold underline" to="/admin/settings">
              Review intake settings
            </Link>
          ) : (
            "An administrator can reopen them."
          )}
        </p>
      )}
      <div
        className={
          schedule
            ? "grid items-start gap-5 min-[930px]:grid-cols-[1.35fr_minmax(19rem,1fr)]"
            : "space-y-5"
        }
      >
        <div
          className={
            schedule
              ? "contents min-[930px]:grid min-w-0 gap-5"
              : "grid min-w-0 gap-5"
          }
        >
          {!!waiting.length && (
            <Panel>
              <div className="flex flex-wrap items-center justify-between gap-x-2 border-b px-4 py-3 sm:px-5">
                <h2 className="font-display text-xl font-semibold">
                  Needs attention
                </h2>
                {allows(staff, "applications") && (
                  <Link
                    to="/admin/applications"
                    search={{ view: "pipeline" }}
                    className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-primary"
                  >
                    <Columns3 className="size-4" />
                    Pipeline
                  </Link>
                )}
              </div>
              <ul className="divide-y">
                {waiting.map(({ label, value, icon: Icon, to, search }) => (
                  <li key={to}>
                    <Link
                      to={to}
                      search={search}
                      className="flex items-center gap-3 px-4 py-5 text-sm hover:bg-secondary/50 sm:px-5"
                    >
                      <Icon
                        aria-hidden
                        className="size-5 shrink-0 text-primary"
                      />
                      <span className="min-w-0 flex-1 font-semibold">
                        {label}
                      </span>
                      <strong
                        className={
                          "text-xl tabular-nums " +
                          (value ? "text-ink" : "text-muted-foreground")
                        }
                      >
                        {value}
                      </strong>
                      <ChevronRight aria-hidden className="size-4 shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            </Panel>
          )}
          {!!website.length && (
            <Panel>
              <div className="border-b px-4 py-4 sm:px-5">
                <h2 className="font-display text-xl font-semibold">
                  Manage website
                </h2>
                <p className="mt-1 text-xs text-muted-foreground">
                  Choose what to update on the public site.
                </p>
              </div>
              <ul className="grid gap-x-5 px-4 py-2 sm:grid-cols-2 sm:px-5">
                {website.map(({ area, to, icon: Icon, label }) => (
                  <li key={to}>
                    <Link
                      to={to as "/admin"}
                      className="flex min-h-14 items-center gap-2.5 py-2 text-sm hover:text-primary"
                    >
                      <Icon
                        className="size-[1.1rem] shrink-0 text-primary"
                        aria-hidden
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold">{label}</span>
                        <span className="text-xs text-muted-foreground">
                          {allows(staff, area!, "edit")
                            ? counts[area!]
                            : "View only"}
                        </span>
                      </span>
                      <ArrowUpRight
                        aria-hidden
                        className="size-4 shrink-0 text-muted-foreground"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </Panel>
          )}
          {!waiting.length && !website.length && (
            <EmptyState
              title="Staff access"
              body={
                staff.access.staff || staff.access.audit
                  ? "Open Administration to manage staff or check the audit history."
                  : "Ask an administrator to assign your work areas."
              }
            />
          )}
        </div>
        {schedule && (
          <aside className="min-w-0 row-start-2 min-[930px]:row-start-1 min-[930px]:col-start-2">
            <Panel>
              <div className="p-4 sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-xl font-semibold">Agenda</h2>
                  <span className="text-xs text-muted-foreground">
                    Dhaka time
                  </span>
                </div>
                <div
                  className="my-4 grid grid-cols-7 gap-0.5"
                  role="group"
                  aria-label="Next seven days"
                >
                  {week.map((d) => (
                    <button
                      type="button"
                      key={d}
                      onClick={() => setDay(d)}
                      aria-pressed={day === d}
                      aria-label={officeLabel(d, {
                        weekday: "long",
                        month: "long",
                        day: "numeric",
                      })}
                      className={
                        "grid min-h-16 place-items-center rounded-lg py-1 text-xs " +
                        (d === day
                          ? "bg-primary text-white"
                          : "hover:bg-secondary")
                      }
                    >
                      {officeLabel(d, { weekday: "short" })}
                      <strong className="text-base tabular-nums">
                        {Number(d.slice(-2))}
                      </strong>
                      <span
                        aria-hidden
                        className={
                          "size-1.5 rounded-full " +
                          (desk.events.some((e) => e.day === d)
                            ? "bg-current"
                            : "")
                        }
                      />
                    </button>
                  ))}
                </div>
                <label className="flex flex-wrap items-center justify-between gap-2 border-y py-2 text-sm font-semibold">
                  {day === desk.today ? "Today" : "Agenda date"}
                  <input
                    type="date"
                    aria-label="Agenda date"
                    className="min-h-11 rounded-lg border px-2 text-sm font-medium"
                    value={day}
                    onChange={(e) => {
                      if (e.target.value) setDay(e.target.value);
                    }}
                  />
                </label>
                {upcoming.length ? (
                  events(upcoming)
                ) : (
                  <p className="py-5 text-sm text-muted-foreground">
                    No appointments or deadlines on this day.
                  </p>
                )}
                {!!overdue.length && (
                  <details className="border-t text-sm">
                    <summary className="py-4 font-bold text-amber-900">
                      Past follow-ups ({overdue.length})
                    </summary>
                    {events(overdue)}
                  </details>
                )}
                {allows(staff, "applications", "edit") && (
                  <Link
                    to="/admin/applications"
                    className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-primary"
                  >
                    Schedule from an application{" "}
                    <ArrowRight className="size-4" />
                  </Link>
                )}
              </div>
            </Panel>
          </aside>
        )}
      </div>
    </AdminPage>
  );
}
