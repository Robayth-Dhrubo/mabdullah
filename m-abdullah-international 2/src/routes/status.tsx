import { useFormReady } from "@/lib/use-form-ready";
import { useT as useTranslate, useLocalPath } from "@/lib/i18n";
import { useSiteSettings } from "@/lib/use-settings";
import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useEffect, useState } from "react";

import { PageShell } from "@/components/site/page-shell";
import { NoteBand, Section, SectionHead } from "@/components/site/section";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { phones } from "@/lib/contact";
import { stageExplanation, stageLabel } from "@/lib/domain";
import { lookupStatus, type StatusAnswer } from "@/api/public";

export const Route = createFileRoute("/status")({
  head: () => ({
    meta: [
      { title: "Check Application Status — M Abdullah International" },
      {
        name: "description",
        content:
          "Look up where your application stands using the reference number issued when you submitted your CV.",
      },
    ],
  }),
  component: StatusPage,
});

const stages = [
  {
    name: "Received",
    body: "Your CV and details are with us and your reference number is live.",
  },
  {
    name: "Under review",
    body: "A recruitment officer is checking your trade, experience and documents against open circulars.",
  },
  {
    name: "Shortlisted",
    body: "You have been put forward to an employer for a specific circular.",
  },
  {
    name: "Interview or trade test",
    body: "You have been called for assessment. The date and place are in the notice and in the call you receive.",
  },
  {
    name: "Selected",
    body: "The employer has selected you. Documentation and clearance begin.",
  },
  {
    name: "Documentation",
    body: "Medical, contract, visa and BMET clearance are in progress.",
  },
  {
    name: "Ready to travel",
    body: "Everything is in order and your departure is being scheduled.",
  },
];

export function StatusPage() {
  const localPath = useLocalPath();
  const tr = useTranslate();
  const [reference, setReference] = useState("");
  const [answer, setAnswer] = useState<StatusAnswer | null>(null);
  const { intakeEnabled: active, demo } = useSiteSettings();
  const intakeEnabled = active || demo;
  useEffect(() => {
    if (!demo) return;
    try {
      const saved = sessionStorage.getItem("mai_demo_ref");
      if (saved) {
        setReference(saved);
        sessionStorage.removeItem("mai_demo_ref");
      }
    } catch {
      // Manual entry is always available.
    }
  }, [demo]);
  const ready = useFormReady();
  const [busy, setBusy] = useState(false);

  return (
    <PageShell
      breadcrumb="Home / Application status"
      eyebrow="Application status"
      title="Where your application stands."
      intro={
        demo
          ? "Enter the reference number from a sample application."
          : "Enter the reference number we gave you when you submitted your CV. If you have lost it, call the office with the phone number you applied with."
      }
    >
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <fieldset disabled={!intakeEnabled || !ready} className="min-w-0">
              {!intakeEnabled && (
                <p
                  role="status"
                  className="mb-5 rounded-xl bg-secondary p-4 text-sm text-ink"
                >
                  {tr("Online service is currently unavailable. Please")}{" "}
                  <a
                    className="font-semibold underline"
                    href={localPath("/contact")}
                  >
                    {tr("contact the office by phone")}
                  </a>
                  .
                </p>
              )}
              <form
                method="post"
                className="rounded-2xl border bg-card p-8"
                onSubmit={(event) => {
                  event.preventDefault();
                  setBusy(true);
                  void lookupStatus({ data: { reference } })
                    .then(setAnswer)
                    .catch(() =>
                      setAnswer({
                        found: false,
                        message:
                          "Could not check the reference. Please try again.",
                      }),
                    )
                    .finally(() => setBusy(false));
                }}
              >
                <Label htmlFor="reference">{tr("Reference number")}</Label>
                <Input
                  id="reference"
                  name="reference"
                  required
                  value={reference}
                  onChange={(event) => {
                    setReference(event.target.value);
                    setAnswer(null);
                  }}
                  dir="ltr"
                  placeholder="MAI-2026-ACDEF349HJKT"
                  className="mt-2"
                  autoComplete="off"
                />
                <button
                  type="submit"
                  disabled={busy}
                  className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary font-semibold text-primary-foreground disabled:opacity-60"
                >
                  <Search className="h-4 w-4" />
                  {tr(busy ? "Checking…" : "Check status")}
                </button>
              </form>
            </fieldset>

            {answer?.found ? (
              <div className="mt-6 rounded-2xl border border-brand/40 bg-brand/10 p-8">
                <p
                  dir="ltr"
                  className="break-all text-xs uppercase tracking-wide text-muted-foreground"
                >
                  {answer.reference}
                </p>
                <p className="mt-2 font-display text-2xl font-semibold text-ink">
                  {tr(stageLabel[answer.stage])}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink">
                  {tr(
                    demo && answer.stage === "received"
                      ? "Sample application saved for staff review."
                      : stageExplanation[answer.stage],
                  )}
                </p>
                {answer.jobTitle ? (
                  <p className="mt-4 text-sm text-muted-foreground">
                    {tr("Applied for:")} {tr(answer.jobTitle)}
                  </p>
                ) : null}
              </div>
            ) : answer ? (
              <div className="mt-6 rounded-2xl border bg-card p-8">
                <p className="font-display text-lg font-semibold text-ink">
                  {tr("Not found")}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {tr(answer.message)}
                </p>
                <ul className="mt-5 space-y-1.5">
                  {phones
                    .filter((phone) => phone.place !== "Saudi Arabia")
                    .map((phone) => (
                      <li key={phone.number}>
                        <a
                          href={`tel:${phone.number.replace(/[^+\d]/g, "")}`}
                          className="font-semibold text-primary hover:underline"
                        >
                          {phone.number}
                        </a>
                      </li>
                    ))}
                </ul>
              </div>
            ) : null}

            <div className="mt-6">
              <NoteBand>
                {tr(
                  "Nobody will ever ask you for a payment to release your status. Checking where your application stands is free, here and on the phone.",
                )}
              </NoteBand>
            </div>
          </div>

          <div>
            <SectionHead eyebrow="The stages" title="What each status means." />
            <ol className="mt-8 space-y-3">
              {stages.map((stage, index) => (
                <li
                  key={stage.name}
                  className="flex gap-5 rounded-2xl border bg-card px-6 py-5"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-primary">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-display text-base font-semibold text-ink">
                      {tr(stage.name)}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {tr(stage.body)}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
