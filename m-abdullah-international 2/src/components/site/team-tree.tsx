import {
  ArrowUpRight,
  ChevronDown,
  GraduationCap,
  Mail,
  Phone,
  Star,
} from "lucide-react";
import { useId, useState } from "react";
import logo from "@/assets/mabdullah-logo.png";
import { TeamPortrait } from "@/components/team-portrait";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useT, useLocale } from "@/lib/i18n";
import { teamTree, type Branch, type PublicProfile } from "@/lib/team";
import { tel } from "./blocks";

type TeamNode = Branch<PublicProfile>;

function Profile({
  node,
  manager,
}: {
  node: TeamNode;
  manager: PublicProfile | null;
}) {
  const tr = useT();
  const { person: p, reports } = node;
  const role = tr(p.role || "Office team");
  return (
    <Dialog>
      <DialogTrigger
        className="org-person"
        aria-label={tr("View profile") + " · " + p.name}
      >
        <TeamPortrait
          name={p.name}
          photo={p.photo}
          className="org-photo ring-4 ring-secondary"
        />
        <span className="flex min-w-0 flex-1 flex-col gap-1">
          <bdi
            translate="no"
            className="org-name font-display font-semibold leading-tight text-ink"
          >
            {p.name}
          </bdi>
          <span className="text-sm font-semibold text-primary">{role}</span>
          {manager && (
            <span className="mt-1 text-xs leading-relaxed text-muted-foreground">
              {tr("Reports to")} <bdi translate="no">{manager.name}</bdi>
            </span>
          )}
        </span>
        <span className="org-action text-sm font-bold text-primary">
          <span>{tr("View profile")}</span>
          <ArrowUpRight
            aria-hidden
            className="size-4 shrink-0 rtl:-scale-x-100"
          />
        </span>
      </DialogTrigger>
      <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] gap-5 overflow-y-auto rounded-3xl bg-card p-6 [overflow-wrap:anywhere] sm:rounded-3xl sm:p-8">
        <div className="flex flex-col items-center gap-2 text-center">
          <TeamPortrait
            name={p.name}
            photo={p.photo}
            className="mb-2 size-36 text-4xl ring-4 ring-secondary"
          />
          <DialogTitle className="font-display text-2xl text-ink">
            <bdi translate="no">{p.name}</bdi>
          </DialogTitle>
          <DialogDescription className="text-base font-bold text-primary">
            {role}
          </DialogDescription>
          {p.department && (
            <p className="text-sm text-muted-foreground">{tr(p.department)}</p>
          )}
        </div>
        {p.bio && (
          <p className="whitespace-pre-line leading-relaxed">{tr(p.bio)}</p>
        )}
        {p.education && (
          <p className="flex items-start gap-3 text-sm leading-relaxed">
            <GraduationCap
              aria-hidden
              className="size-5 shrink-0 text-primary"
            />
            {tr(p.education)}
          </p>
        )}
        {p.highlight && (
          <p className="flex items-start gap-3 text-sm leading-relaxed">
            <Star aria-hidden className="size-5 shrink-0 text-primary" />
            {tr(p.highlight)}
          </p>
        )}
        {(manager || reports.length > 0) && (
          <dl className="space-y-3 rounded-xl bg-secondary p-4 text-sm">
            {manager && (
              <div>
                <dt className="font-semibold text-primary">
                  {tr("Reports to")}
                </dt>
                <dd className="mt-1">
                  <bdi translate="no">{manager.name}</bdi>
                  {manager.role && " · " + tr(manager.role)}
                </dd>
              </div>
            )}
            {reports.length > 0 && (
              <div>
                <dt className="font-semibold text-primary">
                  {tr("Direct reports")}
                </dt>
                <dd className="mt-1">
                  <ul className="space-y-1">
                    {reports.map(({ person }) => (
                      <li key={person.id}>
                        <bdi translate="no">{person.name}</bdi>
                        {person.role && " · " + tr(person.role)}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            )}
          </dl>
        )}
        {(p.email || p.phone) && (
          <div className="border-t pt-2 text-sm font-semibold text-primary">
            {p.email && (
              <a
                className="flex min-h-11 items-center gap-3 hover:underline"
                href={"mailto:" + p.email}
              >
                <Mail aria-hidden className="size-5 shrink-0" />
                <bdi dir="ltr" translate="no">
                  {p.email}
                </bdi>
              </a>
            )}
            {p.phone && (
              <a
                className="flex min-h-11 items-center gap-3 hover:underline"
                href={tel(p.phone)}
              >
                <Phone aria-hidden className="size-5 shrink-0" />
                <bdi dir="ltr" translate="no">
                  {p.phone}
                </bdi>
              </a>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function PersonBranch({
  node,
  manager,
  depth,
}: {
  node: TeamNode;
  manager: PublicProfile | null;
  depth: number;
}) {
  const id = useId();
  const tr = useT();
  const locale = useLocale();
  const [expanded, setExpanded] = useState(true);
  const { person, reports } = node;
  return (
    <li className="org-node">
      <div className="org-card">
        <Profile node={node} manager={manager} />
        {reports.length > 0 && (
          <button
            type="button"
            className="flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 border-t bg-secondary px-2 py-2 text-sm font-bold text-primary hover:underline"
            aria-expanded={expanded}
            aria-controls={id}
            onClick={() => setExpanded(!expanded)}
          >
            {tr("Direct reports")} ·{" "}
            {new Intl.NumberFormat(locale).format(reports.length)}
            <ChevronDown
              aria-hidden
              className={"size-4 shrink-0 " + (expanded ? "rotate-180" : "")}
            />
          </button>
        )}
      </div>
      {reports.length > 0 && (
        <div id={id} hidden={!expanded}>
          <Level entries={reports} manager={person} depth={depth + 1} />
        </div>
      )}
    </li>
  );
}

function Level({
  entries,
  manager,
  depth,
}: {
  entries: TeamNode[];
  manager: PublicProfile | null;
  depth: number;
}) {
  return (
    <div className="org-family" data-count={entries.length}>
      <ul className={"org-level" + (depth > 3 ? " org-deep" : "")}>
        {entries.map((node) => (
          <PersonBranch
            key={node.person.id}
            node={node}
            manager={manager}
            depth={depth}
          />
        ))}
      </ul>
    </div>
  );
}

/** Multiple top-level profiles are peers under the company, with no inferred manager. */
export function TeamTree({ people }: { people: PublicProfile[] }) {
  const roots = teamTree(people);
  const tr = useT();
  if (!roots.length) return null;
  return (
    <section className="org-chart" aria-label={tr("Our team")}>
      <div className="container-x">
        {roots.length > 1 && (
          <div className="org-company">
            <img loading="eager" width={42} height={42} alt="" src={logo} />
            <span dir="ltr" translate="no">
              M Abdullah International
            </span>
          </div>
        )}
        <Level entries={roots} manager={null} depth={0} />
      </div>
    </section>
  );
}
