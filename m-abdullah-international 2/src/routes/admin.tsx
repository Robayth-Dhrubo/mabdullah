import { rolePermissions } from "@/lib/domain";
import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";

import { AdminShell, adminItems } from "@/components/admin/shell";
import { adminSignOut, getSession } from "@/api/admin";

export const Route = createFileRoute("/admin")({
  // The session is loaded once for the whole dashboard; each page still checks
  // its own permission on the server.
  beforeLoad: async ({ location }) => {
    const session = await getSession();
    const path = location.pathname.replace(/\/$/, "");
    if (!session.staff && path !== "/admin/login")
      throw redirect({ to: "/admin/login" });
    if (session.staff) {
      const permission = adminItems.find(
        (item) => item.to === path,
      )?.permission;
      if (
        path === "/admin/login" ||
        (permission && !rolePermissions[session.staff.role][permission])
      )
        throw redirect({ to: "/admin" });
    }
    return { session };
  },
  head: () => ({
    meta: [
      { title: "Staff dashboard | M Abdullah International" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminLayout,
});

function AdminLayout() {
  const { session } = Route.useRouteContext();

  // The sign-in page renders without the shell: there is nobody to show it to.
  if (!session.staff) return <Outlet />;

  return (
    <AdminShell
      staff={session.staff}
      persistent={session.persistent}
      databaseStatus={session.databaseStatus}
      onSignOut={() => {
        void adminSignOut().then(() => {
          window.location.replace("/admin/login");
        });
      }}
    >
      <Outlet />
    </AdminShell>
  );
}
