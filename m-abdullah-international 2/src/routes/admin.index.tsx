import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, CalendarClock, Inbox, Users } from "lucide-react";

import { getStats } from "@/api/admin";
import { adminItems, AdminPage, EmptyState } from "@/components/admin/shell";
import { allows } from "@/lib/access";
import { useSiteSettings } from "@/lib/use-settings";

export const Route = createFileRoute("/admin/")({
  loader: () => getStats(),
  component: OverviewPage,
});

function OverviewPage() {
  const stats = Route.useLoaderData();
  const { session } = Route.useRouteContext();
  const staff = session.staff!;
  const { intakeEnabled } = useSiteSettings();

  const may = ({ to }: { to: string }) => {
    const area = adminItems.find((item) => item.to === to)?.area;
    return Boolean(area && allows(staff, area));
  };
  const waiting = [
    {
      label: "New applications",
      none: "No new applications",
      value: stats.newApplications,
      to: "/admin/applications",
      icon: Users,
    },
    {
      label: "Enquiries to answer",
      none: "Every enquiry is answered",
      value: stats.unhandledEnquiries,
      to: "/admin/enquiries",
      icon: Inbox,
    },
    {
      label: "Jobs closing within three days",
      none: "No job closes this week",
      value: stats.closingSoon,
      to: "/admin/jobs",
      icon: CalendarClock,
    },
  ].filter(may);
  const live = [
    { label: "Open jobs", value: stats.openJobs, to: "/admin/jobs" },
    { label: "Live notices", value: stats.liveNotices, to: "/admin/notices" },
    {
      label: "Stories not published",
      value: stats.unpublishedStories,
      to: "/admin/stories",
    },
  ].filter(may);
  // Somebody without any of those still gets a way in to what they do have.
  const rest = adminItems.filter(may);

  return (
    <AdminPage title={"Hello, " + staff.fullName.split(" ")[0]}>
      {!intakeEnabled && (
        <div
          role="status"
          className="mb-6 rounded-2xl bg-ink px-6 py-5 text-sm leading-relaxed text-white"
        >
          <p className="font-display text-lg">Online forms are closed</p>
          <p className="mt-1 text-white/80">
            Visitors can read everything, but nobody can apply or write to you
            here yet.{" "}
            {staff.administrator ? (
              <Link
                to={"/admin/settings" as "/admin"}
                className="font-semibold text-white underline underline-offset-4"
              >
                Open them in Contact details
              </Link>
            ) : (
              "An administrator can open them."
            )}
          </p>
        </div>
      )}

      {waiting.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-3">
          {waiting.map(({ label, none, value, to, icon: Icon }) => (
            <Link
              key={label}
              to={to as "/admin"}
              className="group flex items-center gap-4 rounded-2xl border bg-card p-5 transition-colors hover:border-primary/40 sm:flex-col sm:items-start sm:gap-5 sm:p-6"
            >
              <span className="flex w-auto items-center justify-between sm:w-full">
                <span
                  className={`grid size-12 place-items-center rounded-full ${value ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"}`}
                >
                  <Icon aria-hidden className="size-5" />
                </span>
                <ArrowUpRight
                  aria-hidden
                  className="hidden size-5 text-muted-foreground transition-colors group-hover:text-primary sm:block"
                />
              </span>
              <span className="min-w-0 flex-1">
                {value > 0 && (
                  <span className="block font-display text-4xl font-semibold leading-none text-ink">
                    {value}
                  </span>
                )}
                <span
                  className={`block text-sm ${value ? "mt-2 text-ink" : "text-muted-foreground"}`}
                >
                  {value ? label : none}
                </span>
              </span>
              <ArrowUpRight
                aria-hidden
                className="size-5 shrink-0 text-muted-foreground sm:hidden"
              />
            </Link>
          ))}
        </div>
      )}

      {live.length > 0 && (
        <section className="mt-8">
          <h2 className="font-display text-xl font-semibold">On the website</h2>
          <ul className="mt-3 divide-y rounded-2xl border bg-card sm:flex sm:divide-x sm:divide-y-0">
            {live.map(({ label, value, to }) => (
              <li key={label} className="flex-1">
                <Link
                  to={to as "/admin"}
                  className="flex min-h-14 items-center justify-between gap-3 px-6 py-4 text-sm hover:text-primary"
                >
                  {label}
                  <span className="font-display text-2xl font-semibold leading-none">
                    {value}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {waiting.length + live.length === 0 &&
        (rest.length > 0 ? (
          <ul className="grid gap-4 sm:grid-cols-2">
            {rest.map(({ to, label, icon: Icon }) => (
              <li key={to}>
                <Link
                  to={to as "/admin"}
                  className="flex items-center gap-4 rounded-2xl border bg-card p-5 hover:border-primary/40"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
                    <Icon aria-hidden className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1 font-display text-lg font-semibold">
                    {label}
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="size-5 shrink-0 text-muted-foreground"
                  />
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState
            title="Nothing is open to you yet"
            body="Your account works. Ask your administrator which parts of the portal you need."
          />
        ))}

      {allows(staff, "jobs", "edit") && (
        <p className="mt-8 rounded-2xl bg-gold/15 px-6 py-5 text-sm leading-relaxed text-ink">
          <strong className="font-semibold">Before you publish a job,</strong>{" "}
          check that the company approved the pay, the employer and the closing
          date. Leave a field empty rather than guess, and candidates are told
          to ask the office. Entries tagged Starter came with the website: save
          them with real details, or delete them.
        </p>
      )}
    </AdminPage>
  );
}
