import { createFileRoute } from "@tanstack/react-router";
import { AdminPage, Panel, EmptyState } from "@/components/admin/shell";
import { adminAuditLog, adminGetStaff } from "@/api/admin";

export const Route = createFileRoute("/admin/audit")({
  loader: async () => {
    const [events, staff] = await Promise.all([
      adminAuditLog(),
      adminGetStaff(),
    ]);
    return { events, staff };
  },
  component: AuditPage,
});

function AuditPage() {
  const { events, staff } = Route.useLoaderData();
  const names = new Map(staff.map((person) => [person.id, person.fullName]));
  return (
    <AdminPage
      title="Audit history"
      intro="Recent staff changes, publication events and requests to open a CV. Times are shown in Dhaka local time."
    >
      {events.length === 0 ? (
        <EmptyState
          title="No events recorded"
          body="The most recent 100 entries will appear here."
        />
      ) : (
        <Panel>
          <ul className="divide-y">
            {events.map((event) => (
              <li
                key={event.id}
                className="flex flex-wrap items-center justify-between gap-4 px-6 py-4"
              >
                <div>
                  <p className="font-semibold text-ink">
                    {event.action.replaceAll(".", " · ").replaceAll("_", " ")}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {event.actor
                      ? (names.get(event.actor) ?? "Former staff member")
                      : "No staff account"}{" "}
                    · {event.entity.replaceAll("_", " ")}
                  </p>
                </div>
                <time
                  dateTime={event.created_at}
                  className="text-sm tabular-nums"
                >
                  {new Date(event.created_at).toLocaleString("en-GB", {
                    dateStyle: "medium",
                    timeStyle: "medium",
                    timeZone: "Asia/Dhaka",
                  })}
                </time>
              </li>
            ))}
          </ul>
        </Panel>
      )}
    </AdminPage>
  );
}
