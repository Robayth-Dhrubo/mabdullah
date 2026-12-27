import { useBlocker } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  CalendarPlus,
  ChevronLeft,
  Download,
  LockKeyhole,
  Mail,
  MessageCircle,
  Phone,
  Trash2,
} from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  adminCvLink,
  adminDeleteApplication,
  adminSetStage,
} from "@/api/admin";
import { useAllowed } from "./access";
import { When } from "./parts";
import { NativeSelect } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import {
  stageLabel,
  type Application,
  type ApplicationStage,
} from "@/lib/domain";
import {
  activities,
  officeDay,
  reviewNotes,
  stages,
  titleOf,
  type FollowUp,
} from "@/lib/recruitment";
import { dueForReview } from "@/lib/publication";
import { useSiteSettings } from "@/lib/use-settings";

const colours: Record<ApplicationStage, string> = {
  received: "#2c8d68",
  under_review: "#cf880d",
  shortlisted: "#4973be",
  interview: "#0c9a9b",
  selected: "#0b7250",
  documentation: "#9b65ac",
  ready_to_travel: "#216994",
  closed: "#7b858b",
};
export function Stage({ stage }: { stage: ApplicationStage }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold leading-snug">
      <span
        aria-hidden
        className="size-2 shrink-0 rounded-full"
        style={{ background: colours[stage] }}
      />
      {stageLabel[stage]}
    </span>
  );
}
function Detail({ label, value }: { label: string; value?: ReactNode }) {
  if (!value) return null;
  return (
    <div className="grid grid-cols-[minmax(5rem,28%)_minmax(0,1fr)] gap-2">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="whitespace-pre-line font-medium">{value}</dd>
    </div>
  );
}
const contact =
  "inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-primary hover:underline";
const arrow =
  "grid size-11 shrink-0 place-items-center rounded-lg border bg-card hover:bg-secondary disabled:opacity-35";
const candidateFields = [
  ["phone", "Phone", "tel", 32],
  ["whatsapp", "WhatsApp", "tel", 32],
  ["email", "Email", "email", 254],
  ["presentAddress", "Present address", "text", 400],
] as const;
function contactValues(a: Application) {
  return {
    phone: a.phone,
    whatsapp: a.whatsapp ?? "",
    email: a.email ?? "",
    presentAddress: a.presentAddress,
  };
}
const whatsappLink = (number: string) =>
  "https://wa.me/" + number.replace(/\D/g, "").replace(/^0(?=1)/, "880");
