import { GraduationCap, Mail, Phone, Star } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

import proprietor from "@/assets/company/mahbub-alam.jpg";
import atHisDesk from "@/assets/company/mahbub-alam-portrait.jpg";
import { TeamPortrait } from "@/components/team-portrait";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useT } from "@/lib/i18n";
import { teamTree, type Branch, type PublicProfile } from "@/lib/team";
import { tel } from "./blocks";

type TeamNode = Branch<PublicProfile>;

/** Education, press and contact details, whichever a person has. */
function Details({ person: p }: { person: PublicProfile }) {
  const tr = useT();
  const rows: [typeof Mail, ReactNode][] = [];
  if (p.education) rows.push([GraduationCap, tr(p.education)]);
  if (p.highlight) rows.push([Star, tr(p.highlight)]);
  const link = (href: string, text: string) => (
    <a
      className="font-semibold text-primary hover:underline"
      href={href}
      dir="ltr"
      translate="no"
    >
      {text}
    </a>
  );
  if (p.email) rows.push([Mail, link("mailto:" + p.email, p.email)]);
  if (p.phone) rows.push([Phone, link(tel(p.phone), p.phone)]);
  if (!rows.length) return null;
  return (
    <ul className="space-y-3 border-t pt-5 text-start leading-relaxed">
      {rows.map(([Icon, value], i) => (
        <li key={i} className="flex items-start gap-3">
          <Icon
            aria-hidden
            strokeWidth={1.6}
            className="mt-0.5 size-5 shrink-0 text-primary"
          />
          <span className="min-w-0">{value}</span>
        </li>
      ))}
    </ul>
  );
}

/** The person at the top of the company: everything about them is in view. */
function Lead({ person: p }: { person: PublicProfile }) {
  const tr = useT();
  return (
    <article className="relative z-1 grid overflow-hidden rounded-[1.75rem] bg-white shadow-lift md:grid-cols-[1.1fr_1fr]">
      <TeamPortrait
        name={p.name}
        photo={p.photo === proprietor ? atHisDesk : p.photo}
        className="team-lead-photo aspect-[5/4] w-full rounded-none text-7xl md:aspect-auto md:min-h-[27rem]"
      />
      <div className="flex flex-col justify-center gap-6 p-6 sm:p-9 lg:p-12">
        <div>
          <h2 className="text-[clamp(1.95rem,3.4vw,3.1rem)] font-normal leading-[1.1] text-ink">
            <bdi translate="no">{p.name}</bdi>
          </h2>
          <p className="mt-3 text-lg font-semibold text-primary">
            {tr(p.role || "Office team")}
          </p>
        </div>
        {p.bio && (
          <p className="whitespace-pre-line text-lg leading-relaxed text-muted-foreground">
            {tr(p.bio)}
          </p>
        )}
        <Details person={p} />
      </div>
    </article>
  );
}

function Member({
  node: { person: p, reports },
  manager,
}: {
  node: TeamNode;
  manager: PublicProfile | null;
}) {
  const tr = useT();
  const role = tr(p.role || "Office team");
  return (
    <Dialog>
      <DialogTrigger
        className="team-member group block w-full text-center"
        aria-label={tr("View profile") + " · " + p.name}
      >
        <TeamPortrait name={p.name} photo={p.photo} className="team-photo" />
        <bdi
          translate="no"
          className="mt-4 block font-display text-lg leading-snug text-ink group-hover:text-primary lg:text-xl"
        >
          {p.name}
        </bdi>
        <span className="mt-1 block text-[0.9375rem] font-semibold leading-snug text-primary">
          {role}
        </span>
      </DialogTrigger>
      <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] gap-5 overflow-y-auto rounded-3xl bg-card p-6 [overflow-wrap:anywhere] sm:rounded-3xl sm:p-8">
        <div className="flex flex-col items-center gap-2 text-center">
          <TeamPortrait
            name={p.name}
            photo={p.photo}
            className="team-photo mb-2 !w-40"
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
        <Details person={p} />
        {(manager || reports.length > 0) && (
          <dl className="space-y-3 rounded-xl bg-secondary p-4 text-sm">
            {[
              { label: "Reports to", list: manager ? [manager] : [] },
              { label: "Direct reports", list: reports.map((r) => r.person) },
            ]
              .filter(({ list }) => list.length)
              .map(({ label, list }) => (
                <div key={label}>
                  <dt className="font-semibold text-primary">{tr(label)}</dt>
                  {list.map((person) => (
                    <dd key={person.id} className="mt-1">
                      <bdi translate="no">{person.name}</bdi>
                      {person.role && " · " + tr(person.role)}
                    </dd>
                  ))}
                </div>
              ))}
          </dl>
        )}
      </DialogContent>
    </Dialog>
  );
}

/** Up to six people stand on one line below their manager; more than that wrap. */
function Row({
  nodes,
  manager,
}: {
  nodes: TeamNode[];
  manager: PublicProfile | null;
}) {
  const n = nodes.length;
  return (
    <ul
      className="team-row"
      data-line={manager ? "" : undefined}
      data-wraps={n > 6 ? "" : undefined}
      style={
        {
          "--two": Math.min(n, 2),
          "--three": Math.min(n, 3),
          "--row": n > 6 ? 5 : n,
        } as CSSProperties
      }
    >
      {nodes.map((node) => (
        <li key={node.person.id}>
          <Member node={node} manager={manager} />
        </li>
      ))}
    </ul>
  );
}

/** Everybody further down the tree who has a team of their own. */
function managersBelow(nodes: TeamNode[]): TeamNode[] {
  return nodes.flatMap((node) => [
    ...(node.reports.length ? [node] : []),
    ...managersBelow(node.reports),
  ]);
}

/** The company from the top down: one person, a line, and the people below. */
export function TeamTree({ people }: { people: PublicProfile[] }) {
  const tr = useT();
  const roots = teamTree(people);
  const heads = roots.filter(({ reports }) => reports.length);
  const others = roots.filter(({ reports }) => !reports.length);
  if (!people.length) return null;
  return (
    <section className="team-tree">
      <div className="container-x space-y-16">
        {heads.map((head) => (
          <div key={head.person.id}>
            <Lead person={head.person} />
            <Row nodes={head.reports} manager={head.person} />
            {managersBelow(head.reports).map(({ person, reports }) => (
              <div key={person.id} className="mt-16 text-center">
                <p className="eyebrow text-primary">{tr("Reports to")}</p>
                <h3 className="mt-2 text-2xl font-normal text-ink">
                  <bdi translate="no">{person.name}</bdi>
                </h3>
                <Row nodes={reports} manager={person} />
              </div>
            ))}
          </div>
        ))}
        {others.length > 0 && <Row nodes={others} manager={null} />}
      </div>
    </section>
  );
}
