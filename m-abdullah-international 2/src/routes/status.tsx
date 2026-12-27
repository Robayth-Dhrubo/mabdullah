import { PublishedText } from "@/components/site/published-text";
import { useFormReady } from "@/lib/use-form-ready";
import { useLocale, useT as useTranslate } from "@/lib/i18n";
import { createFileRoute } from "@tanstack/react-router";
import {
  BadgeCheck,
  FileCheck2,
  Inbox,
  ListChecks,
  MessagesSquare,
  PlaneTakeoff,
  ScanSearch,
  Search,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";

import { PageShell } from "@/components/site/page-shell";
import { Band, Head } from "@/components/site/blocks";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useSiteSettings } from "@/lib/use-settings";
import { officeDirectory } from "@/lib/contact";
import { stageExplanation, stageLabel } from "@/lib/domain";
import { lookupStatus, type StatusAnswer } from "@/api/public";

export const Route = createFileRoute("/status")({
  head: () => ({
    meta: [
      { title: "Track Your Application | M Abdullah International" },
      {
        name: "description",
        content:
          "Look up where your application stands using the reference number issued when you submitted your CV.",
      },
    ],
  }),
  component: StatusPage,
});

// The last stage, a closed application, is explained when it is looked up.
const stages = Object.values(stageLabel).slice(0, -1);
const stageIcons: LucideIcon[] = [
  Inbox,
  ScanSearch,
  ListChecks,
  MessagesSquare,
  BadgeCheck,
  FileCheck2,
  PlaneTakeoff,
];

export function StatusPage() {
  const { phones } = officeDirectory(useSiteSettings());
  const tr = useTranslate();
  const number = new Intl.NumberFormat(useLocale());
  const [reference, setReference] = useState("");
  const [answer, setAnswer] = useState<StatusAnswer | null>(null);
  const ready = useFormReady();
  const [busy, setBusy] = useState(false);

  return (
    <PageShell
      overlap
      eyebrow="Track your application"
      title="Where your application stands."
      intro="Enter the reference number from your application. Lost it? Call us from the phone number you applied with."
    >
      <div
        className="relative z-10"
        style={{
          background: "linear-gradient(var(--ink) 6rem, transparent 6rem)",
        }}
      >
        <div className="container-x">
          <div className="mx-auto max-w-3xl">
            <fieldset disabled={!ready} className="min-w-0">
              <form
                method="post"
                className="rounded-[1.75rem] bg-white p-6 shadow-lift sm:p-9"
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
                <Label htmlFor="reference" className="text-base font-semibold">
                  {tr("Reference number")}
                </Label>
                <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                  <Input
                    id="reference"
                    disabled={busy}
                    name="reference"
                    required
                    value={reference}
                    onChange={(event) => {
                      setReference(event.target.value);
                      setAnswer(null);
                    }}
                    dir="ltr"
                    placeholder="MAI-2026-ACDEF349HJKT"
                    className="h-14 rounded-full px-6 text-lg"
                    autoComplete="off"
                  />
                  <button
                    type="submit"
                    disabled={busy}
                    className="inline-flex h-14 shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-8 font-semibold text-primary-foreground disabled:opacity-60"
                  >
                    <Search className="h-4 w-4" />
                    {tr(busy ? "Checking…" : "Check status")}
                  </button>
                </div>
                <p className="mt-4 text-sm text-muted-foreground">
                  {tr("Checking is free. Nobody may ask you to pay for it.")}
                </p>
              </form>
            </fieldset>

            {answer?.found ? (
              <div
                role="status"
                className="mt-6 rounded-2xl border border-brand/40 bg-brand/10 p-8"
              >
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
                  {tr(stageExplanation[answer.stage])}
                </p>
                {answer.jobTitle ? (
                  <p className="mt-4 text-sm text-muted-foreground">
                    {tr("Applied for:")}{" "}
                    <PublishedText value={answer.jobTitle} />
                  </p>
                ) : null}
              </div>
            ) : answer ? (
              <div role="alert" className="mt-6 rounded-2xl border bg-card p-8">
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
          </div>
        </div>
      </div>
      <Band>
        <Head eyebrow="The stages" title="From received to ready to travel." />
        <ol className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-7">
          {stages.map((name, index) => {
            const Icon = stageIcons[index]!;
            return (
              <li
                key={name}
                className="flex min-h-36 flex-col justify-between gap-6 rounded-[1.25rem] bg-secondary p-3.5 min-[22rem]:p-4 sm:p-5 xl:p-4 last:col-span-2 xl:min-h-44 xl:last:col-span-1"
              >
                <span className="flex items-center justify-between">
                  <Icon
                    aria-hidden
                    className="size-7 text-primary"
                    strokeWidth={1.5}
                  />
                  <span
                    aria-hidden
                    className="font-display text-xl text-primary/40"
                  >
                    {number.format(index + 1)}
                  </span>
                </span>
                <span className="font-display text-[0.9rem] leading-tight text-ink min-[22rem]:text-base sm:text-xl xl:text-base">
                  {tr(name)}
                </span>
              </li>
            );
          })}
        </ol>
      </Band>
    </PageShell>
  );
}