export function CandidateReview({
  row: a,
  index,
  count,
  board,
  onGo,
  onBack,
  onSaved,
}: {
  row: Application;
  index: number;
  count: number;
  board: boolean;
  onGo: (index: number) => void;
  onBack: () => void;
  onSaved: (
    action: "save" | "next" | "remove",
    stage: ApplicationStage,
  ) => Promise<void>;
}) {
  const editable = useAllowed("applications", "edit");
  const mayOpenCv = useAllowed("cvs", "view");
  const { retentionDays } = useSiteSettings();
  const [original, setOriginal] = useState(a);
  const [stage, setStage] = useState(a.stage);
  const initial = reviewNotes(original.internalNotes);
  const [notes, setNotes] = useState(initial.notes);
  const [task, setTask] = useState(initial.task);
  const [correction, setCorrection] = useState(() => contactValues(a));
  const [correcting, setCorrecting] = useState(false);
  const contactChanged = candidateFields.some(
    ([key]) => correction[key] !== (original[key] ?? ""),
  );
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const done = useRef(false);
  const [saved, setSaved] = useState(false);
  const dirty =
    contactChanged ||
    stage !== original.stage ||
    notes !== initial.notes ||
    task?.day !== initial.task?.day ||
    task?.time !== initial.task?.time ||
    task?.kind !== initial.task?.kind;
  const stale = original.revision !== a.revision;
  useEffect(() => {
    if (busy || (!saved && (!stale || dirty))) return;
    setSaved(false);
    setOriginal(a);
    setCorrection(contactValues(a));
    setCorrecting(false);
    setStage(a.stage);
    setNotes(reviewNotes(a.internalNotes).notes);
    setTask(reviewNotes(a.internalNotes).task);
  }, [a, stale, dirty, busy, saved]);
  useBlocker({
    disabled: !dirty && !busy,
    enableBeforeUnload: () => !done.current && (dirty || busy),
    shouldBlockFn: () =>
      !done.current &&
      (busy ||
        !window.confirm("Leave this application and discard unsaved changes?")),
  });
  async function save(action: "save" | "next" | "remove") {
    if (busy) return;
    if (
      action === "remove" &&
      !confirm(
        "Permanently delete the application from " +
          a.fullName +
          " (" +
          a.reference +
          ") and its CV?",
      )
    )
      return;
    setMessage("");
    setBusy(true);
    try {
      const result =
        action === "remove"
          ? await adminDeleteApplication({ data: { id: a.id } })
          : await adminSetStage({
              data: {
                id: a.id,
                stage,
                internalNotes: notes,
                followUp: task,
                revision: original.revision,
                ...(contactChanged ? { contact: correction } : {}),
              },
            });
      if (!result.ok) {
        setMessage(
          Object.values(result.fieldErrors ?? {})[0] || result.message,
        );
        return;
      }
      done.current = true;
      await onSaved(action, stage);
      setSaved(true);
      setMessage("Saved.");
    } catch {
      setMessage(
        "Could not confirm this change. Check the record before retrying.",
      );
    } finally {
      done.current = false;
      setBusy(false);
    }
  }
  async function openCv() {
    setMessage("");
    try {
      const result = await adminCvLink({ data: { id: a.id } });
      if (!result.url) {
        setMessage(result.message || "CV unavailable.");
        return;
      }
      const download = document.createElement("a");
      download.href = result.url;
      download.rel = "noreferrer";
      download.click();
    } catch {
      setMessage("Unable to open the CV. Try again.");
    }
  }
  return (
    <section
      aria-label="Candidate review"
      className="min-w-0 bg-card px-4 pt-4 sm:px-6 sm:pt-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-2">
        <button
          type="button"
          onClick={onBack}
          className={contact + (board ? "" : " min-[900px]:hidden")}
        >
          <ChevronLeft className="size-4" />
          {board ? "Pipeline" : "Inbox"}
        </button>
        <span className="hidden font-bold text-sm text-primary min-[900px]:block">
          {a.reference}
        </span>
        <div className="flex items-center gap-2 text-xs tabular-nums">
          <button
            type="button"
            aria-label="Previous application"
            disabled={!index || busy}
            onClick={() => onGo(index - 1)}
            className={arrow}
          >
            <ArrowLeft className="size-4" />
          </button>
          {index + 1} of {count}
          <button
            type="button"
            aria-label="Next application"
            disabled={index + 1 >= count || busy}
            onClick={() => onGo(index + 1)}
            className={arrow}
          >
            <ArrowRight className="size-4" />
          </button>
        </div>
      </div>
      <span className="mt-2 block font-bold text-xs text-primary min-[900px]:hidden">
        {a.reference}
      </span>
      <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-2">
        <h2
          data-review-heading
          tabIndex={-1}
          className="font-display text-2xl font-semibold sm:text-3xl"
        >
          {a.fullName}
        </h2>
        <Stage stage={a.stage} />
      </div>
      <p className="mt-1 text-sm text-muted-foreground">
        {[titleOf(a), a.country].filter(Boolean).join(" · ")}
      </p>
      <div className="mt-2 flex flex-wrap gap-x-4 border-b pb-1 sm:gap-x-7">
        <a className={contact} href={"tel:" + a.phone.replace(/[^+\d]/g, "")}>
          <Phone className="size-4" />
          Call
        </a>
        {a.whatsapp && (
          <a
            className={contact}
            href={whatsappLink(a.whatsapp)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="size-4" />
            WhatsApp
          </a>
        )}
        {a.email && (
          <a className={contact} href={"mailto:" + a.email}>
            <Mail className="size-4" />
            Email
          </a>
        )}
      </div>
      <dl className="grid gap-2 py-4 text-sm">
        <Detail label="Experience" value={a.experience} />
        <Detail label="Languages" value={a.languages} />
        <Detail label="Passport" value={a.passportStatus} />
        <Detail label="Applied" value={<When at={a.submittedAt} />} />
      </dl>
      <details className="border-t text-sm">
        <summary className="cursor-pointer py-3 font-bold text-primary">
          Contact, address and education
        </summary>
        <dl className="grid gap-2 pb-4">
          <Detail label="Phone" value={a.phone} />
          <Detail label="WhatsApp" value={a.whatsapp} />
          <Detail label="Email" value={a.email} />
          <Detail label="Address" value={a.presentAddress} />
          <Detail label="Education" value={a.education} />
          <Detail label="Trade" value={a.category} />
        </dl>
      </details>
      <div className="flex min-h-12 flex-wrap items-center justify-between gap-x-3 border-y py-1 text-sm">
        <span>
          {!a.hasCv
            ? "No CV attached"
            : mayOpenCv
              ? "Candidate CV"
              : "CV access restricted"}
        </span>
        {a.hasCv && mayOpenCv && (
          <button onClick={openCv} className={contact}>
            <Download className="size-4" />
            Download CV
          </button>
        )}
      </div>
      {dueForReview(a.submittedAt, retentionDays) && (
        <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-900">
          Review period passed. Check the retention policy before taking action.
        </p>
      )}
      <form
        method="post"
        onSubmit={(e) => {
          e.preventDefault();
          void save("save");
        }}
      >
        <fieldset disabled={busy} className="min-w-0">
          {editable &&
            (correcting ? (
              <div className="mt-3 grid gap-3 rounded-xl border p-3 sm:grid-cols-2">
                <p className="text-sm text-muted-foreground sm:col-span-2">
                  Use details confirmed by the candidate. The change is recorded
                  in audit history.
                </p>
                {candidateFields.map(([key, title, type, limit]) => (
                  <label key={key} className="min-w-0 text-sm font-semibold">
                    {title}
                    <input
                      type={type}
                      value={correction[key]}
                      autoComplete="off"
                      maxLength={limit}
                      required={key === "phone" || key === "presentAddress"}
                      onChange={(e) => {
                        setCorrection({ ...correction, [key]: e.target.value });
                        setMessage("");
                      }}
                      className="mt-1 block h-11 w-full rounded-md border bg-card px-2 font-medium"
                    />
                  </label>
                ))}
                <button
                  type="button"
                  className="min-h-11 justify-self-start text-sm font-bold text-primary"
                  onClick={() => {
                    setCorrecting(false);
                    setCorrection(contactValues(original));
                    setMessage("");
                  }}
                >
                  Cancel contact edits
                </button>
              </div>
            ) : (
              <button
                type="button"
                className={contact}
                onClick={() => setCorrecting(true)}
              >
                Edit contact details
              </button>
            ))}

          <div className="my-4 rounded-xl bg-[#eff7f5] p-3">
            <label
              htmlFor="review-notes"
              className="mb-2 flex items-center gap-2 text-sm font-bold"
            >
              <LockKeyhole className="size-4" />
              Internal notes
            </label>
            {editable ? (
              <Textarea
                id="review-notes"
                value={notes}
                maxLength={2000}
                className="min-h-20 bg-white"
                rows={3}
                placeholder="Visible only to authorised staff"
                onChange={(e) => {
                  setNotes(e.target.value);
                  setMessage("");
                }}
              />
            ) : (
              <p className="whitespace-pre-line text-sm">
                {notes || "No notes yet."}
              </p>
            )}
          </div>
          {editable && (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="min-w-0 flex-1 basis-56 text-sm font-bold">
                Stage
                <NativeSelect
                  disabled={busy}
                  className="mt-1.5 font-medium"
                  value={stage}
                  onChange={(e) => {
                    setStage(e.target.value as ApplicationStage);
                    setMessage("");
                  }}
                >
                  {stages.map((s) => (
                    <option key={s} value={s}>
                      {stageLabel[s]}
                    </option>
                  ))}
                </NativeSelect>
              </label>
              {!task && (
                <button
                  type="button"
                  onClick={() => {
                    setTask({ day: officeDay(1), time: "10:00", kind: "Call" });
                    setMessage("");
                  }}
                  className={contact + " lg:mt-5"}
                >
                  <CalendarPlus className="size-4" />
                  Schedule a follow-up
                </button>
              )}
            </div>
          )}
          {stage !== a.stage && (
            <p className="mt-2 text-xs text-muted-foreground">
              The candidate can see the saved stage when tracking this
              application.
            </p>
          )}
          {task &&
            (editable ? (
              <div className="mt-4 rounded-lg border p-3 text-sm">
                <div className="flex flex-wrap items-center justify-between">
                  <strong>Follow-up · Dhaka time</strong>
                  <button
                    type="button"
                    className="min-h-11 text-primary underline"
                    onClick={() => {
                      setTask(null);
                      setMessage("");
                    }}
                  >
                    Remove
                  </button>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="min-w-0 sm:col-span-2">
                    Activity
                    <NativeSelect
                      value={task.kind}
                      onChange={(e) => {
                        setTask({
                          ...task,
                          kind: e.target.value as FollowUp["kind"],
                        });
                        setMessage("");
                      }}
                    >
                      {activities.map((k) => (
                        <option key={k}>{k}</option>
                      ))}
                    </NativeSelect>
                  </label>
                  <label className="min-w-0">
                    Date
                    <input
                      type="date"
                      required
                      className="block h-11 w-full rounded-md border bg-white px-2"
                      value={task.day}
                      onChange={(e) => {
                        setTask({ ...task, day: e.target.value });
                        setMessage("");
                      }}
                    />
                  </label>
                  <label className="min-w-0">
                    Time
                    <input
                      type="time"
                      required
                      className="block h-11 w-full rounded-md border bg-white px-2"
                      value={task.time}
                      onChange={(e) => {
                        setTask({ ...task, time: e.target.value });
                        setMessage("");
                      }}
                    />
                  </label>
                </div>
                <p className="mt-3 text-xs text-muted-foreground">
                  Staff reminder only. Contact the candidate separately.
                </p>
              </div>
            ) : (
              <p className="text-sm">
                {task.kind} · {task.day} at {task.time} Dhaka
              </p>
            ))}
          {editable && (
            <details className="mt-3 text-xs">
              <summary className="py-4 text-muted-foreground">
                More actions
              </summary>
              <button
                type="button"
                className="inline-flex min-h-11 items-center gap-2 text-destructive"
                onClick={() => void save("remove")}
              >
                <Trash2 className="size-4" />
                Delete application and CV
              </button>
            </details>
          )}
          <div className="sticky bottom-0 z-10 mt-1 border-t bg-card py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            <p
              role="status"
              className="mb-2 text-sm font-semibold empty:hidden"
            >
              {message ||
                (dirty && stale
                  ? "This record changed. Copy your notes and reload."
                  : "")}
            </p>
            {editable && (
              <div className="flex flex-wrap justify-end gap-2">
                <button
                  type="submit"
                  disabled={!dirty || busy || stale}
                  className="min-h-11 rounded-lg border px-4 text-sm font-bold disabled:opacity-50"
                >
                  {busy ? "Saving…" : "Save"}
                </button>
                {index + 1 < count && (
                  <button
                    type="button"
                    disabled={busy || stale}
                    onClick={(e) => {
                      if (!dirty) {
                        onGo(index + 1);
                        return;
                      }
                      if (e.currentTarget.form?.reportValidity())
                        void save("next");
                    }}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-bold text-white disabled:opacity-50"
                  >
                    {dirty ? "Save & next" : "Next"}
                    <ArrowRight className="size-4" />
                  </button>
                )}
              </div>
            )}
          </div>
        </fieldset>
      </form>
    </section>
  );
}
