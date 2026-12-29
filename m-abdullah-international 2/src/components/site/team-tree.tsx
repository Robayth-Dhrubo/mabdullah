import {
  ArrowUpRight,
  GraduationCap,
  Mail,
  Phone,
  Plus,
  Star,
} from "lucide-react";
import type { CSSProperties, ReactNode } from "react";

import proprietor from "@/assets/company/mahbub-alam.jpg";
import mehedi from "@/assets/team/mehedi-hasan-shayem.jpg";
import mehediRound from "@/assets/team/mehedi-hasan-shayem-round.webp";
import proprietorRound from "@/assets/team/mahbub-alam-round.webp";
import rakib from "@/assets/team/rakib-hosen.jpg";
import rakibRound from "@/assets/team/rakib-hosen-round.webp";
import shakib from "@/assets/team/shakib-hasan.jpg";
import shakibRound from "@/assets/team/shakib-hasan-round.webp";
import sohrab from "@/assets/team/sohrab-uddin.jpg";
import sohrabRound from "@/assets/team/sohrab-uddin-round.webp";
import tuhin from "@/assets/team/tuhin-hossen.jpg";
import tuhinRound from "@/assets/team/tuhin-hossen-round.webp";
import { TeamPortrait } from "@/components/team-portrait";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ownedCompanies } from "@/lib/businesses";
import { useLocalPath, useT } from "@/lib/i18n";
import { teamTree, type Branch, type PublicProfile } from "@/lib/team";
import { tel } from "./blocks";

type TeamNode = Branch<PublicProfile>;

/**
 * The same portraits cut to a circle, every face equally large. A picture
 * uploaded in the staff portal has no such copy and fills the circle itself.
 */
const rounds: Record<string, string> = {
  [proprietor]: proprietorRound,
  [mehedi]: mehediRound,
  [rakib]: rakibRound,
  [shakib]: shakibRound,
  [sohrab]: sohrabRound,
  [tuhin]: tuhinRound,
};

/** Education, press and contact details, whichever a person has. */
function Details({
  person: p,
  className = "",
}: {
  person: PublicProfile;
  className?: string;
}) {
  const tr = useT();
  const rows: [typeof Mail, ReactNode][] = [];
  if (p.education) rows.push([GraduationCap, tr(p.education)]);
  if (p.highlight) rows.push([Star, tr(p.highlight)]);
  const link = (href: string, text: string) => (
    <a
      className="font-semibold underline-offset-4 hover:underline"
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
    <ul className={"space-y-3 text-start leading-relaxed " + className}>
      {rows.map(([Icon, value], i) => (
        <li key={i} className="flex items-start gap-3">
          <Icon
            aria-hidden
            strokeWidth={1.6}
            className="mt-0.5 size-5 shrink-0"
          />
          <span className="min-w-0">{value}</span>
        </li>
      ))}
    </ul>
  );
}

function Portrait({ person: p }: { person: PublicProfile }) {
  return (
    <TeamPortrait
      name={p.name}
      photo={(p.photo && rounds[p.photo]) || p.photo}
      className="portrait"
    />
  );
}

/** The owner by himself, for the other pages that show him. */
export function Owner({ name, role }: { name: string; role: string }) {
  const tr = useT();
  return (
    <figure className="text-center">
      <img
        src={proprietorRound}
        alt={tr(role)}
        width={480}
        height={480}
        loading="lazy"
        decoding="async"
        className="portrait mx-auto w-full max-w-[25rem] rounded-full"
      />
      <figcaption className="mt-7">
        <bdi
          translate="no"
          className="block font-display text-2xl font-medium text-ink"
        >
          {name}
        </bdi>
        <span className="mt-1 block text-lg text-muted-foreground">
          {tr(role)}
        </span>
      </figcaption>
    </figure>
  );
}

