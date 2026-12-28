import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import {
  createMemoryHistory,
  createRootRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from "@tanstack/react-router";
import { Route as admin } from "@/routes/admin";
import { Route as applications } from "@/routes/admin.applications";
import { Route as home } from "@/routes/admin.index";
import { Route as team } from "@/routes/admin.team";
import { TeamTree } from "@/components/site/team-tree";
import { publicTeam, saveTeamMember, withPortrait } from "@/server/team";
import { Route as pages } from "@/routes/admin.pages";
import { Route as settings } from "@/routes/admin.settings";
import { Route as enquiries } from "@/routes/admin.enquiries";
import { Route as jobs } from "@/routes/admin.jobs";
import * as api from "@/api/admin";
import { type Application, type StaffMember } from "@/lib/domain";
import { type Access } from "@/lib/access";
import { officeDirectory } from "@/lib/contact";
import {
  agenda,
  matchApplications,
  officeDay,
  reviewNotes,
  reviewSearch,
  saveNotes,
  stages,
} from "@/lib/recruitment";
import {
  applicationSchema,
  settingsSchema,
  stageUpdateSchema,
} from "@/lib/schemas";
import { MemoryRepository } from "@/server/repository-memory";
import { pageFields } from "@/server/page-copy";

vi.mock("@/api/admin", () => ({
  getSession: vi.fn(),
  adminSignOut: vi.fn(),
  adminGetDesk: vi.fn(),
  getStats: vi.fn(),
  adminGetApplications: vi.fn(),
  adminSetStage: vi.fn(),
  adminGetEnquiries: vi.fn(),
  adminSetEnquiryHandled: vi.fn(),
  adminDeleteEnquiry: vi.fn(),
  adminDeleteApplication: vi.fn(),
  adminCvLink: vi.fn(),
  adminGetJobs: vi.fn(),
  adminGetTeam: vi.fn(),
  adminSaveTeamMember: vi.fn(),
  adminDeleteTeamMember: vi.fn(),
  adminGetPages: vi.fn(),
  adminPublishPage: vi.fn(),
  adminGetSettings: vi.fn(),
  adminSaveSettings: vi.fn(),
  adminDeleteJob: vi.fn(),
  adminSaveJob: vi.fn(),
  adminUploadFile: vi.fn(),
  adminPictureWords: vi.fn(),
  adminSavePictureWords: vi.fn(),
}));
const today = "2026-12-26";
const task = { kind: "Trade test", day: today, time: "10:15" } as const;
const person: Application = {
  id: "id-1",
  reference: "MA-0101",
  fullName: "Test One",
  phone: "+880 1000 000000",
  country: "Qatar",
  job: { slug: "welder", title: "Welder" },
  presentAddress: "Dhaka",
  experience: "Two years",
  education: "SSC",
  passportStatus: "Available",
  hasCv: true,
  stage: "received",
  submittedAt: "2026-12-26T02:00:00Z",
  revision: "2026-12-26T02:00:00Z",
};
const other: Application = {
  ...person,
  job: { slug: "electrician", title: "Electrician" },
  id: "id-2",
  country: "Oman",
  fullName: "Test Two",
  reference: "MA-0102",
  stage: "shortlisted",
};
let rows: Application[];
beforeEach(() => {
  vi.resetAllMocks();
  rows = [{ ...person }, { ...other }];
  vi.mocked(api.adminGetApplications).mockImplementation(async () => rows);
  vi.mocked(api.adminGetJobs).mockResolvedValue([]);
  vi.mocked(api.adminGetDesk).mockImplementation(async () => ({
    today,
    next: rows.find((r) => r.stage === "received")?.id ?? null,
    received: rows.filter((r) => r.stage === "received").length,
    pending: 0,
    closing: 0,
    events: agenda(rows, [], today),
  }));
  vi.mocked(api.getStats).mockResolvedValue({
    newApplications: 1,
    unhandledEnquiries: 0,
    openJobs: 0,
    closingSoon: 0,
    liveNotices: 0,
    unpublishedStories: 0,
  });
  vi.mocked(api.adminSetStage).mockImplementation(async (request) => {
    const v = stageUpdateSchema.parse(request?.data);
    rows = rows.map((r) =>
      r.id === v.id
        ? {
            ...r,
            ...(v.contact ? { phone: v.contact.phone } : {}),
            stage: v.stage,
            internalNotes: saveNotes(v.internalNotes ?? "", v.followUp ?? null),
            revision: "2026-12-26T02:01:00Z",
          }
        : r,
    );
    return { ok: true };
  });
  vi.mocked(api.adminGetPages).mockResolvedValue(
    pageFields.map((f) => ({ ...f, value: f.source })),
  );
  vi.mocked(api.adminGetSettings).mockResolvedValue({ canApprove: false });
  vi.mocked(api.adminSaveSettings).mockResolvedValue({ ok: true });
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

function mount(path: string, access: Access) {
  const staff: StaffMember = {
    id: "staff",
    fullName: "Test staff",
    jobTitle: "Recruiter",
    administrator: false,
    active: true,
    access,
  };
  vi.mocked(api.getSession).mockResolvedValue({
    staff,
    databaseStatus: "connected",
    persistent: true,
    devLogin: false,
  });
  const root = createRootRoute({
    loader: async () => ({
      intakeEnabled: true,
      retentionDays: 90,
      destinations: [],
      trades: [],
    }),
    component: Outlet,
  });
  const parent = admin.update({
    id: "/admin",
    path: "/admin",
    getParentRoute: () => root,
  } as never);
  const routes = [
    ["/", home],
    ["/applications", applications],
    ["/jobs", jobs],
    ["/enquiries", enquiries],
    ["/team", team],
    ["/pages", pages],
    ["/settings", settings],
  ] as const;
  const children = routes.map(([part, route]) =>
    route.update({
      id: part,
      path: part,
      getParentRoute: () => parent,
    } as never),
  );
  const router = createRouter({
    routeTree: root.addChildren([parent.addChildren(children)]),
    history: createMemoryHistory({ initialEntries: [path] }),
    defaultPendingMinMs: 0,
  });
  render(<RouterProvider router={router} />);
  return router;
}

describe("Staff portal", () => {
  it("opens the phone menu with only permitted sections and returns to the filtered pipeline", async () => {
    mount("/admin", { applications: "view" });
    fireEvent.click(
      await screen.findByRole("button", { name: "Open the staff menu" }),
    );
    const menu = within(await screen.findByRole("dialog"));
    expect(menu.queryByText("Administration")).toBeNull();
    expect(menu.queryByText("Website")).toBeNull();
    fireEvent.click(menu.getByRole("link", { name: "Applications" }));
    const inbox = within(
      await screen.findByRole("region", { name: "Application inbox" }),
    );
    fireEvent.change(inbox.getByRole("combobox", { name: /Job/ }), {
      target: { value: "welder" },
    });
    await waitFor(() => expect(inbox.queryByText("Test Two")).toBeNull());
    fireEvent.click(screen.getByRole("button", { name: "Pipeline" }));
    await screen.findByRole("button", { name: "Pipeline (1)" });
    fireEvent.click(await screen.findByRole("button", { name: /Test One/ }));
    const panel = within(
      await screen.findByRole("region", { name: "Candidate review" }),
    );
    fireEvent.click(panel.getByRole("button", { name: "Pipeline" }));
    await waitFor(() =>
      expect(
        screen.queryByRole("region", { name: "Candidate review" }),
      ).toBeNull(),
    );
    expect(screen.queryByText("Test Two")).toBeNull();
    expect(screen.getByRole("button", { name: /Test One/ })).toBeEnabled();
  });
  it("saves a corrected phone, retains the current record and uses its new revision on the next save", async () => {
    mount("/admin/applications?candidate=id-1", { applications: "edit" });
    fireEvent.click(
      await screen.findByRole("button", { name: "Edit contact details" }),
    );
    fireEvent.change(screen.getByLabelText("Phone"), {
      target: { value: "+880 1000 000005" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() =>
      expect(screen.getByRole("link", { name: "Call" })).toHaveAttribute(
        "href",
        "tel:+8801000000005",
      ),
    );
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Save" })).toBeDisabled(),
    );
    fireEvent.change(screen.getByLabelText("Internal notes"), {
      target: { value: "Updated" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(api.adminSetStage).toHaveBeenCalledTimes(2));
    expect(vi.mocked(api.adminSetStage).mock.calls[1]?.[0]?.data).toMatchObject(
      { revision: "2026-12-26T02:01:00Z", internalNotes: "Updated" },
    );
    expect(
      vi.mocked(api.adminSetStage).mock.calls[1]?.[0]?.data,
    ).not.toHaveProperty("contact");
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Save" })).toBeDisabled(),
    );
  });
  it("searches the handled list and reopens an employer enquiry", async () => {
    const row = {
      id: "message",
      kind: "employer" as const,
      name: "Demo",
      company: "Demo company",
      message: "Test enquiry",
      extra: {},
      handled: true,
      receivedAt: "2026-12-25T04:00:00Z",
    };
    vi.mocked(api.adminGetEnquiries).mockImplementation(async () => [
      { ...row },
    ]);
    vi.mocked(api.adminSetEnquiryHandled).mockImplementation(
      async ({ data }) => {
        row.handled = data.handled;
        return { ok: true };
      },
    );
    mount("/admin/enquiries", { enquiries: "edit" });
    fireEvent.click(await screen.findByRole("button", { name: /All 1/ }));
    fireEvent.change(
      screen.getByRole("searchbox", { name: "Search enquiries" }),
      { target: { value: "Demo company" } },
    );
    fireEvent.click(screen.getByRole("button", { name: "Reopen" }));
    expect(
      await screen.findByRole("button", { name: "Mark handled" }),
    ).toBeInTheDocument();
    expect(row.handled).toBe(false);
  });
  it("opens a job-specific board with an empty state when nobody applied", async () => {
    const data = await new MemoryRepository().adminListJobs();
    vi.mocked(api.adminGetJobs).mockResolvedValue(data.slice(0, 1));
    mount("/admin/jobs", { jobs: "edit", applications: "view" });
    fireEvent.click(await screen.findByRole("link", { name: "Pipeline" }));
    expect(await screen.findByText("No matching applications")).toBeVisible();
    expect(screen.getByRole("heading", { name: data[0]!.title })).toBeVisible();
    fireEvent.click(screen.getByRole("link", { name: "View circular" }));
    expect(
      await screen.findByRole("button", { name: "Show all jobs" }),
    ).toBeInTheDocument();
  });

  it("reviews from Today, saves a private reminder and advances to the next applicant", async () => {
    rows[1] = { ...other, stage: "received" };
    mount("/admin", { applications: "edit", cvs: "view" });
    fireEvent.click(
      await screen.findByRole("link", { name: "Review next application" }),
    );
    const panel = within(
      await screen.findByRole("region", { name: "Candidate review" }),
    );
    expect(panel.getByRole("heading", { name: "Test One" })).toBeVisible();
    expect(panel.getByRole("button", { name: "Download CV" })).toBeEnabled();
    fireEvent.change(panel.getByLabelText("Internal notes"), {
      target: { value: "Private note" },
    });
    fireEvent.change(panel.getByRole("combobox", { name: /Stage/ }), {
      target: { value: "interview" },
    });
    fireEvent.click(
      panel.getByRole("button", { name: "Schedule a follow-up" }),
    );
    fireEvent.change(panel.getByRole("combobox", { name: /Activity/ }), {
      target: { value: task.kind },
    });
    fireEvent.change(panel.getByLabelText("Date"), {
      target: { value: today },
    });
    fireEvent.change(panel.getByLabelText("Time"), {
      target: { value: task.time },
    });
    fireEvent.click(panel.getByRole("button", { name: "Save & next" }));
    expect(
      await screen.findByRole("heading", { name: "Test Two" }),
    ).toBeVisible();
    expect(reviewNotes(rows[0]?.internalNotes)).toEqual({
      notes: "Private note",
      task,
    });
    expect(rows[0]?.stage).toBe("interview");
    expect(api.adminSetStage).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("link", { name: "Today" }));
    const link = await screen.findByRole("link", {
      name: /Test One Trade test/,
    });
    fireEvent.click(link);
    expect(await screen.findByLabelText("Internal notes")).toHaveValue(
      "Private note",
    );
  });
  it("shows view-only records without download or edit controls, including on the pipeline", async () => {
    mount("/admin/applications?view=pipeline&job=welder", {
      applications: "view",
    });
    fireEvent.click(await screen.findByRole("button", { name: /Test One/ }));
    expect(await screen.findByText("CV access restricted")).toBeVisible();
    expect(screen.queryByRole("button", { name: "Download CV" })).toBeNull();
    expect(screen.queryByRole("button", { name: "Save" })).toBeNull();
    expect(screen.queryByText("Staff and access")).toBeNull();
    expect(screen.queryByText("Test Two")).toBeNull();
    expect(api.adminGetJobs).not.toHaveBeenCalled();
  });
  it("keeps the selected record and unsaved text on a rejected save", async () => {
    vi.mocked(api.adminSetStage).mockResolvedValue({
      ok: false,
      message: "This application changed.",
    });
    mount("/admin/applications", { applications: "edit" });
    const notes = await screen.findByLabelText("Internal notes");
    fireEvent.change(notes, { target: { value: "Pending" } });
    fireEvent.click(screen.getByRole("button", { name: "Save & next" }));
    expect(await screen.findByText("This application changed.")).toBeVisible();
    expect(notes).toHaveValue("Pending");
    expect(
      screen.getByRole("heading", { name: person.fullName }),
    ).toBeInTheDocument();
  });
  it("searches without putting names or reference numbers in URLs", async () => {
    const router = mount("/admin", { applications: "view" });
    fireEvent.change(await screen.findByRole("searchbox"), {
      target: { value: "MA-0102" },
    });
    fireEvent.click(
      screen.getByRole("button", { name: "Search applications" }),
    );
    expect(
      await screen.findByRole("heading", { name: other.fullName }),
    ).toBeInTheDocument();
    expect(router.state.location.href).not.toContain("MA-0102");
    expect(screen.queryByText("Test One")).toBeNull();
  });
  it("finds public copy and keeps approval settings away from the content editor", async () => {
    mount("/admin/pages", { pages: "edit", settings: "edit" });
    fireEvent.change(await screen.findByRole("searchbox"), {
      target: { value: "Browse current job circulars" },
    });
    fireEvent.click(
      screen.getByRole("button", { name: /Recruitment · Step 1 heading/ }),
    );
    expect(screen.getByLabelText("English text")).toHaveValue(
      "Browse current job circulars",
    );
    fireEvent.click(screen.getByRole("link", { name: "Contact details" }));
    const line = await screen.findByLabelText("Hotline");
    expect(screen.queryByLabelText(/How long CVs/)).toBeNull();
    fireEvent.change(line, { target: { value: "+880 1000 000001" } });
    fireEvent.click(screen.getByRole("button", { name: "Save" }));
    await waitFor(() => expect(api.adminSaveSettings).toHaveBeenCalledOnce());
    const data = settingsSchema.parse(
      vi.mocked(api.adminSaveSettings).mock.calls[0]![0]!.data,
    );
    expect(officeDirectory(data).phones[0]?.number).toBe("+880 1000 000001");
  });
});

describe("Our Team", () => {
  let repo: MemoryRepository;
  beforeEach(() => {
    repo = new MemoryRepository();
    vi.mocked(api.adminGetTeam).mockImplementation(async () => {
      const team = await repo.getTeam();
      return { ...team, members: team.members.map(withPortrait) };
    });
    vi.mocked(api.adminSaveTeamMember).mockImplementation(async (request) => {
      await saveTeamMember(repo, null, request!.data as FormData);
      return { ok: true };
    });
  });

  it("saves a public direct report, displays the manager in the profile and collapses the branch", async () => {
    mount("/admin/team", { pages: "edit" });
    fireEvent.click(
      await screen.findByRole("button", {
        name: "Add direct report to Sohrab Uddin",
      }),
    );
    const dialog = within(await screen.findByRole("dialog"));
    expect(dialog.getByLabelText("Reports to")).toHaveValue("sohrab-uddin");
    fireEvent.change(dialog.getByLabelText(/Full name/), {
      target: { value: "Test Employee" },
    });
    fireEvent.change(dialog.getByLabelText(/Role \/ job title/), {
      target: { value: "Test Officer" },
    });
    fireEvent.change(dialog.getByLabelText("Public work email"), {
      target: { value: "office@example.org" },
    });
    expect(dialog.getByRole("checkbox")).not.toBeChecked();
    fireEvent.click(dialog.getByRole("checkbox"));
    fireEvent.click(dialog.getByRole("button", { name: "Publish member" }));
    await screen.findByRole("button", { name: "Edit Test Employee" });
    fireEvent.click(screen.getByRole("button", { name: "Edit Sohrab Uddin" }));
    const managers = within(screen.getByLabelText("Reports to"));
    expect(
      managers.queryByRole("option", { name: /Test Employee/ }),
    ).toBeNull();
    expect(managers.queryByRole("option", { name: /Sohrab/ })).toBeNull();
    cleanup();
    render(<TeamTree people={publicTeam(await repo.getTeam())} />);
    fireEvent.click(
      screen.getByRole("button", { name: /View profile · Test Employee/ }),
    );
    const profile = within(screen.getByRole("dialog"));
    expect(profile.getByText("Reports to")).toBeVisible();
    expect(profile.getByText("Sohrab Uddin")).toBeVisible();
    expect(profile.getByRole("link")).toHaveAttribute(
      "href",
      "mailto:office@example.org",
    );
    fireEvent.click(profile.getByRole("button", { name: "Close" }));
    const branch = screen.getByRole("button", {
      name: /Direct reports · Sohrab/,
    });
    fireEvent.click(branch);
    expect(branch).toHaveAttribute("aria-expanded", "false");
    expect(screen.getByText("Test Employee")).not.toBeVisible();
  });

  it("lets an editor set an existing person's manager later, then return them to the top level", async () => {
    mount("/admin/team", { pages: "edit" });
    for (const [i, manager] of ["sohrab-uddin", ""].entries()) {
      fireEvent.click(
        await screen.findByRole("button", { name: "Edit Md. Rakib Hosen" }),
      );
      const dialog = within(screen.getByRole("dialog"));
      fireEvent.change(dialog.getByLabelText("Reports to"), {
        target: { value: manager },
      });
      fireEvent.click(dialog.getByRole("button", { name: "Save changes" }));
      await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
      expect(api.adminSaveTeamMember).toHaveBeenCalledTimes(i + 1);
      expect(
        (await repo.getTeam()).members.find((p) => p.id === "rakib-hosen")
          ?.reportsTo,
      ).toBe(manager || null);
    }
  });
  it("keeps the proprietor on top, and starts a new member below him", async () => {
    mount("/admin/team", { pages: "edit" });
    const chart = await screen.findByRole("region", {
      name: "Organization tree",
    });
    expect(within(chart).queryByText("M Abdullah International")).toBeNull();
    expect(chart.querySelector(".org-lead")).toHaveTextContent(
      "Md Mahbub Alam",
    );
    expect(
      within(chart).getByRole("button", {
        name: "Direct reports · Md Mahbub Alam · 5",
      }),
    ).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(screen.getByRole("button", { name: "Add team member" }));
    expect(
      within(screen.getByRole("dialog")).getByLabelText("Reports to"),
    ).toHaveValue("mahbub-alam");
  });
  it("keeps unassigned profiles side by side, with access to staff directory actions", async () => {
    const { members, revision } = await repo.getTeam();
    await repo.writeTeam(
      null,
      {
        revision,
        members: members.map((p) => ({ ...p, reportsTo: null })),
      },
      {
        action: "team.update",
        id: "mahbub-alam",
        upload: null,
        retiredPhoto: null,
      },
    );
    mount("/admin/team", { pages: "edit" });
    const chart = await screen.findByRole("region", {
      name: "Organization tree",
    });
    const company = within(chart).getByRole("button", {
      name: "Team members · 6",
    });
    expect(
      within(chart).queryByRole("button", { name: /Direct reports/ }),
    ).toBeNull();
    expect(
      within(chart).getAllByRole("button", { name: /^Edit / }),
    ).toHaveLength(6);
    fireEvent.click(company);
    expect(company).toHaveTextContent("6");
    expect(within(chart).queryByRole("button", { name: /^Edit / })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Expand all" }));
    expect(company).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(screen.getByRole("button", { name: "Directory" }));
    expect(
      screen.queryByRole("region", { name: "Organization tree" }),
    ).toBeNull();
    fireEvent.change(
      screen.getByRole("searchbox", { name: "Search team members" }),
      { target: { value: "Md. Rakib" } },
    );
    expect(
      screen.getByRole("button", { name: "Delete Md. Rakib Hosen" }),
    ).toBeVisible();
    expect(
      screen.queryByRole("button", { name: "Edit Sohrab Uddin" }),
    ).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Organization tree" }));
    expect(
      screen.getByRole("button", { name: "Edit Sohrab Uddin" }),
    ).toBeVisible();
    expect(api.adminSaveTeamMember).not.toHaveBeenCalled();
  });

  it("opens the selected employee's branch through four levels and leaves other branches closed", async () => {
    const people = publicTeam(await repo.getTeam());
    const managers = [null, 0, 1, 2, 0, 4];
    render(
      <TeamTree
        people={people.map((p, i) => {
          const manager = managers[i];
          return {
            ...p,
            reportsTo: manager == null ? null : people[manager]!.id,
            department: i === 3 ? "Documentation" : "",
          };
        })}
      />,
    );
    expect(screen.queryByText("M Abdullah International")).toBeNull();
    const branch = (i: number) =>
      screen.getByRole("button", {
        name: new RegExp("Direct reports · " + people[i]!.name),
      });
    const sibling = branch(4);
    const child = branch(1);
    const root = branch(0);
    fireEvent.click(sibling);
    fireEvent.click(child);
    fireEvent.click(root);
    expect(root).toHaveTextContent("2");
    const search = screen.getByRole("searchbox");
    fireEvent.change(search, { target: { value: "No match" } });
    expect(screen.getByText("No matching profiles")).toBeVisible();
    fireEvent.change(search, { target: { value: "documentation" } });
    fireEvent.keyDown(search, { key: "Enter" });
    expect(search).toHaveValue("");
    expect(root).toHaveAttribute("aria-expanded", "true");
    expect(child).toHaveAttribute("aria-expanded", "true");
    expect(sibling).toHaveAttribute("aria-expanded", "false");
    expect(
      screen.getByRole("button", { name: "View profile · " + people[3]!.name }),
    ).toHaveFocus();
    expect(screen.getByText(people[5]!.name)).not.toBeVisible();
    fireEvent.change(search, { target: { value: people[5]!.role } });
    fireEvent.click(
      screen.getByRole("button", { name: new RegExp(people[5]!.name + " ") }),
    );
    expect(sibling).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText(people[5]!.name)).toBeVisible();
  });

  it("filters the public directory and follows reporting lines without losing the search", async () => {
    const people = publicTeam(await repo.getTeam());
    const [manager, report] = people;
    render(
      <TeamTree
        people={people.map((p) =>
          p === report
            ? { ...p, reportsTo: manager!.id, department: "Documentation" }
            : p,
        )}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Directory" }));
    const search = screen.getByRole("searchbox");
    fireEvent.change(search, { target: { value: "no match" } });
    expect(screen.getByRole("status")).toHaveTextContent(
      "No matching profiles",
    );
    fireEvent.change(search, { target: { value: "  DOCUMENTATION " } });
    const entries = screen.getAllByRole("button", { name: /View profile/ });
    expect(entries).toHaveLength(1);
    expect(entries[0]).toHaveTextContent(manager!.name);
    fireEvent.click(entries[0]!);
    const dialog = within(screen.getByRole("dialog"));
    fireEvent.click(dialog.getByText(manager!.name));
    expect(dialog.getByRole("heading")).toHaveTextContent(manager!.name);
    expect(dialog.getByText("Direct reports")).toBeVisible();
    fireEvent.click(dialog.getByText(report!.name));
    expect(dialog.getByRole("heading")).toHaveTextContent(report!.name);
    fireEvent.click(dialog.getByRole("button", { name: "Close" }));
    expect(search).toHaveValue("  DOCUMENTATION ");
    fireEvent.click(screen.getByRole("button", { name: "Organization tree" }));
    expect(
      screen.getAllByRole("button", { name: /View profile/ }),
    ).toHaveLength(people.length);
  });

  it("does not invent a manager when profiles have no reporting lines", async () => {
    const people = publicTeam(await repo.getTeam()).map((p) => ({
      ...p,
      reportsTo: null,
    }));
    render(<TeamTree people={people} />);
    expect(screen.getByText("M Abdullah International")).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "Directory" }));
    expect(screen.queryByText(/Reports to/)).toBeNull();
    fireEvent.click(
      screen.getAllByRole("button", { name: /View profile/ })[0]!,
    );
    const dialog = within(screen.getByRole("dialog"));
    expect(dialog.queryByText("Reports to")).toBeNull();
    expect(dialog.queryByText("Direct reports")).toBeNull();
  });

  it("makes the directory read only for viewers", async () => {
    mount("/admin/team", { pages: "view" });
    fireEvent.click(
      await screen.findByRole("button", { name: "View Md Mahbub Alam" }),
    );
    expect(screen.getByLabelText("Reports to")).toBeDisabled();
    fireEvent.click(
      within(screen.getByRole("dialog")).getAllByRole("button", {
        name: "Close",
      })[0]!,
    );
    expect(
      screen.queryByRole("button", { name: "Add team member" }),
    ).toBeNull();
    expect(
      screen.queryByRole("button", { name: /Delete|Add direct report/ }),
    ).toBeNull();
  });
  it("keeps account administration separate from permission to publish profiles", async () => {
    const router = mount("/admin/team", { staff: "edit" });
    await waitFor(() => expect(router.state.location.pathname).toBe("/admin"));
    expect(api.adminGetTeam).not.toHaveBeenCalled();
    expect(screen.queryByRole("link", { name: "Our Team" })).toBeNull();
  });
});

describe("Recruitment data", () => {
  it("validates contact corrections independently of stages and excludes them from tracking", async () => {
    const repo = new MemoryRepository();
    await repo.createApplication(
      applicationSchema.parse({ ...person, consent: true }),
      null,
    );
    const [a] = await repo.listApplications();
    const update = {
      id: a!.id,
      stage: a!.stage,
      revision: a!.revision,
      contact: {
        phone: "+880 1000 999999",
        email: "new@example.test",
        presentAddress: "New address",
      },
    };
    const v = stageUpdateSchema.parse(update);
    expect(
      stageUpdateSchema.safeParse({
        ...update,
        contact: { ...update.contact, phone: "bad" },
      }).success,
    ).toBe(false);
    await repo.setApplicationStage(
      null,
      v.id,
      v.stage,
      undefined,
      v.revision,
      v.contact,
    );
    expect(await repo.getApplication(v.id)).toMatchObject(update.contact);
    expect(await repo.lookupApplication(a!.reference)).not.toHaveProperty(
      "email",
    );
  });
  it("keeps office contacts consistent and validates replacements", () => {
    const source = officeDirectory({});
    const directory = {
      phones: source.phones.map((p) => p.number),
      emails: source.emails.map((p) => p.address),
      addresses: source.offices.map((o) => o.address),
    };
    directory.phones[0] = "+880 1000 000099";
    directory.emails[0] = "office@example.test";
    const data = settingsSchema.parse({ directory });
    expect(officeDirectory(data).phones[0]?.number).toBe(directory.phones[0]);
    expect(officeDirectory(data).emails[0]?.address).toBe(directory.emails[0]);
    expect(
      settingsSchema.safeParse({ directory: { ...directory, phones: ["bad"] } })
        .success,
    ).toBe(false);
  });

  it("preserves free text and rejects malformed dates and times", () => {
    const notes = "One\nTwo · বাংলাদেশ";
    expect(reviewNotes(notes)).toEqual({ notes, task: null });
    expect(reviewNotes(saveNotes(notes, task))).toEqual({ notes, task });
    expect(reviewNotes("[MAI task v1] invalid").notes).toBe(
      "[MAI task v1] invalid",
    );
    expect(saveNotes(notes, null)).toBe(notes);
    for (const followUp of [
      { ...task, day: "2026-02-31" },
      { ...task, time: "25:70" },
      { ...task, kind: "Unrecognised" },
    ]) {
      expect(
        stageUpdateSchema.safeParse({ id: "id-1", stage: "received", followUp })
          .success,
      ).toBe(false);
    }
    expect(officeDay(0, Date.parse("2026-12-25T18:01:00Z"))).toBe(today);
  });
  it("filters all eight stages, general registrations and combined searches", () => {
    for (const stage of stages)
      expect(
        matchApplications(
          [{ ...person, stage }],
          reviewSearch({ stage }),
          "test 0101",
        ),
      ).toHaveLength(1);
    expect(
      reviewSearch({ stage: "constructor", view: "bad", candidate: [] }),
    ).toEqual({});
    expect(
      matchApplications(rows, { country: "Oman", job: "electrician" }, "two"),
    ).toEqual([other]);
    const { job: _, ...general } = person;
    expect(matchApplications([general], { job: "~general" }, "")).toHaveLength(
      1,
    );
  });
  it("keeps reminders private and rejects stale edits", async () => {
    const repo = new MemoryRepository();
    await repo.createApplication(
      applicationSchema.parse({ ...person, consent: true }),
      null,
    );
    const [a] = await repo.listApplications();
    await repo.setApplicationStage(
      null,
      a!.id,
      "under_review",
      saveNotes("Internal only", task),
    );
    await expect(
      repo.setApplicationStage(
        null,
        a!.id,
        "received",
        "changed",
        "2020-01-01T00:00:00Z",
      ),
    ).rejects.toThrow(/changed/);
    const publicRow = await repo.lookupApplication(a!.reference);
    expect(publicRow?.stage).toBe("under_review");
    expect(publicRow).not.toHaveProperty("internalNotes");
    expect(JSON.stringify(publicRow)).not.toContain("Trade test");
  });
});
