import { rolePermissions } from "@/lib/domain";
import { useSiteSettings } from "@/lib/use-settings";
import { adminItems } from "@/components/admin/shell";
import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertTriangle, ArrowUpRight } from "lucide-react";

import { AdminPage } from "@/components/admin/shell";
import { getStats } from "@/api/admin";

export const Route = createFileRoute("/admin/")({
  loader: () => getStats(),
  component: OverviewPage,
});

function OverviewPage() {
  const stats = Route.useLoaderData();
  const { session } = Route.useRouteContext();
  const permissions = rolePermissions[session.staff!.role];
  const { intakeEnabled } = useSiteSettings();

  const tiles = [
    {
      label: "New applications",
      value: stats.newApplications,
      to: "/admin/applications",
      urgent: stats.newApplications > 0,
    },
    {
      label: "Enquiries to answer",
      value: stats.unhandledEnquiries,
      to: "/admin/enquiries",
      urgent: stats.unhandledEnquiries > 0,
    },
    {
      label: "Open circulars",
      value: stats.openJobs,
      to: "/admin/jobs",
      urgent: false,
    },
    {
      label: "Closing soon",
      value: stats.closingSoon,
      to: "/admin/jobs",
      urgent: stats.closingSoon > 0,
    },
    {
      label: "Live notices",
      value: stats.liveNotices,
      to: "/admin/notices",
      urgent: false,
    },
    {
      label: "Stories awaiting publication",
      value: stats.unpublishedStories,
      to: "/admin/stories",
      urgent: false,
    },
  ].filter((tile) => {
    const permission = adminItems.find(
      (item) => item.to === tile.to,
    )?.permission;
    return permission && permissions[permission];
  });

  return (
    <AdminPage
      title="Overview"
      intro="What needs attention today. Everything here links to the page where you can act on it."
    >
      {!intakeEnabled && (
        <p className="mb-6 rounded-xl bg-secondary p-5 text-sm" role="status">
          <strong>Online forms are closed.</strong> Published jobs, notices and
          pages are visible to everyone, but nobody can apply or send an enquiry
          online. A super administrator opens the forms under Contact details.
          Entries tagged Starter came with the site: replace the details and
          save, or delete them. They never show on the company&apos;s own
          address.
        </p>
      )}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {permissions.translations && (
          <Link
            className="group rounded-2xl border bg-card p-6"
            to="/admin/translations"
          >
            <p className="text-sm text-muted-foreground">Languages</p>
            <p className="mt-2 text-xl font-semibold">Review translations</p>
            <p className="mt-4 text-sm text-primary">All public languages</p>
          </Link>
        )}
        {tiles.map((tile) => (
          <Link
            key={tile.label}
            to={tile.to as "/admin"}
            className="group rounded-2xl border bg-card p-6 transition-colors hover:border-primary/30"
          >
            <p className="text-sm text-muted-foreground">{tile.label}</p>
            <p
              className={`mt-2 font-display text-4xl font-semibold ${
                tile.urgent ? "text-primary" : "text-ink"
              }`}
            >
              {tile.value}
            </p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary opacity-0 transition-opacity group-hover:opacity-100">
              Open <ArrowUpRight className="h-4 w-4" />
            </span>
          </Link>
        ))}
      </div>

      {permissions.jobs && (
        <div className="mt-8 flex items-start gap-4 rounded-2xl border border-gold/40 bg-gold/10 p-6">
          <AlertTriangle
            className="mt-0.5 h-5 w-5 shrink-0 text-gold"
            strokeWidth={1.75}
          />
          <div className="text-sm leading-relaxed text-ink">
            <p className="font-semibold">Before you publish anything</p>
            <p className="mt-1">
              A circular goes live under licence RL No. 2205. Publish only
              salary figures, employer names and deadlines the company has
              approved — leave a field empty rather than guessing, and
              candidates will be told to ask the office.
            </p>
          </div>
        </div>
      )}
    </AdminPage>
  );
}
