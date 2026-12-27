import { readFileSync } from "node:fs";
import { describe, it, expect, vi } from "vitest";
import { MemoryRepository } from "@/server/repository-memory";
import { SupabaseRepository } from "@/server/repository-supabase";
import {
  deleteTeamMember,
  initialTeam,
  publicTeam,
  readTeam,
  saveTeamMember,
} from "@/server/team";
import {
  teamTree,
  managerChoices,
  type TeamDirectory,
  type TeamProfile,
} from "@/lib/team";
import { serviceClient } from "@/server/supabase";

vi.mock("@/server/supabase", () => ({ serviceClient: vi.fn() }));

function profile(
  data: Partial<TeamProfile> = {},
  revision: string | null = null,
) {
  const form = new FormData();
  for (const [key, value] of Object.entries({
    name: "Test member",
    role: "Coordinator",
    published: true,
    ...data,
    revision,
  })) {
    if (value !== null) form.set(key, String(value));
  }
  return form;
}

describe("Team directory", () => {
  it("puts the proprietor above the original team, with the unconfirmed role and bundled portraits", async () => {
    const team = initialTeam();
    const [top, ...others] = teamTree(team.members);
    expect(others).toHaveLength(0);
    expect(top?.person.name).toBe("Md Mahbub Alam");
    expect(top?.reports).toHaveLength(5);
    const [lead] = publicTeam(team);
    expect(lead?.photo).toBeTruthy();
    expect(lead?.education).toContain("Jagannath");
    expect(lead?.highlight).toContain("Channel One");
    expect(
      readTeam({ ...team, revision: crypto.randomUUID() }).members,
    ).toEqual(team.members);
    const repo = new MemoryRepository();
    const pending = team.members.find((p) => !p.role)!;
    await saveTeamMember(
      repo,
      null,
      profile({ ...pending, reportsTo: lead!.id }),
    );
    const updated = publicTeam(await repo.getTeam()).find(
      (p) => p.id === pending.id,
    );
    expect(updated?.photo).toBeTruthy();
    expect(updated?.reportsTo).toBe(lead!.id);
    expect(updated?.role).toBe("");
  });
  it("keeps hidden profiles off the public site and all sign-ins out of the directory", async () => {
    const repo = new MemoryRepository();
    const staff = await repo.listStaff();
    const data = profile({
      published: false,
      email: "work@example.org",
      bio: "Hidden profile",
    });
    data.set("administrator", "true");
    await saveTeamMember(repo, null, data);
    const team = await repo.getTeam();
    expect(team.members).toHaveLength(7);
    expect(JSON.stringify(publicTeam(team))).not.toMatch(
      /work@example|Hidden profile|dev@example|administrator|published/,
    );
    expect(await repo.listStaff()).toEqual(staff);
    const member = team.members.at(-1)!;
    await saveTeamMember(
      repo,
      null,
      profile({ ...member, published: true }, team.revision),
    );
    expect(publicTeam(await repo.getTeam()).at(-1)).toMatchObject({
      email: "work@example.org",
      name: "Test member",
    });
  });
  it("moves a whole branch and excludes every descendant from the manager list", async () => {
    const repo = new MemoryRepository();
    const [head, manager, other] = (await repo.getTeam()).members as [
      TeamProfile,
      TeamProfile,
      TeamProfile,
    ];
    await saveTeamMember(repo, null, profile({ reportsTo: manager.id }));
    let state = await repo.getTeam();
    const employee = state.members.at(-1)!;
    await saveTeamMember(
      repo,
      null,
      profile({ ...manager, reportsTo: head.id }, state.revision),
    );
    state = await repo.getTeam();
    expect(
      managerChoices(state.members, head.id).map((p) => p.id),
    ).not.toContain(employee.id);
    for (const reportsTo of [head.id, employee.id, "missing"]) {
      await expect(
        saveTeamMember(
          repo,
          null,
          profile({ ...head, reportsTo }, state.revision),
        ),
      ).rejects.toThrow(/report|manager/);
    }
    await expect(
      deleteTeamMember(repo, null, {
        id: manager.id,
        revision: state.revision,
      }),
    ).rejects.toThrow(/Reassign/);
    await expect(
      saveTeamMember(
        repo,
        null,
        profile({ ...manager, published: false }, state.revision),
      ),
    ).rejects.toThrow(/published manager/);
    await saveTeamMember(
      repo,
      null,
      profile(
        { ...manager, name: "New display name", reportsTo: other.id },
        state.revision,
      ),
    );
    const roots = teamTree(publicTeam(await repo.getTeam()));
    const moved = roots[0]!.reports.find((row) => row.person.id === other.id)!
      .reports[0]!;
    expect(moved.person.name).toBe("New display name");
    expect(moved.reports[0]?.person.id).toBe(employee.id);
  });
  it("rejects stale edits, blank roles, bad contacts and forged image files", async () => {
    const repo = new MemoryRepository();
    for (const invalid of [
      { role: " " },
      { email: "not-an-email" },
      { phone: "--" },
      { name: " " },
    ]) {
      await expect(
        saveTeamMember(repo, null, profile(invalid)),
      ).rejects.toThrow();
    }
    const data = profile();
    // jsdom's File lacks the arrayBuffer method supplied by the server.
    const jpeg = (bytes: Uint8Array<ArrayBuffer>) =>
      Object.assign(new File([bytes], "photo.jpg", { type: "image/jpeg" }), {
        arrayBuffer: async () => bytes.buffer,
      });
    data.set("photo", jpeg(new Uint8Array([1, 2, 3])));
    await expect(saveTeamMember(repo, null, data)).rejects.toThrow(
      /valid JPEG/,
    );
    data.set(
      "photo",
      jpeg(new Uint8Array(readFileSync("src/assets/team/rakib-hosen.jpg"))),
    );
    await saveTeamMember(repo, null, data);
    expect(publicTeam(await repo.getTeam()).at(-1)?.photo).toMatch(
      /^data:image\/jpeg/,
    );
    await expect(saveTeamMember(repo, null, profile())).rejects.toThrow(
      /changed/,
    );
    const team = await repo.getTeam();
    await deleteTeamMember(repo, null, {
      id: team.members.at(-1)!.id,
      revision: team.revision,
    });
    expect((await repo.getTeam()).members).toHaveLength(6);
  });
});

