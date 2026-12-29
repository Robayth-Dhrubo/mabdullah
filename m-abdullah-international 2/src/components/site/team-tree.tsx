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
import mehediCutout from "@/assets/team/mehedi-hasan-shayem-cutout.webp";
import proprietorCutout from "@/assets/team/mahbub-alam-cutout.webp";
import rakib from "@/assets/team/rakib-hosen.jpg";
import rakibCutout from "@/assets/team/rakib-hosen-cutout.webp";
import shakib from "@/assets/team/shakib-hasan.jpg";
import shakibCutout from "@/assets/team/shakib-hasan-cutout.webp";
import sohrab from "@/assets/team/sohrab-uddin.jpg";
import sohrabCutout from "@/assets/team/sohrab-uddin-cutout.webp";
import tuhin from "@/assets/team/tuhin-hossen.jpg";
import tuhinCutout from "@/assets/team/tuhin-hossen-cutout.webp";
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
 * The same portraits without their background, so that a head can rise above
 * the coloured square. A picture uploaded in the staff portal has no such copy
 * and fills the square instead.
 */
const cutouts: Record<string, string> = {
  [proprietor]: proprietorCutout,
  [mehedi]: mehediCutout,
  [rakib]: rakibCutout,
  [shakib]: shakibCutout,
  [sohrab]: sohrabCutout,
  [tuhin]: tuhinCutout,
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

/** A person in front of a coloured square, head and shoulders above it. */
function Figure({ person: p }: { person: PublicProfile }) {
  const cutout = p.photo && cutouts[p.photo];
  return (
    <div className="person-figure">
      {cutout ? (
        <img
          src={cutout}
          alt=""
          loading="lazy"
          decoding="async"
          className="person-cutout"
        />
      ) : (
        <TeamPortrait name={p.name} photo={p.photo} className="person-framed" />
      )}
    </div>
  );
}

/** The owner in one piece, for the other pages that show him. */
export function Owner({ name, role }: { name: string; role: string }) {
  const tr = useT();
  return (
    <figure className="owner">
      <div className="person-figure">
        <img
          src={proprietorCutout}
          alt={tr(role)}
          width={1175}
          height={848}
          loading="lazy"
          decoding="async"
          className="person-cutout"
        />
      </div>
      <figcaption className="mt-5">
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

/** The person at the top of the tree. */
function Lead({ person: p }: { person: PublicProfile }) {
  const tr = useT();
  return (
    <article className="lead" data-reveal="block">
      <Figure person={p} />
      <div className="lead-words">
        <h3 className="text-balance text-[clamp(2.1rem,3vw,2.75rem)] !font-light leading-[1.04] tracking-[-.045em] text-deep">
          <bdi translate="no">{p.name}</bdi>
        </h3>
        <p className="mt-2.5 text-xl font-semibold">
          {tr(p.role || "Office team")}
        </p>
        {p.bio && (
          <p className="mt-4 whitespace-pre-line text-lg leading-relaxed">
            {tr(p.bio)}
          </p>
        )}
        <Details person={p} className="mt-5 border-t border-deep/25 pt-5" />
      </div>
    </article>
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

/** Only what the card itself does not say already is worth opening. */
const hasMore = (p: PublicProfile) =>
  Boolean(
    p.bio || p.education || p.highlight || p.email || p.phone || p.department,
  );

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
  const card = (label: ReactNode, more?: ReactNode) => (
    <article className="tree-card group">
      <Figure person={p} />
      <div className="min-w-0 flex-1 py-3">
        <div className="flex items-start justify-between gap-3">
          <h3 className="min-w-0 text-lg leading-tight sm:text-xl">{label}</h3>
          {more}
        </div>
        <p className="mt-1 leading-snug text-primary">{role}</p>
      </div>
    </article>
  );
  if (!hasMore(p)) return card(name);
  return (
    <Dialog>
      {card(
        <DialogTrigger
          className="text-start after:absolute after:inset-0"
          aria-label={tr("View profile") + " · " + p.name}
        >
          {name}
        </DialogTrigger>,
        <span
          aria-hidden
          className="-my-0.5 grid size-8 shrink-0 place-items-center rounded-full bg-panel text-ink transition-colors group-hover:bg-ink group-hover:text-background"
        >
          <Plus className="size-5" />
        </span>,
      )}
      <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] gap-5 overflow-y-auto rounded-3xl bg-card p-6 [overflow-wrap:anywhere] sm:rounded-3xl sm:p-8">
        <div className="person mx-auto w-full max-w-56">
          <Figure person={p} />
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
      {heads.map(({ person, reports }) => (
        <Tree key={person.id} wide={across(reports)}>
          <Lead person={person} />
          <Level nodes={reports} manager={person} />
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
