import {
  ArrowUpRight,
  ChevronRight,
  GraduationCap,
  List,
  Mail,
  Network,
  Phone,
  Search,
  Star,
} from "lucide-react";
import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { OrganizationTree, MemberLabel } from "@/components/organization-tree";
import { TeamPortrait } from "@/components/team-portrait";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useLocale, useT } from "@/lib/i18n";
import { direction } from "@/lib/language";
import { searchTeam, type PublicProfile } from "@/lib/team";
import { tel } from "./blocks";

type ProfileProps = { person: PublicProfile; people: PublicProfile[] };

/** Follow reporting lines from a profile without losing the chart position. */
function ProfileDetails({ person, people }: ProfileProps) {
  const tr = useT();
  const [current, setCurrent] = useState(person);
  const heading = useRef<HTMLHeadingElement>(null);
  const manager = people.find((p) => p.id === current.reportsTo);
  const reports = people.filter((p) => p.reportsTo === current.id);

  useLayoutEffect(() => {
    heading.current?.focus({ preventScroll: true });
  }, [current]);

  function relative(p: PublicProfile) {
    return (
      <button
        type="button"
        key={p.id}
        onClick={() => setCurrent(p)}
        className="group flex w-full cursor-pointer items-center gap-3 rounded-xl px-2 py-1.5 text-start hover:bg-secondary focus-visible:outline-primary"
      >
        <TeamPortrait
          name={p.name}
          photo={p.photo}
          className="size-11 text-base"
        />
        <span className="min-w-0 grow">
          <bdi translate="no" className="block font-bold text-ink">
            {p.name}
          </bdi>
          <span className="text-sm text-muted-foreground">
            {tr(p.role || "Office team")}
          </span>
        </span>
        <ChevronRight
          className="size-4 shrink-0 text-primary rtl:rotate-180"
          aria-hidden
        />
      </button>
    );
  }
  return (
    <div
      key={current.id}
      className="max-h-[90dvh] overflow-y-auto overscroll-contain"
    >
      <div className="flex items-center gap-4 border-b border-primary/10 bg-secondary px-5 py-6 pe-10 sm:ps-7">
        <TeamPortrait
          name={current.name}
          photo={current.photo}
          className="size-[4.5rem] text-2xl ring-4 ring-white sm:size-20"
        />
        <div className="min-w-0">
          <DialogTitle
            ref={heading}
            tabIndex={-1}
            className="font-display text-2xl leading-tight text-ink outline-none sm:text-3xl"
          >
            <bdi translate="no">{current.name}</bdi>
          </DialogTitle>
          <DialogDescription className="mt-1 text-base font-bold text-primary">
            {tr(current.role || "Office team")}
          </DialogDescription>
          {current.department && (
            <p className="mt-1 text-sm text-muted-foreground">
              {tr(current.department)}
            </p>
          )}
        </div>
      </div>
      <div className="space-y-4 p-5 text-[.9375rem] leading-relaxed empty:hidden sm:px-7">
        {current.bio && (
          <p className="whitespace-pre-line">{tr(current.bio)}</p>
        )}
        {current.education && (
          <p className="flex items-start gap-3">
            <GraduationCap
              className="mt-0.5 size-5 shrink-0 text-primary"
              aria-hidden
            />
            {tr(current.education)}
          </p>
        )}
        {current.highlight && (
          <p className="flex items-start gap-3">
            <Star className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
            {tr(current.highlight)}
          </p>
        )}
        {(current.email || current.phone) && (
          <div className="space-y-1 font-bold text-primary">
            {current.email && (
              <a
                className="flex min-h-11 items-center gap-3 hover:underline"
                href={"mailto:" + current.email}
              >
                <Mail aria-hidden className="size-5 shrink-0" />
                <bdi translate="no" dir="ltr">
                  {current.email}
                </bdi>
              </a>
            )}
            {current.phone && (
              <a
                className="flex min-h-11 items-center gap-3 hover:underline"
                href={tel(current.phone)}
              >
                <Phone aria-hidden className="size-5 shrink-0" />
                <bdi translate="no" dir="ltr">
                  {current.phone}
                </bdi>
              </a>
            )}
          </div>
        )}
        {manager && (
          <div>
            <p className="eyebrow mb-2 text-primary">{tr("Reports to")}</p>
            {relative(manager)}
          </div>
        )}
        {reports.length > 0 && (
          <div>
            <p className="eyebrow mb-2 text-primary">{tr("Direct reports")}</p>
            {reports.map(relative)}
          </div>
        )}
      </div>
    </div>
  );
}

