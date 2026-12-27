import { GraduationCap, Mail, Phone, Star } from "lucide-react";
import { OrganizationTree, MemberLabel } from "@/components/organization-tree";
import { TeamPortrait } from "@/components/team-portrait";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useT } from "@/lib/i18n";
import type { Branch, PublicProfile } from "@/lib/team";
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
        <MemberLabel person={p} intro={manager ? "" : p.bio} />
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

export function TeamTree({ people }: { people: PublicProfile[] }) {
  if (!people.length) return null;
  return (
    <div className="org-public">
      <OrganizationTree
        quiet
        people={people}
        renderCard={(node, manager) => (
          <Profile node={node} manager={manager} />
        )}
      />
    </div>
  );
}