/** What the owner owns besides, each on its way to more. */
function Companies() {
  const tr = useT();
  const localPath = useLocalPath();
  return (
    <section>
      <h3 className="text-center text-2xl !font-normal">
        {tr("His companies")}
      </h3>
      <ul
        className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
        data-reveal="list"
      >
        {ownedCompanies.map(({ name, need }) => (
          <li key={name}>
            <a
              href={localPath("/related-businesses")}
              className="group flex h-full items-start justify-between gap-4 rounded-[1.5rem] bg-card p-5 transition-colors hover:bg-panel sm:p-6"
            >
              <span>
                <span className="block text-muted-foreground">{tr(need)}</span>
                <bdi
                  translate="no"
                  className="mt-1.5 block font-display text-xl leading-tight text-ink"
                >
                  {name}
                </bdi>
              </span>
              <ArrowUpRight
                aria-hidden
                className="size-5 shrink-0 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100"
              />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Only what the page itself does not say already is worth opening. */
const hasMore = (p: PublicProfile) =>
  Boolean(
    p.bio || p.education || p.highlight || p.email || p.phone || p.department,
  );

/** A round photograph, the name and the position. */
function Member({
  node: { person: p, reports },
  manager,
}: {
  node: TeamNode;
  manager: PublicProfile | null;
}) {
  const tr = useT();
  const role = tr(p.role || "Office team");
  const name = <bdi translate="no">{p.name}</bdi>;
  const shown = (label: ReactNode, more?: ReactNode) => (
    <article className="tree-person group">
      <span className="relative shrink-0">
        <Portrait person={p} />
        {more}
      </span>
      <div className="min-w-0">
        <h3 className="tree-name">{label}</h3>
        <p className="mt-1 leading-snug text-muted-foreground">{role}</p>
      </div>
    </article>
  );
  if (!hasMore(p)) return shown(name);
  return (
    <Dialog>
      {shown(
        <DialogTrigger
          className="cursor-pointer after:absolute after:inset-0"
          aria-label={tr("View profile") + " · " + p.name}
        >
          {name}
        </DialogTrigger>,
        <span aria-hidden className="tree-more">
          <Plus className="size-[55%]" />
        </span>,
      )}
      <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] gap-5 overflow-y-auto rounded-3xl bg-card p-6 [overflow-wrap:anywhere] sm:rounded-3xl sm:p-8">
        <div className="mx-auto w-40">
          <Portrait person={p} />
        </div>
        <div className="text-center">
          <DialogTitle className="font-display text-2xl text-ink">
            {name}
          </DialogTitle>
          <DialogDescription className="mt-1 text-base font-bold text-primary">
            {role}
          </DialogDescription>
          {p.department && (
            <p className="mt-1 text-sm text-muted-foreground">
              {tr(p.department)}
            </p>
          )}
        </div>
        {p.bio && (
          <p className="whitespace-pre-line leading-relaxed">{tr(p.bio)}</p>
        )}
        <Details person={p} className="border-t pt-5" />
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

/** How many people stand side by side at the foot of a branch. */
const across = (nodes: TeamNode[]): number =>
  nodes.reduce((sum, { reports }) => sum + (across(reports) || 1), 0);

/** Everybody one person leads, on the line that comes down from them. */
function Level({
  nodes,
  manager,
}: {
  nodes: TeamNode[];
  manager: PublicProfile;
}) {
  return (
    <TreeLevel>
      {nodes.map((node) => (
        <li
          key={node.person.id}
          style={{ "--span": across(node.reports) || 1 } as CSSProperties}
        >
          <Member node={node} manager={manager} />
          {node.reports.length > 0 && (
            <Level nodes={node.reports} manager={node.person} />
          )}
        </li>
      ))}
    </TreeLevel>
  );
}

/** One row of a tree. The line draws itself as the page reaches it. */
export function TreeLevel({ children }: { children: ReactNode }) {
  return (
    <ul className="tree-level" data-reveal="tree">
      {children}
    </ul>
  );
}

/**
 * A tree with room for this many side by side. More than six, or a narrow
 * screen, and the line runs down the side instead.
 */
export function Tree({
  wide,
  children,
}: {
  wide: number;
  children: ReactNode;
}) {
  return (
    <div
      className={"tree " + (wide <= 6 ? "tree-across" : "")}
      style={{ "--across": Math.max(wide, 3) } as CSSProperties}
    >
      {children}
    </div>
  );
}

/** The company from the top down: the owner, and a line to everybody else. */
export function TeamTree({ people }: { people: PublicProfile[] }) {
  const roots = teamTree(people);
  const heads = roots.filter(({ reports }) => reports.length);
  const others = roots.filter(({ reports }) => !reports.length);
  if (!people.length) return null;
  return (
    <div className="space-y-20 lg:space-y-28">
      {heads.map((head) => (
        <Tree key={head.person.id} wide={across(head.reports)}>
          <div className="tree-top">
            <Member node={head} manager={null} />
          </div>
          <Level nodes={head.reports} manager={head.person} />
        </Tree>
      ))}
      {others.length > 0 && (
        <ul className="tree-loose" data-reveal="list">
          {others.map((node) => (
            <li key={node.person.id}>
              <Member node={node} manager={null} />
            </li>
          ))}
        </ul>
      )}
      {people.some(({ photo }) => photo === proprietor) && <Companies />}
    </div>
  );
}