function Profile({
  person,
  people,
  children,
}: ProfileProps & { children?: ReactNode }) {
  const tr = useT();
  const locale = useLocale();
  return (
    <Dialog>
      <DialogTrigger
        className={children ? "directory-entry" : "org-person"}
        aria-label={tr("View profile") + " · " + person.name}
      >
        {children ?? <MemberLabel person={person} />}
        <ArrowUpRight aria-hidden className="profile-arrow" />
      </DialogTrigger>
      <DialogContent
        dir={direction(locale)}
        className="w-[calc(100%-2rem)] gap-0 overflow-hidden rounded-3xl border-none bg-card p-0 [overflow-wrap:anywhere] sm:rounded-3xl [&>button]:top-2 [&>button]:right-2 rtl:[&>button]:right-auto rtl:[&>button]:left-2 [&>button]:rounded-full [&>button]:bg-white [&>button]:p-2 [&>button]:opacity-100"
      >
        <ProfileDetails person={person} people={people} />
      </DialogContent>
    </Dialog>
  );
}

function Directory({
  people,
  switcher,
}: {
  people: PublicProfile[];
  switcher: ReactNode;
}) {
  const [query, setQuery] = useState("");
  const tr = useT();
  const locale = useLocale();
  const byId = new Map(people.map((p) => [p.id, p]));
  const matches = searchTeam(people, query, tr)
    .slice()
    .sort((a, b) => a.name.localeCompare(b.name, locale));
  return (
    <section className="org-chart" aria-label={tr("Directory")}>
      <div className="org-toolbar">
        {switcher}
        <div className="org-search">
          <Search aria-hidden size={18} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label={tr("Search team members")}
            placeholder={tr("Search team members")}
          />
        </div>
      </div>
      {matches.length ? (
        <ul className="team-directory">
          {matches.map((person) => {
            const manager = person.reportsTo
              ? byId.get(person.reportsTo)
              : null;
            return (
              <li key={person.id}>
                <Profile person={person} people={people}>
                  <MemberLabel person={person} />
                  <span className="directory-manager">
                    {manager && (
                      <>
                        {tr("Reports to")}{" "}
                        <bdi translate="no">{manager.name}</bdi>
                      </>
                    )}
                  </span>
                </Profile>
              </li>
            );
          })}
        </ul>
      ) : (
        <p
          className="py-16 text-center font-semibold text-muted-foreground"
          role="status"
        >
          {tr("No matching profiles")}
        </p>
      )}
    </section>
  );
}

export function TeamTree({ people }: { people: PublicProfile[] }) {
  const tr = useT();
  const locale = useLocale();
  const [directory, setDirectory] = useState(false);
  const changed = useRef(false);
  const active = useRef<HTMLButtonElement>(null);
  useLayoutEffect(() => {
    if (changed.current) active.current?.focus({ preventScroll: true });
  }, [directory]);
  if (!people.length) return null;

  function switchTo(list: boolean) {
    changed.current = true;
    setDirectory(list);
  }
  const switcher = (
    <div className="team-switch" role="group" aria-label={tr("Team members")}>
      <button
        type="button"
        ref={directory ? undefined : active}
        aria-pressed={!directory}
        onClick={() => switchTo(false)}
      >
        <Network size={18} aria-hidden />
        {tr("Organization tree")}
      </button>
      <button
        type="button"
        ref={directory ? active : undefined}
        aria-pressed={directory}
        onClick={() => switchTo(true)}
      >
        <List size={19} aria-hidden />
        {tr("Directory")}
        <span className="team-size" aria-hidden>
          {new Intl.NumberFormat(locale).format(people.length)}
        </span>
      </button>
    </div>
  );
  return (
    <div className="org-public">
      <div className="container-x">
        {directory ? (
          <Directory people={people} switcher={switcher} />
        ) : (
          <OrganizationTree
            toolbarStart={switcher}
            people={people}
            renderCard={({ person }) => (
              <Profile person={person} people={people} />
            )}
          />
        )}
      </div>
    </div>
  );
}
