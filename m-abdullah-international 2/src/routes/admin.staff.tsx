import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { Check, Copy, Pencil } from "lucide-react";
import { useState } from "react";

import { adminGetStaff } from "@/api/admin";
import { useAllowed } from "@/components/admin/access";
import { NewButton, Row, Tag } from "@/components/admin/parts";
import { AdminPage, Panel } from "@/components/admin/shell";
import {
  type SignInDetails,
  StaffEditor,
} from "@/components/admin/staff-editor";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { covers, describeAccess } from "@/lib/access";
import type { StaffMember } from "@/lib/domain";

export const Route = createFileRoute("/admin/staff")({
  loader: () => adminGetStaff(),
  component: StaffAdminPage,
});

function StaffAdminPage() {
  const staff = Route.useLoaderData();
  const { session } = Route.useRouteContext();
  const me = session.staff!;
  const router = useRouter();
  const editable = useAllowed("staff", "edit");
  const canSeeTeam = useAllowed("pages", "view");
  const [editing, setEditing] = useState<StaffMember | "new" | null>(null);
  const [details, setDetails] = useState<SignInDetails | null>(null);
  const [message, setMessage] = useState("");

  const done = () => {
    setEditing(null);
    void router.invalidate();
  };

  return (
    <AdminPage
      title="Staff and access"
      area="staff"
      intro="Choose what each person can open, whatever their job is."
      action={
        <NewButton
          onClick={() => {
            setMessage("");
            setEditing("new");
          }}
        >
          Add staff
        </NewButton>
      }
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card px-5 py-3 text-sm">
        <span>
          Manage public profiles and reporting lines separately from sign-in
          access.
        </span>
        {canSeeTeam ? (
          <Link
            to="/admin/team"
            className="inline-flex min-h-11 items-center font-bold text-primary underline underline-offset-4"
          >
            Manage Our Team
          </Link>
        ) : (
          <span className="text-muted-foreground">
            Ask for Page text access to open Our Team.
          </span>
        )}
      </div>
      <p role="status" className="mb-4 text-sm text-primary empty:hidden">
        {message}
      </p>
      <Panel>
        <ul className="divide-y">
          {staff.map((member) => {
            const self = member.id === me.id;
            return (
              <Row
                key={member.id}
                title={
                  <span className="flex flex-wrap items-center gap-2">
                    {member.fullName}
                    <span className="flex flex-wrap gap-2 font-sans">
                      {self && <Tag>You</Tag>}
                      {!member.active ? (
                        <Tag tone="warn">Suspended</Tag>
                      ) : (
                        member.mustChangePassword && (
                          <Tag tone="quiet">Temporary password</Tag>
                        )
                      )}
                    </span>
                  </span>
                }
                detail={
                  <>
                    <span className="block break-words">
                      {[member.jobTitle, member.email]
                        .filter(Boolean)
                        .join(" · ")}
                    </span>
                    <span className="mt-1.5 block text-ink">
                      {describeAccess(member)}
                    </span>
                  </>
                }
              >
                {editable && !self && covers(me, member) && (
                  <button
                    type="button"
                    onClick={() => {
                      setMessage("");
                      setEditing(member);
                    }}
                    aria-label={`Edit ${member.fullName}`}
                    title="Edit"
                    className="grid size-11 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
                  >
                    <Pencil aria-hidden className="size-4" />
                  </button>
                )}
              </Row>
            );
          })}
        </ul>
      </Panel>

      {editing && (
        <StaffEditor
          member={editing}
          giver={me}
          onSaved={(text) => {
            setMessage(text);
            done();
          }}
          onPassword={(created) => {
            setDetails(created);
            done();
          }}
          onClose={() => setEditing(null)}
        />
      )}
      {details && (
        <SignInCard details={details} onClose={() => setDetails(null)} />
      )}
    </AdminPage>
  );
}

function SignInCard({
  details,
  onClose,
}: {
  details: SignInDetails;
  onClose: () => void;
}) {
  const [copied, setCopied] = useState<boolean | null>(null);
  const address = window.location.origin + "/admin/login";
  const lines = [
    ["Sign in at", address],
    ["Email", details.email],
    ["Temporary password", details.password],
  ] as const;

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        // The password is shown once, so a stray tap must not lose it.
        onInteractOutside={(event) => event.preventDefault()}
        className="w-[calc(100vw-2rem)] max-w-md rounded-2xl bg-card p-6 sm:p-8"
      >
        <DialogTitle className="pe-8 font-display text-xl">
          Give this to {details.fullName}
        </DialogTitle>
        <DialogDescription className="leading-relaxed">
          The password is shown only now. They choose their own when they first
          sign in.
        </DialogDescription>
        <dl className="space-y-4 rounded-2xl bg-surface p-5">
          {lines.map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs text-muted-foreground">{label}</dt>
              <dd className="mt-0.5 break-words font-semibold text-ink">
                {value}
              </dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() =>
              void navigator.clipboard
                .writeText(
                  "M Abdullah International staff portal\n" +
                    lines
                      .map(([label, value]) => label + ": " + value)
                      .join("\n"),
                )
                .then(
                  () => setCopied(true),
                  () => setCopied(false),
                )
            }
            className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-6 font-semibold text-primary-foreground hover:bg-primary/90"
          >
            {copied ? (
              <Check aria-hidden className="size-4" />
            ) : (
              <Copy aria-hidden className="size-4" />
            )}
            {copied ? "Copied" : "Copy"}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="h-11 rounded-full border px-6 font-semibold text-ink"
          >
            Done
          </button>
          <p
            role="status"
            className="text-sm text-muted-foreground empty:hidden"
          >
            {copied === false && "Copying did not work. Write it down instead."}
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
