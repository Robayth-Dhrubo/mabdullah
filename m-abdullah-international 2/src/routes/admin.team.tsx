import { createFileRoute, useRouter } from "@tanstack/react-router";
import { ExternalLink, Search, UserRoundPlus } from "lucide-react";
import { useState } from "react";

import { adminDeleteTeamMember, adminGetTeam } from "@/api/admin";
import { useAllowed } from "@/components/admin/access";
import { NewButton, RowActions, Tag } from "@/components/admin/parts";
import { AdminPage, EmptyState, Panel } from "@/components/admin/shell";
import { TeamEditor, type TeamEdit } from "@/components/admin/team-editor";
import { TeamPortrait } from "@/components/team-portrait";
import { teamTree, type Branch, type TeamProfile } from "@/lib/team";

export const Route = createFileRoute("/admin/team")({
  loader: () => adminGetTeam(),
  component: TeamAdminPage,
});

function TeamAdminPage() {
  const directory = Route.useLoaderData();
  const { members, revision } = directory;
  const editable = useAllowed("pages", "edit");
  const router = useRouter();
  const [editing, setEditing] = useState<TeamEdit | null>(null);
  const [message, setMessage] = useState("");
  const [query, setQuery] = useState("");
  const search = query.trim().toLowerCase();
  const found = members.filter((p) =>
    [p.name, p.role, p.department].join(" ").toLowerCase().includes(search),
  );
  const published = members.filter((p) => p.published).length;
  const byId = new Map(members.map((p) => [p.id, p]));
  const done = (text: string) => {
    setEditing(null);
    setQuery("");
    setMessage(text);
    void router.invalidate();
  };

  function rows(branches: Branch<TeamProfile>[], depth = 0) {
    return (
      <ul className="divide-y">
        {branches.map(({ person: p, reports }) => {
          const manager = p.reportsTo ? byId.get(p.reportsTo) : null;
          const status = (
            <Tag tone={p.published ? "good" : "quiet"}>
              {p.published ? "Published" : "Hidden"}
            </Tag>
          );
          return (
            <li key={p.id} className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 px-4 py-3 sm:flex-nowrap sm:px-5">
                <TeamPortrait
                  name={p.name}
                  photo={p.photo}
                  className="size-11 text-base sm:size-14 sm:text-lg"
                />
                <div className="min-w-0 flex-1">
                  <h2 className="font-display text-lg font-semibold leading-tight">
                    {p.name}
                  </h2>
                  <p className="mt-1 text-sm font-semibold text-primary">
                    {p.role || "Role needed"}
                  </p>
                  {p.department && (
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {p.department}
                    </p>
                  )}
                  <p className="mt-1 text-xs text-muted-foreground lg:hidden">
                    {manager ? "Reports to " + manager.name : "No manager"}
                  </p>
                </div>
                <div className="hidden w-[22%] text-sm lg:block">
                  <span className="block text-xs text-muted-foreground">
                    Reports to
                  </span>
                  {manager?.name ?? "No manager"}
                </div>
                <div className="flex w-full items-center justify-between gap-1 sm:w-auto sm:gap-2">
                  {status}
                  <div className="flex">
                    {editable && (
                      <button
                        type="button"
                        aria-label={"Add direct report to " + p.name}
                        title="Add direct report"
                        className="grid size-11 place-items-center rounded-full text-primary hover:bg-secondary"
                        onClick={() =>
                          setEditing({ member: null, reportsTo: p.id })
                        }
                      >
                        <UserRoundPlus
                          aria-hidden
                          className="size-[1.125rem]"
                        />
                      </button>
                    )}
                    <RowActions
                      name={p.name}
                      question={`Remove ${p.name} from Our Team? This deletes the profile and its uploaded photo. Sign-in access stays the same.`}
                      onEdit={() =>
                        setEditing({ member: p, reportsTo: p.reportsTo })
                      }
                      onDelete={() =>
                        adminDeleteTeamMember({ data: { id: p.id, revision } })
                      }
                      onDeleted={() => done("Profile removed from Our Team.")}
                    />
                  </div>
                </div>
              </div>
              {reports.length > 0 && (
                <div
                  className={
                    "border-t border-s-2 border-s-primary/30 " +
                    (depth < 4 ? "ms-3 sm:ms-8" : "")
                  }
                >
                  {rows(reports, depth + 1)}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    );
  }
  return (
    <AdminPage
      area="pages"
      title="Our Team"
      intro="Manage public profiles and choose who reports to whom. Adding a team member does not create a staff login."
      action={
        <NewButton
          onClick={() => setEditing({ member: null, reportsTo: null })}
        >
          Add team member
        </NewButton>
      }
    >
      <div className="mb-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
        <div className="relative w-full sm:max-w-xs">
          <Search
            aria-hidden
            className="absolute start-3 top-3.5 size-4 text-muted-foreground"
          />
          <input
            type="search"
            aria-label="Search team members"
            placeholder="Search name, role or department"
            className="h-11 w-full rounded-lg border border-input bg-card ps-10 pe-3"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <span className="text-muted-foreground">
          {published} published · {members.length - published} hidden
        </span>
        <a
          href="/team"
          target="_blank"
          rel="noopener noreferrer"
          className="ms-auto inline-flex min-h-11 items-center gap-2 font-bold text-primary hover:underline"
        >
          View Our Team <ExternalLink className="size-4" aria-hidden />
        </a>
      </div>
      <p
        role="status"
        className="mb-4 text-sm font-semibold text-primary empty:hidden"
      >
        {message}
      </p>
      {found.length > 0 ? (
        <Panel>
          {rows(
            search
              ? found.map((person) => ({ person, reports: [] }))
              : teamTree(members),
          )}
        </Panel>
      ) : (
        <EmptyState
          title={search ? "No matching profiles" : "No team members yet"}
          body={
            search
              ? "Try a different name, role or department."
              : "Start with the person at the top of the company."
          }
        />
      )}
      {editing && (
        <TeamEditor
          edit={editing}
          directory={directory}
          onClose={() => setEditing(null)}
          onSaved={done}
        />
      )}
    </AdminPage>
  );
}
