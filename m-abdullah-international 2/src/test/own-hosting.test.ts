/**
 * The website on the company's own hosting (cPanel), against a real MariaDB.
 *
 * Skipped unless TEST_DATABASE_SOCKET points at one that may be emptied:
 *   TEST_DATABASE_SOCKET=/tmp/mdb.sock bun run test own-hosting
 */
import { existsSync, mkdtempSync, readFileSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

import type { LocalHost } from "@/server/local/host";

const socket = process.env["TEST_DATABASE_SOCKET"];
const kit = join(process.cwd(), "hosting/cpanel");
const address = "https://new.example.com";

const statements = (file: string) =>
  readFileSync(join(kit, file), "utf8")
    .replace(/^--.*$/gm, "")
    .split(/;\s*\n/)
    .map((one) => one.trim())
    .filter(Boolean);

describe.skipIf(!socket)("on the company's own hosting", () => {
  let host: LocalHost & { close(): Promise<void> };
  const load = async () => ({
    repository: (await import("@/server/db")).repository(),
    db: (await import("@/server/supabase")).serviceClient(),
    accounts: (await import("@/server/local/accounts")).accounts,
    serveFile: (await import("@/server/local/files")).serveFile,
    count: (await import("@/server/rate-limit")).count,
    translate: await import("@/server/translate"),
  });
  let site: Awaited<ReturnType<typeof load>>;
  const actor = { id: "" };

  beforeAll(async () => {
    const { openDatabase } = createRequire(import.meta.url)(
      join(kit, "host/database.js"),
    ) as { openDatabase(options: object): typeof host };
    const login = { socket, user: "root", password: "" };
    const setup = openDatabase({ ...login, name: "information_schema" });
    await setup.use(async (db) => {
      await db.run("drop database if exists website_test", []);
      await db.run("create database website_test", []);
    });
    await setup.close();
    host = Object.assign(openDatabase({ ...login, name: "website_test" }), {
      files: mkdtempSync(join(tmpdir(), "site-")),
      address,
      secret: "a test secret",
    });
    await host.use(async (db) => {
      for (const file of ["tables.sql", "content.sql"])
        for (const one of statements(file)) await db.run(one, []);
    });
    globalThis.__localHost = host;
    vi.resetModules();
    site = await load();
    const { data } = await site.accounts.admin.createUser({
      email: "Owner@Example.com",
      password: "first-password-1",
    });
    actor.id = data.user!.id;
    const { error } = await site.db.from("staff").insert({
      id: actor.id,
      full_name: "Owner",
      role: "super_admin",
      permissions: [],
    });
    expect(error).toBeNull();
  });

  afterAll(async () => {
    globalThis.__localHost = undefined;
    vi.resetModules();
    await host?.close();
  });

  const job = {
    slug: "welders",
    title: "Welders",
    countrySlug: "romania",
    categorySlug: "",
    status: "open" as const,
    vacancies: 4,
    summary: "O'Brien; -- ' \" \\ বাংলা 🙂",
    employer: "Harbour Works",
    employerPublished: false,
    salary: "",
    benefits: ["Food", 'A "quoted" one', "A \\ slash"],
    qualifications: [],
    experience: "",
    age: "",
    hours: "8",
    contract: "2 years",
    documents: ["Passport"],
    interview: "",
    deadline: "2030-05-01",
    posterUrl: "",
  };

  it("starts with the company's content and none of it invented", async () => {
    const { repository } = site;
    expect((await repository.adminListDestinations()).length).toBe(16);
    const notices = await repository.listNotices();
    expect(notices.length).toBe(6);
    expect(notices.some((notice) => notice.starter)).toBe(false);
    expect(await repository.listJobs()).toEqual([]);
    expect(await repository.listCourses()).toEqual([]);
    const settings = await repository.getSettings();
    expect(settings.intakeApproved).toBe(false);
    expect(settings.openingHours).toBeUndefined();
    expect((await repository.getTeam()).members.length).toBe(6);
  });

  it("saves a job exactly, changes it and deletes it", async () => {
    const { repository } = site;
    const [group] = await repository.adminListTradeGroups();
    const input = { ...job, categorySlug: group!.slug };
    const made = await repository.saveJob(actor, input);
    expect(made).toMatchObject({
      title: "Welders",
      country: "Romania",
      summary: job.summary,
      benefits: job.benefits,
      deadlineDate: "2030-05-01",
      vacancies: 4,
    });
    expect(made.employer).toBeUndefined();
    expect((await repository.listJobs()).map((one) => one.slug)).toEqual([
      "welders",
    ]);
    // The same address twice is refused and nothing is half saved.
    await expect(repository.saveJob(actor, input)).rejects.toThrow(
      /already exists/,
    );
    await repository.saveJob(actor, { ...input, status: "draft" }, made.id);
    expect(await repository.listJobs()).toEqual([]);
    expect(await repository.getJob("welders")).toBeNull();
    expect((await repository.adminListJobs())[0]).toMatchObject({
      status: "draft",
      employer: "Harbour Works",
    });
    await repository.deleteJob(actor, made.id!);
    expect(await repository.adminListJobs()).toEqual([]);
  });

  it("refuses to delete a country that is still used", async () => {
    const { repository } = site;
    const [group] = await repository.adminListTradeGroups();
    const made = await repository.saveJob(actor, {
      ...job,
      categorySlug: group!.slug,
    });
    const romania = (await repository.adminListDestinations()).find(
      (one) => one.slug === "romania",
    )!;
    await expect(
      repository.deleteDestination(actor, romania.id!),
    ).rejects.toThrow(/still used/);
    await repository.deleteJob(actor, made.id!);
  });

  it("shows notices between their dates only", async () => {
    const { repository, db } = site;
    const notice = {
      kind: "Office" as const,
      title: "Closed",
      body: "Two\nlines",
      countrySlug: "qatar",
      jobSlug: "",
      attachmentUrl: `${address}/files/attachments/office/1-a.pdf`,
      publish: true,
      publishOn: "",
      expiresAt: "",
    };
    const live = await repository.saveNotice(actor, notice);
    expect(live).toMatchObject({
      country: "Qatar",
      body: "Two\nlines",
      attachmentUrl: notice.attachmentUrl,
    });
    await repository.saveNotice(actor, {
      ...notice,
      title: "Later",
      publishOn: "2035-01-01",
    });
    const titles = (await repository.listNotices()).map((one) => one.title);
    expect(titles[0]).toBe("Closed");
    expect(titles).not.toContain("Later");
    // Addresses of uploads follow the site when it moves.
    const { rows } = await host.use((raw) =>
      raw.run(
        "select attachment_path as a from notices where title = 'Closed'",
        [],
      ),
    );
    expect(rows[0]!["a"]).toBe("site:/files/attachments/office/1-a.pdf");
    const { data } = await db
      .from("notices")
      .select("*")
      .eq("title", "Later")
      .single();
    await repository.deleteNotice(actor, data.id);
    await repository.deleteNotice(actor, live.id!);
  });

  it("keeps a CV private and hands it out for five minutes", async () => {
    const { repository, serveFile } = site;
    const [group] = await repository.adminListTradeGroups();
    const bytes = new TextEncoder().encode("%PDF-1.4 test %%EOF");
    const { reference } = await repository.createApplication(
      {
        fullName: "Test Person",
        phone: "+8801700000000",
        whatsapp: "",
        email: "",
        presentAddress: "Dhaka",
        countrySlug: "qatar",
        categorySlug: group!.slug,
        jobSlug: "",
        education: "SSC",
        experience: "Five years",
        languages: "",
        passportStatus: "valid",
      } as never,
      { name: "my cv.PDF", type: "application/pdf", size: bytes.length, bytes },
    );
    const [row] = await repository.listApplications("received");
    expect(row).toMatchObject({ reference, hasCv: true, country: "Qatar" });
    expect(await repository.lookupApplication(reference)).toMatchObject({
      stage: "received",
    });

    const url = (await repository.cvDownloadUrl(row!.id))!;
    expect(url.startsWith(`${address}/files/cvs/applications/`)).toBe(true);
    const answer = await serveFile(new Request(url));
    expect(answer.status).toBe(200);
    expect(await answer.text()).toBe("%PDF-1.4 test %%EOF");
    expect(answer.headers.get("content-disposition")).toMatch(/^attachment/);
    expect(answer.headers.get("cache-control")).toBe("private, no-store");

    // No link, a changed link, an old link and somebody else's file.
    const get = async (to: string) => (await serveFile(new Request(to))).status;
    expect(await get(url.split("?")[0]!)).toBe(404);
    expect(await get(url.replace(/.$/, (c) => (c === "0" ? "1" : "0")))).toBe(
      404,
    );
    expect(await get(url.replace(/until=\d+/, "until=9999999999"))).toBe(404);
    vi.setSystemTime(Date.now() + 301_000);
    expect(await get(url)).toBe(404);
    vi.useRealTimers();
    for (const path of [
      "cvs/../../settings.json",
      "media/../cvs/x",
      "media/%2e%2e/cvs/x",
      "secrets/x",
      "media/",
      "media//etc/passwd",
    ])
      expect(await get(`${address}/files/${path}`)).toBe(404);

    // Readable by the website's own account only.
    const kept = join(host.files, "cvs", new URL(url).pathname.slice(11));
    expect(statSync(kept).mode & 0o777).toBe(0o600);

    // Two people open the same application. The second save is stopped.
    await repository.setApplicationStage(
      actor,
      row!.id,
      "interview",
      "Called",
      row!.revision,
    );
    await expect(
      repository.setApplicationStage(
        actor,
        row!.id,
        "closed",
        "Old",
        row!.revision,
      ),
    ).rejects.toThrow(/changed/);
    expect(await repository.getApplication(row!.id)).toMatchObject({
      stage: "interview",
      internalNotes: "Called",
    });

    await repository.deleteApplication(actor, row!.id);
    expect(existsSync(kept)).toBe(false);
    expect(await repository.listApplications()).toEqual([]);
  });

  it("keeps enquiries and counts them", async () => {
    const { repository } = site;
    await repository.createEnquiry("candidate", {
      name: "Asker",
      phone: "+8801700000000",
      email: "",
      countrySlug: "",
      categorySlug: "",
      message: "Hello",
    } as never);
    expect((await repository.stats()).unhandledEnquiries).toBe(1);
    const [one] = await repository.listEnquiries(false);
    expect(one!.extra).toHaveProperty("consentVersion");
    await repository.setEnquiryHandled(actor, one!.id, true);
    expect(await repository.listEnquiries(false)).toEqual([]);
    expect(await repository.stats()).toMatchObject({
      unhandledEnquiries: 0,
      newApplications: 0,
      liveNotices: 6,
    });
    await repository.deleteEnquiry(actor, one!.id);
  });

  it("saves courses, stories, pictures and settings", async () => {
    const { repository, serveFile } = site;
    const course = await repository.saveCourse(actor, {
      slug: "welding",
      title: "Welding",
      description: "",
      skills: ["MIG"],
      published: true,
    } as never);
    expect((await repository.listCourses())[0]).toMatchObject({
      skills: ["MIG"],
    });
    await repository.deleteCourse(actor, course.id!);

    const story = {
      displayName: "R. K.",
      countrySlug: "qatar",
      occupation: "Welder",
      story: "Went well.",
      consentRecorded: false,
      consentNote: "",
      mediaUrl: "",
      published: true,
    };
    // Even past the form, nobody is shown without having agreed.
    await expect(repository.saveStory(actor, story)).rejects.toThrow(
      /not allowed/,
    );
    await repository.saveStory(actor, { ...story, consentRecorded: true });
    const [saved] = await repository.listStories();
    await repository.deleteStory(actor, saved!.id!);

    const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]);
    const url = (await repository.saveMedia(
      actor,
      { category: "office", alt: "Office", published: true } as never,
      {
        name: "my office.png",
        type: "image/png",
        size: png.length,
        bytes: png,
      },
    ))!;
    expect(url).toMatch(
      /^https:\/\/new\.example\.com\/files\/media\/office\/\d+-my_office\.png$/,
    );
    const [asset] = await repository.listMedia();
    expect(asset!.url).toBe(url);
    const picture = await serveFile(new Request(url));
    expect(picture.headers.get("content-type")).toBe("image/png");
    expect(new Uint8Array(await picture.arrayBuffer())).toEqual(png);
    await repository.deleteMedia(actor, asset!.id!);

    const settings = await repository.getSettings();
    delete settings.starter;
    await repository.saveSettings(actor, { ...settings, intakeApproved: true });
    expect(await repository.getSettings()).toEqual({
      ...settings,
      intakeApproved: true,
    });
  });

  it("changes the team as a whole and notices a newer change", async () => {
    const { repository } = site;
    const team = await repository.getTeam();
    const png = new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]);
    const change = {
      action: "team.update",
      id: team.members[1]!.id,
      upload: { name: "a.png", type: "image/png", size: 8, bytes: png },
    } as never;
    const next = structuredClone(team);
    await repository.writeTeam(actor, next, change);
    const saved = await repository.getTeam();
    expect(saved.members[1]!.photo).toMatch(
      /^https:\/\/new\.example\.com\/files\/media\/team\//,
    );
    await expect(
      repository.writeTeam(actor, structuredClone(team), change),
    ).rejects.toThrow();
  });

  it("signs staff in, renews them once and signs them out", async () => {
    const { accounts, repository } = site;
    const wrong = await accounts.signInWithPassword({
      email: "owner@example.com",
      password: "nope",
    });
    const nobody = await accounts.signInWithPassword({
      email: "who@example.com",
      password: "nope",
    });
    expect(wrong.data.session).toBeNull();
    expect(nobody.error!.message).toBe(wrong.error!.message);

    const first = await accounts.signInWithPassword({
      email: " OWNER@example.com ",
      password: "first-password-1",
    });
    const session = first.data.session!;
    expect(
      (await accounts.getUser(session.access_token)).data.user!.email,
    ).toBe("owner@example.com");
    // Neither token nor password can be read from the database.
    const { rows } = await host.use((raw) =>
      raw.run(
        "select * from sessions join accounts on accounts.id = account_id",
        [],
      ),
    );
    const all = JSON.stringify(rows);
    for (const secret of [
      session.access_token,
      session.refresh_token,
      "first-password-1",
    ])
      expect(all).not.toContain(secret);

    const second = (await accounts.refreshSession(session)).data.session!;
    expect((await accounts.getUser(session.access_token)).data.user).toBeNull();
    // Another tab at the same moment gets in as well, a minute later nobody does.
    expect((await accounts.refreshSession(session)).data.session).toBeTruthy();
    await host.use((raw) =>
      raw.run(
        "update sessions set renewed_at = now(6) - interval 60 second",
        [],
      ),
    );
    expect((await accounts.refreshSession(session)).data.session).toBeNull();

    await accounts.admin.signOut(second.access_token);
    expect((await accounts.getUser(second.access_token)).data.user).toBeNull();
    expect((await accounts.refreshSession(second)).data.session).toBeNull();

    const third = (
      await accounts.signInWithPassword({
        email: "owner@example.com",
        password: "first-password-1",
      })
    ).data.session!;
    await repository.setStaffPassword(
      actor,
      actor.id,
      "second-password-2",
      false,
    );
    expect((await accounts.getUser(third.access_token)).data.user).toBeNull();
    expect(
      (
        await accounts.signInWithPassword({
          email: "owner@example.com",
          password: "first-password-1",
        })
      ).data.session,
    ).toBeNull();
  });

  it("adds, changes and suspends staff", async () => {
    const { repository } = site;
    const person = {
      email: "desk@example.com",
      fullName: "Rahima",
      jobTitle: "Front desk",
      administrator: false,
      access: { enquiries: "edit" as const },
    };
    await repository.addStaff(actor, person as never, "temporary-1");
    await expect(
      repository.addStaff(actor, person as never, "x"),
    ).rejects.toThrow(/already on the list/);
    const found = (await repository.listStaff()).find(
      (one) => one.email === "desk@example.com",
    )!;
    expect(found).toMatchObject({
      mustChangePassword: true,
      active: true,
      access: { enquiries: "edit" },
    });
    await repository.updateStaff(actor, found.id, {
      ...person,
      access: { notices: "view" },
    } as never);
    await repository.setStaffActive(actor, found.id, false);
    expect(await repository.getStaff(found.id)).toMatchObject({
      active: false,
      access: { notices: "view" },
    });
  });

  it("counts every request, however many come at once", async () => {
    const { count, db } = site;
    const window = new Date(
      Math.floor(Date.now() / 3.6e6) * 3.6e6,
    ).toISOString();
    const answers = await Promise.all(
      Array.from({ length: 24 }, () => count(db, "form:abc", window, 5)),
    );
    expect(answers.filter(Boolean).length).toBeLessThanOrEqual(5);
    const { data } = await db
      .from("rate_limits")
      .select("hits")
      .eq("bucket", "form:abc")
      .single();
    expect(data!["hits"]).toBe(answers.filter(Boolean).length);
  });

  it("keeps a reviewer's words over automatic ones", async () => {
    const { translate } = site;
    const long = "A long paragraph. ".repeat(400);
    await translate.saveAutomatic("bn", { Welder: "machine", [long]: "দীর্ঘ" });
    await translate.saveReviewed("bn", [
      { source: "Welder", corrected: "ঢালাইকর" },
    ]);
    await translate.saveAutomatic("bn", { Welder: "machine again" });
    const entries = await translate.listEntries("bn");
    expect(entries.find((one) => one.source === "Welder")).toMatchObject({
      translated: "ঢালাইকর",
      reviewed: true,
    });
    expect(entries.find((one) => one.source === long)!.translated).toBe(
      "দীর্ঘ",
    );
    const { count: total } = await site.db
      .from("translations")
      .select("*", { count: "exact", head: true })
      .eq("locale", "bn");
    expect(entries.length).toBe(total);
  });

  it("never changes or deletes a whole table, and refuses unknown names", async () => {
    const { db } = site;
    expect((await db.from("notices").delete()).error).toBeTruthy();
    expect(
      (await db.from("notices").update({ title: "x" })).error,
    ).toBeTruthy();
    expect(
      (await db.from("notices").select("password_hash")).error,
    ).toBeTruthy();
    expect((await db.from("accounts").select("*")).error).toBeTruthy();
    expect(
      (await db.from("notices").select("*").eq("title", "' or 1=1 -- ")).data,
    ).toEqual([]);
  });
});
