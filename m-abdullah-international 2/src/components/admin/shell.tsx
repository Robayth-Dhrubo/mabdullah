import { useFormReady } from "@/lib/use-form-ready";
import { Link } from "@tanstack/react-router";
import {
  Briefcase,
  Building2,
  FileText,
  Globe,
  GraduationCap,
  ImageIcon,
  Languages,
  Inbox,
  LayoutDashboard,
  Quote,
  Settings,
  Users,
} from "lucide-react";
import type { ComponentType, ReactNode } from "react";

import type { StaffMember } from "@/lib/domain";
import { roleLabel, rolePermissions } from "@/lib/domain";

type Item = {
  to: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
  permission: keyof (typeof rolePermissions)["super_admin"] | null;
};

export const adminItems: Item[] = [
  { to: "/admin", label: "Overview", icon: LayoutDashboard, permission: null },
  {
    to: "/admin/applications",
    label: "Applications",
    icon: Users,
    permission: "candidates",
  },
  {
    to: "/admin/enquiries",
    label: "Enquiries",
    icon: Inbox,
    permission: "candidates",
  },
  {
    to: "/admin/jobs",
    label: "Job circulars",
    icon: Briefcase,
    permission: "jobs",
  },
  {
    to: "/admin/notices",
    label: "Notices",
    icon: FileText,
    permission: "notices",
  },
  {
    to: "/admin/destinations",
    label: "Destinations",
    icon: Globe,
    permission: "jobs",
  },
  {
    to: "/admin/training",
    label: "Training courses",
    icon: GraduationCap,
    permission: "content",
  },
  {
    to: "/admin/stories",
    label: "Success stories",
    icon: Quote,
    permission: "content",
  },
  {
    to: "/admin/media",
    label: "Photos and video",
    icon: ImageIcon,
    permission: "content",
  },
  {
    to: "/admin/pages",
    label: "Page content",
    icon: FileText,
    permission: "content",
  },
  {
    to: "/admin/settings",
    label: "Contact details",
    icon: Building2,
    permission: "content",
  },
  {
    to: "/admin/translations",
    label: "Translations",
    icon: Languages,
    permission: "translations",
  },
  {
    to: "/admin/audit",
    label: "Audit history",
    icon: FileText,
    permission: "staff",
  },
  {
    to: "/admin/staff",
    label: "Staff and roles",
    icon: Settings,
    permission: "staff",
  },
];

export function AdminShell({
  staff,
  persistent,
  databaseStatus,
  onSignOut,
  children,
}: {
  staff: StaffMember;
  persistent: boolean;
  databaseStatus: string;
  onSignOut: () => void;
  children: ReactNode;
}) {
  const ready = useFormReady();
  const allowed = adminItems.filter(
    (item) =>
      item.permission === null || rolePermissions[staff.role][item.permission],
  );

  return (
    <div
      data-staff-ready={ready}
      inert={!ready}
      className="min-h-dvh bg-surface"
    >
      <header className="border-b bg-ink">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div>
            <p className="font-display text-lg font-semibold text-ink-foreground">
              M Abdullah International
            </p>
            <p className="text-xs text-ink-foreground/60">
              Staff dashboard · RL No. 2205
            </p>
          </div>
          <div className="flex items-center gap-5">
            <div className="text-right">
              <p className="text-sm font-medium text-ink-foreground">
                {staff.fullName}
              </p>
              <p className="text-xs text-ink-foreground/60">
                {roleLabel[staff.role]}
              </p>
            </div>
            <button
              type="button"
              onClick={onSignOut}
              className="rounded-full border border-ink-foreground/25 px-4 py-1.5 text-sm font-medium text-ink-foreground"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      {!persistent ? (
        <div className="border-b border-gold/40 bg-gold/15">
          <p className="mx-auto max-w-7xl px-6 py-3 text-sm text-ink">
            <strong className="font-semibold">
              Development store — nothing here is saved.
            </strong>{" "}
            {databaseStatus}
          </p>
        </div>
      ) : null}

      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-8 lg:flex-row">
        <nav className="lg:w-60 lg:shrink-0">
          <ul className="flex flex-wrap gap-1 lg:flex-col">
            {allowed.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to as "/admin"}
                  activeOptions={{ exact: item.to === "/admin" }}
                  activeProps={{
                    className:
                      "flex items-center gap-3 rounded-xl bg-card px-4 py-2.5 text-sm font-semibold text-primary shadow-sm",
                  }}
                  inactiveProps={{
                    className:
                      "flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-muted-foreground hover:bg-card/70",
                  }}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}

export function AdminPage({
  title,
  intro,
  action,
  children,
}: {
  title: string;
  intro?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold text-ink">
            {title}
          </h1>
          {intro ? (
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {intro}
            </p>
          ) : null}
        </div>
        {action}
      </div>
      <div className="mt-8">{children}</div>
    </div>
  );
}

/** Marks an entry that came with the site and still needs the office's facts. */
export function StarterTag() {
  return (
    <span className="ml-1 rounded-full bg-gold/20 px-2.5 py-0.5 align-middle text-xs font-semibold text-ink">
      Starter
    </span>
  );
}

export function Panel({ children }: { children: ReactNode }) {
  return <div className="rounded-2xl border bg-card">{children}</div>;
}

export function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl border bg-card p-12 text-center">
      <p className="font-display text-lg font-semibold text-ink">{title}</p>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
        {body}
      </p>
    </div>
  );
}
