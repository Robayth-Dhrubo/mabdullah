import { createFileRoute, useRouter } from "@tanstack/react-router";
import {
  ChevronDown,
  Download,
  Mail,
  MessageCircle,
  Phone,
  Trash2,
} from "lucide-react";
import { useState, type FormEvent } from "react";

import {
  adminCvLink,
  adminDeleteApplication,
  adminGetApplications,
  adminSetStage,
} from "@/api/admin";
import { useAllowed } from "@/components/admin/access";
import { Filters, Tag, When } from "@/components/admin/parts";
import { AdminPage, EmptyState, Panel } from "@/components/admin/shell";
import { Label } from "@/components/ui/label";
import { NativeSelect } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import type { Application, ApplicationStage } from "@/lib/domain";
import { stageLabel } from "@/lib/domain";
import { dueForReview } from "@/lib/publication";
import { useSiteSettings } from "@/lib/use-settings";

export const Route = createFileRoute("/admin/applications")({
  loader: () => adminGetApplications({ data: {} }),
  component: ApplicationsAdminPage,
});

const stages = Object.keys(stageLabel) as ApplicationStage[];

function ApplicationsAdminPage() {
  const applications = Route.useLoaderData();
  const router = useRouter();
  const [chosen, setChosen] = useState<ApplicationStage | "all">("all");
  const [open, setOpen] = useState<string | null>(null);

  const inStage = (stage: ApplicationStage) =>
    applications.filter((application) => application.stage === stage).length;
  // Only stages with somebody in them are worth a button.
  const used = stages.filter(inStage);
  const filter = chosen !== "all" && !used.includes(chosen) ? "all" : chosen;
  const shown = applications.filter(
    (application) => filter === "all" || application.stage === filter,
  );

  return (
    <AdminPage
      title="Applications"
      area="applications"
      intro="Everybody who sent a CV through the website, newest first."
    >
      {applications.length === 0 ? (
        <EmptyState
          title="No applications yet"
          body="When a candidate submits a CV it appears here with a reference number."
        />
      ) : (
        <>
          <Filters
            label="Show applications by stage"
            value={filter}
            onChange={setChosen}
            options={[
              { value: "all", label: "All", count: applications.length },
              ...used.map((stage) => ({
                value: stage,
                label: stageLabel[stage],
                count: inStage(stage),
              })),
            ]}
          />
          <div className="mt-5">
            <Panel>
              <ul className="divide-y">
                {shown.map((application) => (
                  <ApplicationRow
                    key={application.id}
                    application={application}
                    expanded={open === application.id}
                    onToggle={() =>
                      setOpen(open === application.id ? null : application.id)
                    }
                    onChanged={() => router.invalidate()}
                  />
                ))}
              </ul>
            </Panel>
          </div>
        </>
      )}
    </AdminPage>
  );
}

/** Candidates often leave out the country code of a Bangladeshi number. */
const whatsappLink = (number: string) =>
  "https://wa.me/" + number.replace(/\D/g, "").replace(/^0(?=1)/, "880");

const contactButton =
  "inline-flex h-11 items-center gap-2 rounded-full border bg-card px-4 text-sm font-semibold text-ink transition-colors hover:border-primary/40 hover:text-primary";

