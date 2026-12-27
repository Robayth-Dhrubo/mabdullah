import { leadership, officeTeam } from "@/lib/company";
import {
  teamDocument,
  teamFields,
  teamRecord,
  teamTarget,
} from "@/lib/schemas";
import {
  emptyProfile,
  type PublicProfile,
  type TeamDirectory,
  type TeamProfile,
} from "@/lib/team";
import { validUpload } from "./file-check";
import type { Actor, Repository, UploadedFile } from "./repository";

const [owner, representative] = leadership;
const original = [
  {
    ...owner!,
    id: "mahbub-alam",
    highlight: "Guest on Channel One and Desh TV in 2026, on jobs abroad",
  },
  ...officeTeam,
  {
    ...representative!,
    id: "mehedi-hasan-shayem",
    department: "Overseas representatives",
  },
];

/** Seed only a missing row. An intentionally empty directory must stay empty. */
export function initialTeam(): TeamDirectory {
  return {
    revision: null,
    members: original.map((p) => ({
      ...emptyProfile,
      ...p,
      role: p.role ?? "",
      reportsTo: p.id === original[0]!.id ? null : original[0]!.id,
      photo: p.photo ? null : "",
      published: true,
    })),
  };
}

export function withPortrait(person: TeamProfile): TeamProfile {
  return {
    ...person,
    photo:
      person.photo ?? original.find((p) => p.id === person.id)?.photo ?? "",
  };
}

export function publicTeam({ members }: TeamDirectory): PublicProfile[] {
  return members
    .filter((p) => p.published)
    .map((person) => {
      const { published: _published, ...profile } = withPortrait(person);
      return profile;
    });
}

export const teamConflict =
  "The team changed while you were editing. Reload the page and try again.";

/** Check the whole graph, including hidden entries and indirect cycles. */
export function checkTeam(members: TeamProfile[]) {
  const byId = new Map(members.map((p) => [p.id, p]));
  if (byId.size !== members.length) throw new Error("Duplicate team member.");
  const checked = new Set<string>();
  for (const person of members) {
    let current = person;
    const path = new Set<string>();
    while (current.reportsTo && !checked.has(current.id)) {
      if (path.has(current.id)) {
        throw new Error(
          "A person cannot report to themselves or someone below them.",
        );
      }
      path.add(current.id);
      const parent = byId.get(current.reportsTo);
      if (!parent)
        throw new Error("Choose an existing manager or select No manager.");
      if (current.published && !parent.published) {
        throw new Error(
          "Published members need a published manager. Publish the manager first or reassign their reports.",
        );
      }
      current = parent;
    }
    for (const id of path) checked.add(id);
  }
}

export function readTeam(value: unknown): TeamDirectory {
  const team = teamDocument.parse(value);
  checkTeam(team.members);
  return team;
}

async function currentTeam(
  repo: Repository,
  revision: string | null,
  id: string | null,
) {
  const team = await repo.getTeam();
  if (team.revision !== revision) throw new Error(teamConflict);
  const existing = team.members.find((p) => p.id === id);
  if (id && !existing)
    throw new Error("This team member no longer exists. Reload the page.");
  return { members: team.members, existing };
}

export async function saveTeamMember(
  repo: Repository,
  actor: Actor,
  form: FormData,
) {
  const { id, revision } = teamTarget
    .extend({ id: teamTarget.shape.id.nullable() })
    .parse({
      id: form.get("id") || null,
      revision: form.get("revision") || null,
    });
  const { members, existing } = await currentTeam(repo, revision, id);
  // The imported office profile without a job title can still be assigned
  // a manager. Once confirmed, the role must remain filled in.
  const fields =
    existing?.role === ""
      ? teamFields.extend({ role: teamRecord.shape.role })
      : teamFields;
  const values = fields.parse({
    name: form.get("name"),
    role: form.get("role"),
    reportsTo: form.get("reportsTo") || null,
    department: form.get("department") ?? "",
    bio: form.get("bio") ?? "",
    education: form.get("education") ?? "",
    highlight: form.get("highlight") ?? "",
    phone: form.get("phone") ?? "",
    email: form.get("email") ?? "",
    published: form.get("published") === "true",
  });
  const person: TeamProfile = {
    ...values,
    id: id ?? crypto.randomUUID(),
    photo: existing && form.get("removePhoto") !== "true" ? existing.photo : "",
  };
  const next = existing
    ? members.map((p) => (p.id === id ? person : p))
    : [...members, person];
  checkTeam(next);

  let upload: UploadedFile | null = null;
  const file = form.get("photo");
  if (file instanceof File && file.size > 0) {
    if (file.size > 4 * 1024 * 1024)
      throw new Error("Choose a photo up to 4 MB.");
    upload = {
      name: file.name,
      type: file.type,
      size: file.size,
      bytes: new Uint8Array(await file.arrayBuffer()),
    };
    if (!validUpload(upload, "image"))
      throw new Error("Choose a valid JPEG, PNG or WebP photo.");
  }
  await repo.writeTeam(
    actor,
    { revision, members: next },
    {
      action: id ? "team.update" : "team.create",
      id: person.id,
      upload,
      retiredPhoto: upload || !person.photo ? (existing?.photo ?? null) : null,
    },
  );
}

export async function deleteTeamMember(
  repo: Repository,
  actor: Actor,
  input: unknown,
) {
  const { id, revision } = teamTarget.parse(input);
  const { members, existing } = await currentTeam(repo, revision, id);
  if (members.some((p) => p.reportsTo === id)) {
    throw new Error(
      "Reassign this person's direct reports before removing their profile.",
    );
  }
  await repo.writeTeam(
    actor,
    { revision, members: members.filter((p) => p.id !== id) },
    {
      action: "team.delete",
      id,
      upload: null,
      retiredPhoto: existing?.photo ?? null,
    },
  );
}
