import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useState } from "react";

import { AdminPage, EmptyState, Panel } from "@/components/admin/shell";
import type { StaffRole } from "@/lib/domain";
import { roleLabel, rolePermissions } from "@/lib/domain";
import { adminGetStaff, adminSetStaffRole } from "@/api/admin";

export const Route = createFileRoute("/admin/staff")({
  loader: () => adminGetStaff(),
  component: StaffAdminPage,
});

const roles = Object.keys(roleLabel) as StaffRole[];

const whatEachRoleSees: Record<StaffRole, string> = {
  super_admin: "Everything, including staff accounts and the audit log.",
  recruitment_officer:
    "Candidate applications and CVs, job circulars and notices.",
  content_editor:
    "Training, stories, gallery and contact details. No candidate data.",
  translation_reviewer:
    "Translations only, once localisation is built. No candidate data.",
};

function StaffAdminPage() {
  const staff = Route.useLoaderData();
  const router = useRouter();
  const [message, setMessage] = useState<string | null>(null);

  const change = (id: string, role: StaffRole, active: boolean) => {
    setMessage(null);
    void adminSetStaffRole({ data: { id, role, active } }).then((result) => {
      setMessage(result.ok ? "Saved." : result.message);
      if (result.ok) void router.invalidate();
    });
  };

  return (
    <AdminPage
      title="Staff and roles"
      intro="Who can sign in, and what each of them can reach. Accounts are created in Supabase Auth; the role is set here."
    >
      {staff.length === 0 ? (
        <EmptyState
          title="No staff accounts"
          body="Create the first account in Supabase Auth, add a matching row in the staff table, and it appears here."
        />
      ) : (
        <Panel>
          <ul className="divide-y">
            {staff.map((member) => (
              <li
                key={member.id}
                className="flex flex-wrap items-center justify-between gap-4 px-6 py-5"
              >
                <div className="min-w-0">
                  <p className="font-display text-base font-semibold text-ink">
                    {member.fullName}
                  </p>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {member.email ?? member.id}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <select
                    value={member.role}
                    onChange={(event) =>
                      change(
                        member.id,
                        event.target.value as StaffRole,
                        member.active,
                      )
                    }
                    aria-label={`Role for ${member.fullName}`}
                    className="h-10 rounded-md border border-input bg-background px-3 text-sm text-ink"
                  >
                    {roles.map((role) => (
                      <option key={role} value={role}>
                        {roleLabel[role]}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() =>
                      change(member.id, member.role, !member.active)
                    }
                    className="rounded-full border px-4 py-1.5 text-sm font-medium text-ink"
                  >
                    {member.active ? "Suspend" : "Reactivate"}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      )}

      {message ? <p className="mt-4 text-sm text-primary">{message}</p> : null}

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {roles.map((role) => (
          <div key={role} className="rounded-2xl border bg-card p-6">
            <p className="font-display text-base font-semibold text-ink">
              {roleLabel[role]}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {whatEachRoleSees[role]}
            </p>
            <p className="mt-3 text-xs text-muted-foreground">
              Candidate records:{" "}
              <strong className="font-semibold text-ink">
                {rolePermissions[role].candidates ? "yes" : "no"}
              </strong>
            </p>
          </div>
        ))}
      </div>
    </AdminPage>
  );
}
