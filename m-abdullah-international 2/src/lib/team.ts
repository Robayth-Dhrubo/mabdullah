import type { z } from "zod";
import type { teamFields, teamRecord } from "./schemas";

export type TeamFields = z.infer<typeof teamFields>;
export type TeamProfile = z.infer<typeof teamRecord>;
export type PublicProfile = Omit<TeamProfile, "published">;
export type TeamDirectory = {
  revision: string | null;
  members: TeamProfile[];
};

export const emptyProfile: TeamFields = {
  name: "",
  role: "",
  reportsTo: null,
  department: "",
  bio: "",
  education: "",
  highlight: "",
  email: "",
  phone: "",
  published: false,
};

/** Match both the entered job title and its visible translation. */
export function searchTeam(
  members: PublicProfile[],
  query: string,
  translate: (text: string) => string,
) {
  const term = query.trim().toLowerCase();
  if (!term) return members;
  return members.filter((p) =>
    [
      p.name,
      p.role,
      p.department,
      translate(p.role || "Office team"),
      p.department && translate(p.department),
    ]
      .join(" ")
      .toLowerCase()
      .includes(term),
  );
}

type Position = Pick<TeamProfile, "id" | "reportsTo">;
export type Branch<T> = { person: T; reports: Branch<T>[] };

/** The same ordered forest powers the editor and the public chart. */
export function teamTree<T extends Position>(members: T[]): Branch<T>[] {
  const nodes = new Map<string, Branch<T>>();
  for (const person of members) nodes.set(person.id, { person, reports: [] });
  const roots: Branch<T>[] = [];
  for (const node of nodes.values()) {
    const parent = node.person.reportsTo && nodes.get(node.person.reportsTo);
    if (parent) parent.reports.push(node);
    else roots.push(node);
  }
  return roots;
}

/** Neither a person nor anyone below them can be their manager. */
export function managerChoices(members: TeamProfile[], id: string | null) {
  if (!id) return members;
  const children = new Map<string, string[]>();
  for (const p of members) {
    if (!p.reportsTo) continue;
    const list = children.get(p.reportsTo) ?? [];
    list.push(p.id);
    children.set(p.reportsTo, list);
  }
  const excluded = new Set([id]);
  for (const current of excluded) {
    for (const child of children.get(current) ?? []) excluded.add(child);
  }
  return members.filter((p) => !excluded.has(p.id));
}
