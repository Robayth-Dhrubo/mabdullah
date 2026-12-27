import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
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
  CalendarDays,
  ChevronDown,
  Layers,
  Settings,
  Search,
  LogOut,
  Megaphone,
  Menu,
  Phone,
  Quote,
  SquarePen,
  Network,
  UserCog,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

import {
  EditableContext,
  SearchContext,
  StaffContext,
  useAllowed,
} from "./access";
import { officeLabel } from "@/lib/recruitment";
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
  { items: [item("/admin", "Today", CalendarDays, null)] },
  {
    heading: "Recruitment",
    items: [
      item("/admin/applications", "Applications", Users, "applications"),
      item("/admin/enquiries", "Enquiries", Inbox, "enquiries"),
      item("/admin/jobs", "Job circulars", Briefcase, "jobs"),
      item(
        "/admin/destinations",
        "Destinations & trades",
        Globe,
        "destinations",
      ),
    ],
  },
  {
    heading: "Website",
    items: [
      item("/admin/notices", "Notices", Megaphone, "notices"),
      item("/admin/training", "Training courses", GraduationCap, "training"),
      item("/admin/stories", "Success stories", Quote, "stories"),
      item("/admin/media", "Photos and video", ImageIcon, "media"),
      item("/admin/team", "Our Team", Network, "pages"),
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
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <nav aria-label="Staff portal" className="space-y-1">
      {groups.map(({ heading, items }) => {
        const shown = items.filter((i) => !i.area || allows(staff, i.area));
        if (!shown.length) return null;
        const links = (
          <ul className="space-y-1">
            {shown.map(({ to, label, icon: Icon }) => (
              <li key={to}>
                <Link
                  to={to as "/admin"}
                  activeOptions={{
                    exact: to === "/admin",
                    includeSearch: false,
                  }}
                  onClick={onChoose}
                  className="flex min-h-11 items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold transition-colors"
                  activeProps={{ className: "bg-[#92e1d5] text-ink" }}
                  inactiveProps={{
                    className: "text-white/90 hover:bg-white/10",
                  }}
                >
                  <Icon aria-hidden className="size-[1.15rem] shrink-0" />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        );
        if (heading !== "Website" && heading !== "Administration") {
          return (
            <div
              key={heading ?? "today"}
              className={
                heading === "Your account"
                  ? "mt-5 border-t border-white/15 pt-3"
                  : ""
              }
            >
              {links}
            </div>
          );
        }
        const Icon = heading === "Website" ? Layers : Settings;
        return (
          <details
            key={heading + path}
            open={shown.some((i) => i.to === path)}
            className="group"
          >
            <summary className="flex min-h-11 cursor-pointer list-none items-center gap-3 rounded-lg px-3 text-sm font-semibold hover:bg-white/10 [&::-webkit-details-marker]:hidden">
              <Icon className="size-[1.15rem]" aria-hidden />
              {heading}
              <ChevronDown
                aria-hidden
                className="ms-auto size-4 group-open:rotate-180"
              />
            </summary>
            <div className="ms-2 border-s border-white/15 ps-1">{links}</div>
          </details>
        );
      })}
    </nav>
  );
}
function PortalName() {
  return (
    <Link to="/admin" className="flex min-w-0 items-center gap-2.5">
      <img
        src={logoUrl}
        alt=""
        width={44}
        height={44}
        className="size-9 shrink-0 lg:size-11"
      />
      <span className="min-w-0 text-sm font-extrabold leading-tight lg:text-base">
        M Abdullah International
        <span className="mt-0.5 block text-xs font-medium text-white/75">
          Staff portal
        </span>
      </span>
    </Link>
  );
}
function DirectorySearch({
  query,
  setQuery,
}: {
  query: string;
  setQuery: (q: string) => void;
}) {
  const navigate = useNavigate();
  const [draft, setDraft] = useState(query);
  return (
    <form
      role="search"
      className="flex h-11 w-full min-w-0 items-center rounded-lg border border-input bg-card focus-within:ring-2 focus-within:ring-primary lg:max-w-lg"
      onSubmit={async (e) => {
        e.preventDefault();
        await navigate({ to: "/admin/applications", search: {} });
        setQuery(draft.trim());
      }}
    >
      <input
        type="search"
        aria-label="Search applications by name or reference"
        placeholder="Search by name or reference"
        value={draft}
        autoComplete="off"
        maxLength={160}
        onChange={(e) => {
          setDraft(e.target.value);
          if (!e.target.value) setQuery("");
        }}
        className="h-full min-w-0 flex-1 bg-transparent ps-3 text-base outline-none lg:text-sm"
      />
      <button
        aria-label="Search applications"
        className="grid size-11 shrink-0 place-items-center text-primary"
      >
        <Search className="size-5" />
      </button>
    </form>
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

  const path = useRouterState({ select: (s) => s.location.pathname });
  const active = path === "/admin/applications";
  const [query, setQuery] = useState("");
  useEffect(() => {
    if (!active) setQuery("");
  }, [active]);
  const name = staff.fullName
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
  const website = (
    <a
      href="/"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-bold"
    >
      <ExternalLink aria-hidden className="size-4" />
      View website
    </a>
  );
  const signOut = (
    <button
      type="button"
      onClick={onSignOut}
      className="flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline"
    >
      <LogOut className="size-4" aria-hidden />
      Sign out
    </button>
  );
  const identity = (
    <div className="flex min-w-0 items-center gap-3">
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#dcf3ef] text-sm font-bold text-ink">
        {name}
      </span>
      <div className="min-w-0">
        <p className="truncate text-sm font-bold">{staff.fullName}</p>
        <p className="text-xs text-white/70">{staffTitle(staff)}</p>
      </div>
    </div>
  );
  return (
    <div
      data-staff-ready={ready}
      inert={!ready}
      className="mai-staff min-h-dvh bg-[#f7f9f9] text-ink lg:grid lg:grid-cols-[14rem_minmax(0,1fr)] xl:grid-cols-[15rem_minmax(0,1fr)]"
    >
      <aside className="sticky top-0 hidden h-dvh flex-col overflow-y-auto bg-ink px-3 text-white lg:flex">
        <div className="px-2 py-6">
          <PortalName />
        </div>
        <PortalMenu staff={staff} />
        <div className="mt-auto px-2 pt-12 pb-3">
          <div className="border-t border-white/20 pt-5">
            {identity}
            {signOut}
          </div>
        </div>
      </aside>
      <div className="min-w-0">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-2 bg-ink px-3 py-2.5 text-white sm:px-6 lg:hidden">
          <PortalName />
          <Sheet open={menu} onOpenChange={setMenu}>
            <SheetTrigger
              className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-lg border border-white/40 px-3 text-sm font-semibold"
              aria-label="Open the staff menu"
            >
              <Menu className="size-4" aria-hidden />
              Menu
            </SheetTrigger>
            <SheetContent
              side="right"
              aria-describedby={undefined}
              className="flex h-dvh w-80 max-w-[94vw] flex-col gap-0 border-0 bg-ink p-0 text-white [&>button]:text-white"
            >
              <SheetTitle className="sr-only">Staff navigation</SheetTitle>
              <div className="border-b border-white/20 py-4 pe-14 ps-5">
                {identity}
              </div>
              <div className="min-h-0 flex-1 overflow-y-auto px-3 py-3">
                <PortalMenu staff={staff} onChoose={() => setMenu(false)} />
              </div>
              <div className="flex flex-wrap justify-between border-t border-white/20 px-5 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
                {website}
                {signOut}
              </div>
            </SheetContent>
          </Sheet>
        </header>
        <div className="border-b bg-card">
          <div className="mx-auto flex max-w-[1560px] items-center justify-between gap-5 px-4 py-3 sm:px-6 xl:px-8 max-lg:[&:not(:has(form))]:hidden">
            <time
              suppressHydrationWarning
              className="hidden text-sm font-medium lg:block"
            >
              {officeLabel(new Date().toISOString(), {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </time>
            {allows(staff, "applications") && (
              <DirectorySearch
                key={path + query}
                query={active ? query : ""}
                setQuery={setQuery}
              />
            )}
            <span className="hidden shrink-0 text-primary lg:block">
              {website}
            </span>
          </div>
        </div>
        {!persistent && (
          <div
            role="status"
            className="border-b border-gold/40 bg-gold/15 px-5 py-3 text-sm"
          >
            <strong>Development store. Nothing here is saved.</strong>{" "}
            {databaseStatus}
          </div>
        )}
        <main className="mx-auto min-w-0 max-w-[1560px] px-4 pt-5 pb-12 sm:px-6 sm:pt-6 xl:px-8">
          <StaffContext value={staff}>
            <SearchContext
              value={{ query: active ? query : "", clear: () => setQuery("") }}
            >
              {children}
            </SearchContext>
          </StaffContext>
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
      <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3 border-b-2 border-primary pb-4">
        <div className="min-w-0">
          <h1 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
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
      <div className="mt-4 sm:mt-5">{children}</div>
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
