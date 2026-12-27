import { Link } from "@tanstack/react-router";
import {
  Briefcase,
  ExternalLink,
  GraduationCap,
  Globe,
  History,
  ImageIcon,
  Inbox,
  KeyRound,
  Languages,
  LayoutDashboard,
  LogOut,
  Megaphone,
  Menu,
  Phone,
  Quote,
  SquarePen,
  UserCog,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useState, type ReactNode } from "react";

import { EditableContext, StaffContext, useAllowed } from "./access";
import { Tag } from "./parts";
import logoUrl from "@/assets/mabdullah-logo.png";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { allows, type Area } from "@/lib/access";
import { type StaffMember, staffTitle } from "@/lib/domain";
import { useFormReady } from "@/lib/use-form-ready";

type Item = {
  to: string;
  label: string;
  icon: LucideIcon;
  /** Null for what everybody signed in may open. */
  area: Area | null;
};
const item = (
  to: string,
  label: string,
  icon: LucideIcon,
  area: Area | null,
): Item => ({ to, label, icon, area });

const groups: { heading?: string; items: Item[] }[] = [
  { items: [item("/admin", "Overview", LayoutDashboard, null)] },
  {
    heading: "Recruitment",
    items: [
      item("/admin/applications", "Applications", Users, "applications"),
      item("/admin/enquiries", "Enquiries", Inbox, "enquiries"),
      item("/admin/jobs", "Job circulars", Briefcase, "jobs"),
      item("/admin/destinations", "Destinations", Globe, "destinations"),
    ],
  },
  {
    heading: "Website",
    items: [
      item("/admin/notices", "Notices", Megaphone, "notices"),
      item("/admin/training", "Training courses", GraduationCap, "training"),
      item("/admin/stories", "Success stories", Quote, "stories"),
      item("/admin/media", "Photos and video", ImageIcon, "media"),
      item("/admin/pages", "Page text", SquarePen, "pages"),
      item("/admin/settings", "Contact details", Phone, "settings"),
      item("/admin/translations", "Translations", Languages, "translations"),
    ],
  },
  {
    heading: "Administration",
    items: [
      item("/admin/staff", "Staff and access", UserCog, "staff"),
      item("/admin/audit", "Audit history", History, "audit"),
    ],
  },
  {
    heading: "Your account",
    items: [item("/admin/password", "Change password", KeyRound, null)],
  },
];

export const adminItems: Item[] = groups.flatMap((group) => group.items);

