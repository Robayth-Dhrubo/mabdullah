import { allows } from "@/lib/access";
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
      // A temporary password opens nothing but the page that replaces it.
      if (session.staff.mustChangePassword) {
        if (path !== "/admin/password")
          throw redirect({ to: "/admin/password" });
        return { session };
      }
      const area = adminItems.find((item) => item.to === path)?.area;
      if (path === "/admin/login" || (area && !allows(session.staff, area)))
        throw redirect({ to: "/admin" });
    }
    return { session };
  },
  head: () => ({
    meta: [
      { title: "Staff portal | M Abdullah International" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminLayout,
});

function AdminLayout() {
  const { session } = Route.useRouteContext();

  // The sign-in page renders without the shell: there is nobody to show it to.
  if (!session.staff || session.staff.mustChangePassword) return <Outlet />;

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