describe("Supabase team storage", () => {
  it("separates contact settings, guards initial insert and checks the revision on later writes", async () => {
    let stored: TeamDirectory | null = null;
    const audit = vi.fn();
    const eq = vi.fn();
    let conflict = false;
    const client = {
      storage: { from: () => ({}) },
      from: (table: string) => {
        if (table === "audit_log") return { insert: audit };
        expect(table).toBe("site_settings");
        let changing: TeamDirectory | null = null;
        const query = {
          select: () => query,
          eq: (field: string, value: string) => {
            eq(field, value);
            return query;
          },
          insert: (row: { key: string; value: TeamDirectory }) => {
            expect(row.key).toBe("team");
            expect(stored).toBe(null);
            changing = row.value;
            return query;
          },
          update: (row: { key: string; value: TeamDirectory }) => {
            changing = row.value;
            return query;
          },
          maybeSingle: async () => {
            if (!changing)
              return { data: stored ? { value: stored } : null, error: null };
            if (conflict) return { data: null, error: null };
            stored = changing;
            return { data: { key: "team" }, error: null };
          },
        };
        return query;
      },
    };
    vi.mocked(serviceClient).mockReturnValue(
      client as unknown as ReturnType<typeof serviceClient>,
    );
    const repo = new SupabaseRepository();
    await saveTeamMember(repo, { id: "editor" }, profile());
    const first = await repo.getTeam();
    expect(first.members).toHaveLength(7);
    expect(audit).toHaveBeenCalledWith(
      expect.objectContaining({ action: "team.create", actor: "editor" }),
    );
    conflict = true;
    await expect(
      saveTeamMember(repo, null, profile({}, first.revision)),
    ).rejects.toThrow(/changed/);
    expect(eq).toHaveBeenCalledWith("value->>revision", first.revision);
    expect(eq).toHaveBeenCalledWith("key", "team");
    expect(audit).toHaveBeenCalledTimes(1);
    expect(await repo.getTeam()).toEqual(first);
  });
});