function PortalMenu({
  staff,
  onChoose,
}: {
  staff: StaffMember;
  onChoose?: () => void;
}) {
  return (
    <nav aria-label="Staff portal" className="space-y-5">
      {groups.map(({ heading, items }) => {
        const shown = items.filter(
          ({ area }) => area === null || allows(staff, area),
        );
        if (!shown.length) return null;
        return (
          <div key={heading ?? "start"}>
            {heading && (
              <p className="mb-1.5 px-3.5 text-xs font-semibold text-muted-foreground">
                {heading}
              </p>
            )}
            <ul className="space-y-0.5">
              {shown.map(({ to, label, icon: Icon }) => (
                <li key={to}>
                  <Link
                    to={to as "/admin"}
                    activeOptions={{ exact: to === "/admin" }}
                    onClick={() => onChoose?.()}
                    className="flex min-h-11 items-center gap-3 rounded-xl px-3.5 text-sm font-medium text-ink transition-colors lg:min-h-10"
                    activeProps={{
                      className:
                        "bg-primary !text-primary-foreground font-semibold",
                    }}
                    inactiveProps={{ className: "hover:bg-card" }}
                  >
                    <Icon aria-hidden className="size-[1.125rem] shrink-0" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </nav>
  );
}

function PortalName() {
  return (
    <Link to="/admin" className="flex min-w-0 items-center gap-3">
      <img
        src={logoUrl}
        alt=""
        width={40}
        height={40}
        className="size-10 shrink-0"
      />
      <span className="min-w-0">
        <span className="block font-display text-sm font-semibold leading-tight sm:text-lg">
          M Abdullah International
        </span>
        <span className="block text-xs opacity-70">Staff portal</span>
      </span>
    </Link>
  );
}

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
  const [menu, setMenu] = useState(false);

  return (
    <div
      data-staff-ready={ready}
      inert={!ready}
      className="min-h-dvh bg-surface"
    >
      <header className="sticky top-0 z-30 bg-ink text-white lg:static">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-3 sm:px-6">
          <PortalName />
          <div className="hidden items-center gap-2 lg:flex">
            <a
              href="/"
              target="_blank"
              className="inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-medium text-white/80 hover:text-white"
            >
              View website <ExternalLink aria-hidden className="size-4" />
            </a>
            <div className="border-s border-white/20 px-4 text-end">
              <p className="text-sm font-semibold">{staff.fullName}</p>
              <p className="text-xs text-white/70">{staffTitle(staff)}</p>
            </div>
            <button
              type="button"
              onClick={onSignOut}
              className="h-11 rounded-full border border-white/30 px-5 text-sm font-semibold hover:bg-white/10"
            >
              Sign out
            </button>
          </div>

          <Sheet open={menu} onOpenChange={setMenu}>
            <SheetTrigger
              aria-label="Open the staff menu"
              className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-ink lg:hidden"
            >
              <Menu aria-hidden className="size-4" /> Menu
            </SheetTrigger>
            <SheetContent
              side="right"
              aria-describedby={undefined}
              className="flex w-[19rem] max-w-[88vw] flex-col gap-0 bg-surface p-0"
            >
              <div className="border-b px-5 py-4 pe-14">
                <SheetTitle className="font-display text-base">
                  {staff.fullName}
                </SheetTitle>
                <p className="text-xs text-muted-foreground">
                  {staffTitle(staff)}
                </p>
              </div>
              <div className="min-h-0 flex-1 overflow-y-auto px-3 py-5">
                <PortalMenu staff={staff} onChoose={() => setMenu(false)} />
              </div>
              <div className="grid gap-1 border-t p-3">
                <a
                  href="/"
                  target="_blank"
                  className="flex min-h-11 items-center gap-3 rounded-xl px-3.5 text-sm font-medium text-ink"
                >
                  <ExternalLink aria-hidden className="size-[1.125rem]" />
                  View website
                </a>
                <button
                  type="button"
                  onClick={onSignOut}
                  className="flex min-h-11 items-center gap-3 rounded-xl px-3.5 text-sm font-medium text-ink"
                >
                  <LogOut aria-hidden className="size-[1.125rem]" />
                  Sign out
                </button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      {!persistent ? (
        <div className="border-b border-gold/40 bg-gold/15">
          <p className="mx-auto max-w-7xl px-5 py-3 text-sm text-ink sm:px-6">
            <strong className="font-semibold">
              Development store. Nothing here is saved.
            </strong>{" "}
            {databaseStatus}
          </p>
        </div>
      ) : null}

      <div className="mx-auto flex max-w-7xl items-start gap-10 px-5 py-7 sm:px-6 sm:py-10">
        <div className="sticky top-6 hidden max-h-[calc(100dvh-3rem)] w-56 shrink-0 overflow-y-auto lg:block">
          <PortalMenu staff={staff} />
        </div>
        <main className="min-w-0 flex-1">
          <StaffContext value={staff}>{children}</StaffContext>
        </main>
      </div>
    </div>
  );
}

export function AdminPage({
  title,
  intro,
  action,
  area,
  children,
}: {
  title: string;
  intro?: string;
  action?: ReactNode;
  /** The part of the portal this is, so it can close what may not be changed. */
  area?: Area;
  children: ReactNode;
}) {
  const editable = useAllowed(area, "edit");
  return (
    <EditableContext value={editable}>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        <div className="min-w-0">
          <h1 className="font-display text-[1.75rem] font-semibold leading-tight text-ink sm:text-3xl">
            {title}
          </h1>
          {intro ? (
            <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted-foreground">
              {intro}
            </p>
          ) : null}
        </div>
        {editable ? action : <Tag tone="quiet">View only</Tag>}
      </div>
      <div className="mt-6 sm:mt-8">{children}</div>
    </EditableContext>
  );
}

/** Marks an entry that came with the site and still needs the office's facts. */
export function StarterTag() {
  return (
    <span className="inline-block rounded-full bg-gold/20 px-2.5 py-0.5 align-middle font-sans text-xs font-semibold text-ink">
      Starter
    </span>
  );
}

export function Panel({ children }: { children: ReactNode }) {
  return <div className="rounded-2xl border bg-card">{children}</div>;
}

export function EmptyState({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl border bg-card px-6 py-12 text-center">
      <p className="font-display text-lg font-semibold text-ink">{title}</p>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
        {body}
      </p>
    </div>
  );
}
