import { createFileRoute, Outlet, useRouter } from "@tanstack/react-router";

import { AdminShell } from "@/components/admin/shell";
import { adminSignOut, getSession } from "@/api/admin";

export const Route = createFileRoute("/admin")({
  // The session is loaded once for the whole dashboard; each page still checks
  // its own permission on the server.
  loader: () => getSession(),
  head: () => ({
    meta: [
      { title: "Staff dashboard — M Abdullah International" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminLayout,
});

function AdminLayout() {
  const session = Route.useLoaderData();
  const router = useRouter();

  // The sign-in page renders without the shell: there is nobody to show it to.
  if (!session.staff) return <Outlet />;

  return (
    <AdminShell
      staff={session.staff}
      persistent={session.persistent}
      databaseStatus={session.databaseStatus}
      onSignOut={() => {
        void adminSignOut().then(() => {
          void router.invalidate();
          void router.navigate({ to: "/admin/login" });
        });
      }}
    >
      <Outlet />
    </AdminShell>
  );
}
