import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import {
  accessPresets,
  type Access,
  allows,
  areaInfo,
  areas,
  covers,
  describeAccess,
  fromPermissions,
  tidyAccess,
  toPermissions,
} from "@/lib/access";
import { newStaffSchema, staffInputSchema } from "@/lib/schemas";
import { MemoryRepository } from "@/server/repository-memory";
import { temporaryPassword } from "@/server/temporary-password";

const person = (access: Access, administrator = false) => ({
  administrator,
  access,
});

describe("what one person may open", () => {
  it("opens only what was given, at the level it was given", () => {
    const desk = person({ applications: "view", notices: "edit" });
    expect(allows(desk, "applications")).toBe(true);
    expect(allows(desk, "applications", "edit")).toBe(false);
    expect(allows(desk, "notices", "edit")).toBe(true);
    for (const area of areas)
      if (area !== "applications" && area !== "notices")
        expect(allows(desk, area), area).toBe(false);
  });

  it("does not open CVs because applications are open", () => {
    expect(allows(person({ applications: "edit" }), "cvs")).toBe(false);
  });

  it("gives an administrator everything, and a new person nothing", () => {
    for (const area of areas) {
      expect(allows(person({}, true), area, "edit")).toBe(true);
      expect(allows(person({}), area)).toBe(false);
    }
    expect(describeAccess(person({}))).toBe("No access yet");
    expect(describeAccess(person({}, true))).toBe("Full access");
  });
});

describe("handing out access", () => {
  const manager = person({ staff: "edit", notices: "edit", jobs: "view" });

  it("lets nobody give or touch more than they have", () => {
    expect(covers(manager, person({ notices: "edit" }))).toBe(true);
    expect(covers(manager, person({ jobs: "view" }))).toBe(true);
    expect(covers(manager, person({ jobs: "edit" }))).toBe(false);
    expect(covers(manager, person({ cvs: "view" }))).toBe(false);
    expect(covers(manager, person({}, true))).toBe(false);
  });

  it("lets an administrator do both", () => {
    expect(covers(person({}, true), person({}, true))).toBe(true);
  });
});

describe("what is stored", () => {
  it("survives the way to the database and back", () => {
    const access: Access = {
      applications: "view",
      cvs: "view",
      jobs: "edit",
      audit: "view",
    };
    expect(fromPermissions(toPermissions(access))).toEqual(access);
  });

  it("ignores anything it does not know", () => {
    expect(
      fromPermissions(["jobs:delete", "everything:edit", "__proto__:edit", 7]),
    ).toEqual({});
    expect(fromPermissions(null)).toEqual({});
  });

  it("drops a CV without its application, and changes where there are none", () => {
    expect(tidyAccess({ cvs: "view" })).toEqual({});
    expect(tidyAccess({ audit: "edit" })).toEqual({ audit: "view" });
  });

  it("uses entries the database accepts, and only those", () => {
    const schema = readFileSync("docs/backend/schema.sql", "utf8");
    const change = readFileSync("docs/backend/staff-access.sql", "utf8");
    const list = (sql: string) =>
      [
        ...sql
          .slice(sql.indexOf("permissions <@ array["))
          .split("]")[0]!
          .matchAll(/'([a-z]+:[a-z]+)'/g),
      ].map((match) => match[1]);
    const possible = areas.flatMap((area) =>
      areaInfo[area].viewOnly
        ? [area + ":view"]
        : [area + ":view", area + ":edit"],
    );
    expect(list(schema).sort()).toEqual(possible.sort());
    expect(list(change).sort()).toEqual(possible.sort());
    for (const sql of [schema, change])
      for (const [, area] of sql.matchAll(/staff_can\('([a-z]+)'/g))
        expect(areas).toContain(area);
  });
});

describe("the staff form", () => {
  const base = {
    fullName: "Rahim Uddin",
    jobTitle: "Office assistant",
    administrator: false,
    access: { notices: "edit" },
  };
  it("takes any job title and refuses unknown access", () => {
    expect(staffInputSchema.safeParse(base).success).toBe(true);
    for (const access of [{ notices: "delete" }, { everything: "edit" }])
      expect(staffInputSchema.safeParse({ ...base, access }).success).toBe(
        false,
      );
  });
  it("keeps one spelling of an email address", () => {
    expect(
      newStaffSchema.parse({ ...base, email: " Rahim@Example.COM " }).email,
    ).toBe("rahim@example.com");
  });
  it("offers starting points that hold together", () => {
    for (const { access } of accessPresets)
      expect(tidyAccess(access)).toEqual(access);
  });
  it("adds nobody twice", async () => {
    const repo = new MemoryRepository();
    const input = newStaffSchema.parse({ ...base, email: "a@example.com" });
    await repo.addStaff(null, input);
    await expect(repo.addStaff(null, input)).rejects.toThrow("already");
  });
});

it("makes temporary passwords that are hard to guess and easy to read out", () => {
  const made = Array.from({ length: 300 }, temporaryPassword);
  expect(new Set(made).size).toBe(300);
  for (const password of made) {
    expect(password).toMatch(/^[A-Za-z2-9]{4}-[A-Za-z2-9]{4}-[A-Za-z2-9]{4}$/);
    expect(password).toMatch(/[A-Z]/);
    expect(password).toMatch(/[a-z]/);
    expect(password).toMatch(/[2-9]/);
    expect(password).not.toMatch(/[0O1lIio]/);
  }
});
