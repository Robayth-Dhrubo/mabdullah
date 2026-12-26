import { createFileRoute, useRouter } from "@tanstack/react-router";
import { Check, Minus } from "lucide-react";
import { useState } from "react";

import { adminGetStaff, adminSetStaffRole } from "@/api/admin";
import { Row, Tag } from "@/components/admin/parts";
import { AdminPage, EmptyState, Panel } from "@/components/admin/shell";
import { NativeSelect } from "@/components/ui/native-select";
import type { StaffMember, StaffRole } from "@/lib/domain";
import { roleLabel, rolePermissions } from "@/lib/domain";

export const Route = createFileRoute("/admin/staff")({
  loader: () => adminGetStaff(),
  component: StaffAdminPage,
});

const roles = Object.keys(roleLabel) as StaffRole[];

const access: {
  label: string;
  permission: keyof (typeof rolePermissions)["super_admin"];
}[] = [
  { label: "Applications, CVs and enquiries", permission: "candidates" },
  { label: "Job circulars and destinations", permission: "jobs" },
  { label: "Notices", permission: "notices" },
  { label: "Page text, photos and contact details", permission: "content" },
  { label: "Translations", permission: "translations" },
  { label: "Staff accounts and audit history", permission: "staff" },
];

function StaffAdminPage() {
  const staff = Route.useLoaderData();
  const { session } = Route.useRouteContext();
  const router = useRouter();
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const change = (
    member: StaffMember,
    next: { role?: StaffRole; active?: boolean },
  ) => {
    const role = next.role ?? member.role;
    const active = next.active ?? member.active;
    const question =
      next.role !== undefined
        ? `Make ${member.fullName} a ${roleLabel[role].toLowerCase()}?${rolePermissions[role].candidates && !rolePermissions[member.role].candidates ? " They will be able to open candidate CVs." : ""}`
        : active
          ? `Let ${member.fullName} sign in again?`
          : `Suspend ${member.fullName}? They lose access straight away. You can undo this later.`;
    if (!confirm(question)) return;
    setMessage(null);
    setBusy(true);
    void adminSetStaffRole({ data: { id: member.id, role, active } })
      .then((result) => {
        setMessage(result.ok ? "Saved." : result.message);
        if (result.ok) void router.invalidate();
      })
      .catch(() => setMessage("That could not be saved. Please try again."))
      .finally(() => setBusy(false));
  };

  return (
    <AdminPage
      title="Staff and roles"
      intro="Who can sign in here, and what each person can open."
    >
      {staff.length === 0 ? (
        <EmptyState
          title="No staff accounts"
          body="Your website administrator creates the first account."
        />
      ) : (
        <Panel>
          <ul className="divide-y">
            {staff.map((member) => {
              const self = member.id === session.staff?.id;
              return (
                <Row
                  key={member.id}
                  title={
                    <>
                      {member.fullName}{" "}
                      {self && (
                        <span className="align-middle font-sans">
                          <Tag>You</Tag>
                        </span>
                      )}
                      {!member.active && (
                        <span className="align-middle font-sans">
                          <Tag tone="warn">Suspended</Tag>
                        </span>
                      )}
                    </>
                  }
                  detail={
                    <>
                      {member.email && (
                        <span className="block break-words">
                          {member.email}
                        </span>
                      )}
                      {self ? (
                        <span className="block">{roleLabel[member.role]}</span>
                      ) : (
                        <span className="mt-3 flex max-w-md flex-wrap gap-2">
                          <span className="min-w-52 flex-1">
                            <NativeSelect
                              value={member.role}
                              disabled={busy}
                              onChange={(event) =>
                                change(member, {
                                  role: event.target.value as StaffRole,
                                })
                              }
                              aria-label={`Role for ${member.fullName}`}
                            >
                              {roles.map((role) => (
                                <option key={role} value={role}>
                                  {roleLabel[role]}
                                </option>
                              ))}
                            </NativeSelect>
                          </span>
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() =>
                              change(member, { active: !member.active })
                            }
                            className="h-11 rounded-full border bg-card px-5 text-sm font-semibold text-ink hover:border-primary/40 disabled:opacity-50"
                          >
                            {member.active ? "Suspend" : "Let back in"}
                          </button>
                        </span>
                      )}
                    </>
                  }
                />
              );
            })}
          </ul>
        </Panel>
      )}

      <p role="status" className="mt-4 text-sm text-primary">
        {message}
      </p>

      <h2 className="mt-8 font-display text-xl font-semibold">
        What each role can open
      </h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {roles.map((role) => (
          <section key={role} className="rounded-2xl border bg-card p-6">
            <h3 className="font-display text-base font-semibold text-ink">
              {roleLabel[role]}
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {access.map(({ label, permission }) => {
                const yes = rolePermissions[role][permission];
                return (
                  <li
                    key={permission}
                    className={`flex items-start gap-2.5 ${yes ? "text-ink" : "text-muted-foreground"}`}
                  >
                    {yes ? (
                      <Check
                        aria-hidden
                        className="mt-0.5 size-4 shrink-0 text-primary"
                      />
                    ) : (
                      <Minus
                        aria-hidden
                        className="mt-0.5 size-4 shrink-0 opacity-50"
                      />
                    )}
                    <span>
                      {!yes && <span className="sr-only">Cannot open: </span>}
                      {label}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </AdminPage>
  );
}
