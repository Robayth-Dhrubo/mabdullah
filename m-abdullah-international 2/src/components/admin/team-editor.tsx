import { useEffect, useState } from "react";
import { Upload } from "lucide-react";
import { adminSaveTeamMember } from "@/api/admin";
import { useEditable } from "@/components/admin/access";
import { TeamPortrait } from "@/components/team-portrait";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect } from "@/components/ui/native-select";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { departments } from "@/lib/company";
import {
  managerChoices,
  type TeamDirectory,
  type TeamProfile,
} from "@/lib/team";

export type TeamEdit = { member: TeamProfile | null; reportsTo: string | null };

export function TeamEditor({
  edit,
  directory,
  onClose,
  onSaved,
}: {
  edit: TeamEdit;
  directory: TeamDirectory;
  onClose: () => void;
  onSaved: (message: string) => void;
}) {
  const { member } = edit;
  const { members, revision } = directory;
  const editable = useEditable();
  const [busy, setBusy] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [error, setError] = useState("");
  const [published, setPublished] = useState(member?.published ?? false);
  const [manager, setManager] = useState(edit.reportsTo ?? "");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [removePhoto, setRemovePhoto] = useState(false);
  const [name, setName] = useState(member?.name ?? "");
  const managers = managerChoices(members, member?.id ?? null);
  const hasPublishedReports =
    member && members.some((p) => p.published && p.reportsTo === member.id);
  const hiddenManager = managers.some((p) => p.id === manager && !p.published);
  const photo = preview || (!removePhoto && member?.photo) || "";
  useEffect(() => {
    if (!file) {
      setPreview("");
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);
  function close() {
    if (!busy && (!dirty || confirm("Discard unsaved profile changes?")))
      onClose();
  }
  return (
    <Sheet open onOpenChange={(open) => !open && close()}>
      <SheetContent
        side="right"
        className="flex h-dvh w-full flex-col gap-0 bg-card p-0 sm:max-w-xl"
      >
        <div className="border-b py-5 pe-14 ps-5 sm:ps-7">
          <SheetTitle className="font-display text-2xl text-ink">
            {!editable
              ? "View team member"
              : member
                ? "Edit team member"
                : "Add team member"}
          </SheetTitle>
          <SheetDescription className="mt-1">
            Use only details and photos approved for the public website.
          </SheetDescription>
        </div>
        <form
          method="post"
          className="flex min-h-0 flex-1 flex-col"
          onChange={() => setDirty(true)}
          onSubmit={async (event) => {
            event.preventDefault();
            if (!editable || busy) return;
            const form = new FormData(event.currentTarget);
            if (member) form.set("id", member.id);
            if (revision) form.set("revision", revision);
            if (file) form.set("photo", file);
            form.set("removePhoto", String(removePhoto));
            form.set("published", String(published));
            setBusy(true);
            setError("");
            try {
              const result = await adminSaveTeamMember({ data: form });
              if (result.ok)
                onSaved(
                  published
                    ? "Profile published on Our Team."
                    : "Profile saved and hidden from Our Team.",
                );
              else {
                setError(
                  Object.values(result.fieldErrors ?? {})[0] || result.message,
                );
                const field = Object.keys(result.fieldErrors ?? {})[0];
                if (field) document.getElementById("member-" + field)?.focus();
              }
            } catch {
              setError(
                "Could not confirm the save. Check the team before trying again.",
              );
            } finally {
              setBusy(false);
            }
          }}
        >
          <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-7">
            <fieldset
              disabled={!editable || busy}
              className="min-w-0 space-y-5 disabled:[&_:disabled]:opacity-100"
            >
              <div className="flex items-center gap-4">
                <TeamPortrait
                  name={name}
                  photo={photo}
                  className="size-20 text-2xl"
                />
                {editable && (
                  <div className="min-w-0">
                    <div className="flex flex-wrap gap-x-3">
                      <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-bold text-primary focus-within:ring-2 focus-within:ring-primary hover:bg-secondary">
                        <Upload aria-hidden className="size-4" />
                        {photo ? "Change photo" : "Upload photo"}
                        <input
                          type="file"
                          className="sr-only"
                          accept="image/jpeg,image/png,image/webp"
                          onChange={(event) => {
                            const pick = event.currentTarget.files?.[0];
                            event.currentTarget.value = "";
                            if (!pick) return;
                            if (
                              pick.size > 4 * 1024 * 1024 ||
                              ![
                                "image/jpeg",
                                "image/png",
                                "image/webp",
                              ].includes(pick.type)
                            ) {
                              setError(
                                "Choose a JPEG, PNG or WebP photo up to 4 MB.",
                              );
                              return;
                            }
                            setError("");
                            setFile(pick);
                            setRemovePhoto(false);
                          }}
                        />
                      </label>
                      {photo && (
                        <button
                          type="button"
                          className="min-h-11 text-sm font-semibold text-destructive"
                          onClick={() => {
                            setDirty(true);
                            setFile(null);
                            setRemovePhoto(true);
                          }}
                        >
                          Remove photo
                        </button>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      JPEG, PNG or WebP up to 4 MB. Saved photos have public
                      links.
                    </p>
                  </div>
                )}
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="member-name">Full name *</Label>
                  <Input
                    id="member-name"
                    name="name"
                    className="mt-2"
                    required
                    maxLength={120}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="off"
                  />
                </div>
                <div>
                  <Label htmlFor="member-role">
                    Role / job title{member?.role !== "" && " *"}
                  </Label>
                  <Input
                    id="member-role"
                    name="role"
                    className="mt-2"
                    required={member?.role !== ""}
                    maxLength={120}
                    defaultValue={member?.role}
                    list="team-roles"
                    placeholder="Recruitment Officer"
                  />
                  <datalist id="team-roles">
                    {Array.from(
                      new Set([
                        ...members.map((p) => p.role),
                        ...departments.flatMap((d) => d.roles),
                      ]),
                    )
                      .filter(Boolean)
                      .map((role) => (
                        <option key={role} value={role} />
                      ))}
                  </datalist>
                </div>
              </div>
              <div>
                <Label htmlFor="member-reportsTo">Reports to</Label>
                <NativeSelect
                  id="member-reportsTo"
                  name="reportsTo"
                  className="mt-2"
                  value={manager}
                  onChange={(e) => setManager(e.target.value)}
                >
                  <option value="">No manager · Top level</option>
                  {managers.map((p) => (
                    <option
                      key={p.id}
                      value={p.id}
                      disabled={published && !p.published}
                    >
                      {[p.name, p.role, p.published ? "" : "Hidden"]
                        .filter(Boolean)
                        .join(" · ")}
                    </option>
                  ))}
                </NativeSelect>
                <p className="mt-1.5 text-xs text-muted-foreground">
                  Changing the manager moves this person and everyone below
                  them.
                </p>
              </div>
              <label className="flex items-start gap-3 rounded-xl bg-secondary p-4 text-sm">
                <input
                  type="checkbox"
                  className="mt-0.5 size-5 shrink-0 accent-primary"
                  checked={published}
                  disabled={Boolean(hasPublishedReports || hiddenManager)}
                  onChange={(e) => setPublished(e.target.checked)}
                />
                <span>
                  <strong className="block text-ink">Show on Our Team</strong>
                  <span className="mt-1 block text-muted-foreground">
                    {hiddenManager
                      ? "Publish the selected manager first or choose a different one."
                      : hasPublishedReports
                        ? "Reassign or hide published direct reports before hiding their manager."
                        : "Visitors will see this profile, including any contact details you enter."}
                  </span>
                </span>
              </label>
              <div>
                <Label htmlFor="member-department">Department</Label>
                <Input
                  id="member-department"
                  name="department"
                  className="mt-2"
                  defaultValue={member?.department}
                  maxLength={120}
                  list="team-departments"
                />
                <datalist id="team-departments">
                  {Array.from(
                    new Set([
                      ...departments.map((d) => d.name),
                      ...members.map((p) => p.department),
                    ]),
                  )
                    .filter(Boolean)
                    .map((d) => (
                      <option key={d} value={d} />
                    ))}
                </datalist>
              </div>
              <div>
                <Label htmlFor="member-bio">
                  Biography and responsibilities
                </Label>
                <Textarea
                  id="member-bio"
                  name="bio"
                  className="mt-2"
                  defaultValue={member?.bio}
                  maxLength={1200}
                  rows={3}
                />
              </div>
              {(
                [
                  ["education", "Education and qualifications", 300],
                  ["highlight", "Career highlight", 300],
                  ["email", "Public work email", 254],
                  ["phone", "Public work phone", 32],
                ] as const
              ).map(([key, label, max]) => (
                <div key={key}>
                  <Label htmlFor={"member-" + key}>{label}</Label>
                  <Input
                    id={"member-" + key}
                    name={key}
                    type={
                      key === "email"
                        ? "email"
                        : key === "phone"
                          ? "tel"
                          : "text"
                    }
                    className="mt-2"
                    defaultValue={member?.[key]}
                    maxLength={max}
                    autoComplete="off"
                  />
                </div>
              ))}
            </fieldset>
          </div>
          <div className="border-t px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-7">
            {error && (
              <p role="alert" className="mb-3 text-sm text-destructive">
                {error}
              </p>
            )}
            <div className="flex gap-3">
              {editable && (
                <button
                  type="submit"
                  disabled={busy}
                  className="min-h-11 flex-1 rounded-full bg-primary px-4 font-semibold text-primary-foreground disabled:opacity-60"
                >
                  {busy
                    ? "Saving…"
                    : published
                      ? member?.published
                        ? "Save changes"
                        : "Publish member"
                      : member?.published
                        ? "Hide profile"
                        : "Save hidden profile"}
                </button>
              )}
              <button
                type="button"
                disabled={busy}
                onClick={close}
                className="min-h-11 rounded-full border px-6 font-semibold text-ink"
              >
                {editable ? "Cancel" : "Close"}
              </button>
            </div>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  );
}