function ApplicationRow({
  application,
  expanded,
  onToggle,
  onChanged,
}: {
  application: Application;
  expanded: boolean;
  onToggle: () => void;
  onChanged: () => void;
}) {
  const [stage, setStage] = useState(application.stage);
  const [notes, setNotes] = useState(application.internalNotes ?? "");
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const { retentionDays } = useSiteSettings();
  const editable = useAllowed("applications", "edit");
  const mayOpenCv = useAllowed("cvs", "view");
  const changed =
    stage !== application.stage || notes !== (application.internalNotes ?? "");

  const remove = () => {
    if (
      !confirm(
        `Delete the application from ${application.fullName} (${application.reference}) and its CV? This cannot be undone.`,
      )
    )
      return;
    setBusy(true);
    void adminDeleteApplication({ data: { id: application.id } })
      .then((result) => {
        if (result.ok) onChanged();
        else setMessage(result.message);
      })
      .catch(() =>
        setMessage("Could not confirm the deletion. Refresh and check."),
      )
      .finally(() => setBusy(false));
  };

  const save = (event: FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setMessage(null);
    void adminSetStage({
      data: { id: application.id, stage, internalNotes: notes },
    })
      .then((result) => {
        setMessage(result.ok ? "Saved." : result.message);
        if (result.ok) onChanged();
      })
      .catch(() => setMessage("That could not be saved. Please try again."))
      .finally(() => setBusy(false));
  };

  const openCv = () => {
    setMessage(null);
    void adminCvLink({ data: { id: application.id } })
      .then((result) => {
        if (result.url) {
          const download = document.createElement("a");
          download.href = result.url;
          download.rel = "noreferrer";
          download.click();
        } else setMessage(result.message ?? null);
      })
      .catch(() => setMessage("Unable to open the CV. Try again."));
  };

  const stageId = "stage-" + application.id;
  const notesId = "notes-" + application.id;
  return (
    <li>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        className="flex w-full items-center gap-4 px-5 py-4 text-start sm:px-6"
      >
        <span className="min-w-0 flex-1">
          <span className="block font-display text-base font-semibold leading-snug text-ink">
            {application.fullName}
          </span>
          <span className="mt-1 block text-sm text-muted-foreground">
            {application.job?.title ?? "General registration"}
          </span>
          <span className="mt-1 block text-xs text-muted-foreground">
            <When at={application.submittedAt} /> · {application.reference}
          </span>
          <span className="mt-2.5 flex flex-wrap gap-2 sm:hidden">
            <Tag>{stageLabel[application.stage]}</Tag>
          </span>
          {dueForReview(application.submittedAt, retentionDays) && (
            <span className="mt-2.5 block">
              <Tag tone="warn">Review period passed. Keep or delete</Tag>
            </span>
          )}
        </span>
        <span className="hidden shrink-0 sm:block">
          <Tag>{stageLabel[application.stage]}</Tag>
        </span>
        <ChevronDown
          aria-hidden
          className={`size-5 shrink-0 text-muted-foreground transition-transform ${expanded ? "rotate-180" : ""}`}
        />
      </button>

      {expanded ? (
        <div className="space-y-6 px-5 pb-6 sm:px-6">
          <div className="flex flex-wrap gap-2">
            {application.hasCv && mayOpenCv && (
              <button
                type="button"
                onClick={openCv}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
              >
                <Download aria-hidden className="size-4" /> Download CV
              </button>
            )}
            <a
              href={"tel:" + application.phone.replace(/[^+\d]/g, "")}
              className={contactButton}
            >
              <Phone aria-hidden className="size-4" /> Call
            </a>
            {application.whatsapp && (
              <a
                href={whatsappLink(application.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className={contactButton}
              >
                <MessageCircle aria-hidden className="size-4" /> WhatsApp
              </a>
            )}
            {application.email && (
              <a href={"mailto:" + application.email} className={contactButton}>
                <Mail aria-hidden className="size-4" /> Email
              </a>
            )}
          </div>

          <div className="grid items-start gap-6 xl:grid-cols-[1.3fr_1fr]">
            <dl className="grid gap-x-6 gap-y-4 text-sm sm:grid-cols-2">
              <Detail label="Phone" value={application.phone} />
              <Detail label="WhatsApp" value={application.whatsapp} />
              <Detail label="Email" value={application.email} />
              <Detail label="Address" value={application.presentAddress} />
              <Detail label="Passport" value={application.passportStatus} />
              <Detail label="Languages" value={application.languages} />
              <Detail label="Education" value={application.education} wide />
              <Detail label="Experience" value={application.experience} wide />
              {!application.hasCv && (
                <Detail label="CV" value="None was uploaded" />
              )}
            </dl>

            {editable ? (
              <form
                onSubmit={save}
                className="space-y-4 rounded-2xl bg-surface p-5"
              >
                <div>
                  <Label htmlFor={stageId}>Stage</Label>
                  <div className="mt-2">
                    <NativeSelect
                      id={stageId}
                      value={stage}
                      disabled={busy}
                      onChange={(event) => {
                        setStage(event.target.value as ApplicationStage);
                        setMessage(null);
                      }}
                    >
                      {stages.map((option) => (
                        <option key={option} value={option}>
                          {stageLabel[option]}
                        </option>
                      ))}
                    </NativeSelect>
                  </div>
                  <p className="mt-1.5 text-xs text-muted-foreground">
                    The candidate sees this when they track their application.
                  </p>
                </div>
                <div>
                  <Label htmlFor={notesId}>Private notes</Label>
                  <Textarea
                    id={notesId}
                    rows={3}
                    value={notes}
                    onChange={(event) => {
                      setNotes(event.target.value);
                      setMessage(null);
                    }}
                    className="mt-2 bg-card"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    disabled={busy || !changed}
                    className="h-11 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground disabled:opacity-40"
                  >
                    {busy ? "Saving…" : "Save"}
                  </button>
                  <p role="status" className="text-sm text-primary">
                    {message}
                  </p>
                </div>
              </form>
            ) : (
              <dl className="space-y-4 rounded-2xl bg-surface p-5 text-sm">
                <Detail label="Stage" value={stageLabel[application.stage]} />
                <Detail
                  label="Private notes"
                  value={application.internalNotes || "None"}
                />
                <p role="status" className="text-primary empty:hidden">
                  {message}
                </p>
              </dl>
            )}
          </div>

          {editable && (
            <button
              type="button"
              onClick={remove}
              disabled={busy}
              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-destructive hover:underline disabled:opacity-40"
            >
              <Trash2 aria-hidden className="size-4" /> Delete application and
              CV
            </button>
          )}
        </div>
      ) : null}
    </li>
  );
}

function Detail({
  label,
  value,
  wide,
}: {
  label: string;
  value?: string | undefined;
  wide?: boolean;
}) {
  if (!value) return null;
  return (
    <div className={wide ? "sm:col-span-2" : ""}>
      <dt className="text-xs text-muted-foreground">{label}</dt>
      <dd className="mt-0.5 whitespace-pre-line break-words text-ink">
        {value}
      </dd>
    </div>
  );
}
