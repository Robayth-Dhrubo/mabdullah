import { createFileRoute, useRouter } from "@tanstack/react-router";
import { Download, ShieldCheck, Trash2 } from "lucide-react";
import { useState } from "react";

import { AdminPage, EmptyState, Panel } from "@/components/admin/shell";
import { Textarea } from "@/components/ui/textarea";
import type { Application, ApplicationStage } from "@/lib/domain";
import { stageLabel } from "@/lib/domain";
import { dueForReview } from "@/lib/publication";
import { useSiteSettings } from "@/lib/use-settings";
import {
  adminCvLink,
  adminDeleteApplication,
  adminGetApplications,
  adminSetStage,
} from "@/api/admin";

export const Route = createFileRoute("/admin/applications")({
  loader: () => adminGetApplications({ data: {} }),
  component: ApplicationsAdminPage,
});

const stages = Object.keys(stageLabel) as ApplicationStage[];

function ApplicationsAdminPage() {
  const applications = Route.useLoaderData();
  const router = useRouter();
  const [filter, setFilter] = useState<ApplicationStage | "all">("all");
  const [open, setOpen] = useState<string | null>(null);

  const shown = applications.filter(
    (application) => filter === "all" || application.stage === filter,
  );

  return (
    <AdminPage
      title="Applications"
      intro="Every CV submitted through the website. Only recruitment officers and administrators can open this page."
    >
      <div className="flex flex-wrap gap-2">
        {(["all", ...stages] as const).map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setFilter(option)}
            aria-pressed={filter === option}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
              filter === option
                ? "border-primary bg-primary text-primary-foreground"
                : "bg-card text-ink hover:border-primary/40"
            }`}
          >
            {option === "all" ? "All" : stageLabel[option]}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {shown.length === 0 ? (
          <EmptyState
            title="Nothing here yet"
            body="Applications submitted through the Submit your CV page land here, each with a reference number the candidate can quote."
          />
        ) : (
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
        )}
      </div>

      <div className="mt-8 flex items-start gap-4 rounded-2xl border bg-card p-6">
        <ShieldCheck
          className="mt-0.5 h-5 w-5 shrink-0 text-primary"
          strokeWidth={1.75}
        />
        <p className="text-sm leading-relaxed text-muted-foreground">
          A CV link expires in five minutes. Anyone with the link can use it
          during that time. Keep links private and download a CV only when
          reviewing the application.
        </p>
      </div>
    </AdminPage>
  );
}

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
  const [notes, setNotes] = useState(application.internalNotes ?? "");
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const { retentionDays } = useSiteSettings();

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

  const setStage = (stage: ApplicationStage) => {
    setBusy(true);
    void adminSetStage({
      data: { id: application.id, stage, internalNotes: notes },
    })
      .then((result) => {
        setMessage(result.ok ? "Saved." : result.message);
        if (result.ok) onChanged();
      })
      .finally(() => setBusy(false));
  };

  const openCv = () => {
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

  return (
    <li className="px-6 py-5">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full flex-wrap items-center justify-between gap-4 text-left"
      >
        <div className="min-w-0">
          <p className="font-display text-base font-semibold text-ink">
            {application.fullName}{" "}
            {dueForReview(application.submittedAt, retentionDays) && (
              <span className="text-amber-800 text-xs">
                {" "}
                · Review period passed — keep or delete
              </span>
            )}
          </p>
          <p className="mt-0.5 text-sm text-muted-foreground">
            {application.reference} ·{" "}
            {application.job?.title ?? "General registration"}
          </p>
        </div>
        <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">
          {stageLabel[application.stage]}
        </span>
      </button>

      {expanded ? (
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <dl className="space-y-3 text-sm">
            <Detail label="Phone" value={application.phone} />
            {application.whatsapp ? (
              <Detail label="WhatsApp" value={application.whatsapp} />
            ) : null}
            {application.email ? (
              <Detail label="Email" value={application.email} />
            ) : null}
            <Detail label="Address" value={application.presentAddress} />
            <Detail label="Passport" value={application.passportStatus} />
            <Detail label="Education" value={application.education} />
            <Detail label="Experience" value={application.experience} />
            {application.languages ? (
              <Detail label="Languages" value={application.languages} />
            ) : null}
          </dl>

          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              Move to
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {stages.map((stage) => (
                <button
                  key={stage}
                  type="button"
                  disabled={busy || stage === application.stage}
                  onClick={() => setStage(stage)}
                  className="rounded-full border px-3 py-1 text-xs font-medium text-ink disabled:opacity-40"
                >
                  {stageLabel[stage]}
                </button>
              ))}
            </div>

            <label
              htmlFor={`notes-${application.id}`}
              className="mt-5 block text-xs uppercase tracking-wide text-muted-foreground"
            >
              Internal notes
            </label>
            <Textarea
              id={`notes-${application.id}`}
              rows={3}
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              className="mt-2"
            />
            <p className="mt-1.5 text-xs text-muted-foreground">
              Not shown to the candidate. Saved when you move the stage.
            </p>

            {application.hasCv ? (
              <button
                type="button"
                onClick={openCv}
                className="mt-5 inline-flex h-10 items-center gap-2 rounded-full border px-5 text-sm font-semibold text-ink"
              >
                <Download className="h-4 w-4" /> Open CV
              </button>
            ) : (
              <p className="mt-5 text-sm text-muted-foreground">
                No CV was uploaded with this application.
              </p>
            )}

            <button
              type="button"
              onClick={remove}
              disabled={busy}
              className="mt-5 flex h-10 items-center gap-2 rounded-full border border-destructive/40 px-5 text-sm font-semibold text-destructive disabled:opacity-40"
            >
              <Trash2 className="h-4 w-4" /> Delete application and CV
            </button>

            {message ? (
              <p className="mt-4 text-sm text-primary">{message}</p>
            ) : null}
          </div>
        </div>
      ) : null}
    </li>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs uppercase tracking-wide text-muted-foreground">
        {label}
      </dt>
      <dd className="mt-0.5 whitespace-pre-line text-ink">{value}</dd>
    </div>
  );
}
