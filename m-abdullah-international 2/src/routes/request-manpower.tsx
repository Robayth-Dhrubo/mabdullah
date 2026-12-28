import { useFormReady } from "@/lib/use-form-ready";
import { useLocale, useT as useTranslate, useLocalPath } from "@/lib/i18n";
import { useSiteSettings } from "@/lib/use-settings";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import {
  SelectField,
  TextAreaField,
  TextField,
} from "@/components/site/form-field";
import { submitManpowerRequest } from "@/api/public";
import { useLocalized } from "@/lib/i18n";
import { PageShell } from "@/components/site/page-shell";
import { Band, FormsClosed } from "@/components/site/blocks";
import { FormStep } from "@/components/site/form-step";
import { demandSteps as rawDemandSteps } from "@/lib/employers";

export const Route = createFileRoute("/request-manpower")({
  head: () => ({
    meta: [
      { title: "Request Manpower | M Abdullah International" },
      {
        name: "description",
        content:
          "Send your manpower requirement: trades, headcount, terms and timeline. We reply with what we can supply and by when.",
      },
    ],
  }),
  component: RequestManpowerPage,
});

const timelines = [
  "Within 1 month",
  "1 to 3 months",
  "3 to 6 months",
  "Planning ahead, no fixed date",
];

export function RequestManpowerPage() {
  const localPath = useLocalPath();
  const tr = useTranslate();
  const { destinations, trades: workerCategories } = useSiteSettings();
  const activeCountries = destinations.filter((c) => !c.isTarget);
  const demandSteps = useLocalized(rawDemandSteps);
  const number = new Intl.NumberFormat(useLocale());

  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { intakeEnabled } = useSiteSettings();
  const ready = useFormReady();
  const [busy, setBusy] = useState(false);

  return (
    <PageShell
      eyebrow="Request manpower"
      title="Tell us"
      accent="who you need."
      intro="Trades, headcount and dates. Your salary and terms stay between us."
    >
      <Band tone="sand">
        {!intakeEnabled && !sent && (
          <FormsClosed text="Online requests are not open yet. Call or message us with your requirement." />
        )}
        <div className="grid items-start gap-6 lg:grid-cols-[1.6fr_1fr] lg:gap-10">
          <div className="min-w-0">
            {sent ? (
              <div className="rounded-[1.75rem] bg-white p-8 sm:p-10">
                <p className="font-display text-lg font-semibold text-ink">
                  {tr("Your requirement is with us")}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink">
                  {tr(
                    "We will come back to you with what we can realistically supply and by when, even if the answer is that we cannot.",
                  )}
                </p>
              </div>
            ) : (
              <fieldset disabled={!intakeEnabled || !ready} className="min-w-0">
                <form
                  method="post"
                  className="space-y-4"
                  onSubmit={(event) => {
                    event.preventDefault();
                    const form = new FormData(event.currentTarget);
                    const text = (key: string) => String(form.get(key) ?? "");
                    setBusy(true);
                    setError(null);
                    void submitManpowerRequest({
                      data: {
                        consent: form.has("consent"),
                        company: text("company"),
                        contactName: text("contactName"),
                        position: text("position"),
                        email: text("email"),
                        phone: text("phone"),
                        countrySlug: text("countrySlug") || undefined,
                        categorySlug: text("categorySlug"),
                        headcount: Number(text("headcount") || 0),
                        timeline: text("timeline"),
                        roles: text("roles"),
                        terms: text("terms"),
                        message: text("message"),
                      },
                    })
                      .then((result) => {
                        if (result.ok) setSent(true);
                        else setError(result.message);
                      })
                      .catch(() =>
                        setError(
                          "Could not confirm your submission. Please contact the office before resending.",
                        ),
                      )
                      .finally(() => setBusy(false));
                  }}
                >
                  <FormStep step={1} title="Your company">
                    <TextField
                      id="company"
                      label="Company name"
                      required
                      autoComplete="organization"
                    />
                    <div className="grid gap-6 sm:grid-cols-2">
                      <TextField
                        id="contactName"
                        label="Contact person"
                        required
                        autoComplete="name"
                      />
                      <TextField
                        id="position"
                        label="Position"
                        autoComplete="organization-title"
                      />
                    </div>
                    <div className="grid gap-6 sm:grid-cols-2">
                      <TextField
                        id="email"
                        label="Email address"
                        type="email"
                        required
                        autoComplete="email"
                      />
                      <TextField
                        id="phone"
                        label="Phone or WhatsApp"
                        type="tel"
                        required
                        autoComplete="tel"
                      />
                    </div>
                    <SelectField
                      id="countrySlug"
                      label="Country of operation"
                      options={activeCountries.map((country) => ({
                        value: country.slug,
                        label: country.name,
                      }))}
                      hint="If your country is not listed, name it under Anything else. We may still be able to help."
                    />
                  </FormStep>

                  <FormStep step={2} title="The requirement">
                    <div className="grid gap-6 sm:grid-cols-2">
                      <SelectField
                        id="categorySlug"
                        label="Trade group"
                        options={workerCategories.map((category) => ({
                          value: category.slug,
                          label: category.name,
                        }))}
                        required
                      />
                      <TextField
                        id="headcount"
                        label="Headcount"
                        type="number"
                        required
                        placeholder="For example 40"
                      />
                    </div>
                    <SelectField
                      id="timeline"
                      label="When do you need them on site?"
                      options={timelines}
                      required
                    />
                    <TextAreaField
                      id="roles"
                      label="Roles and skills required"
                      rows={4}
                      required
                      placeholder="Specific trades, certificates, years of experience, any licence requirements."
                    />
                    <TextAreaField
                      id="terms"
                      label="Salary, benefits and contract terms"
                      rows={4}
                      required
                      placeholder="Monthly salary and currency, accommodation, food, transport, working hours, overtime, contract length."
                    />
                    <TextAreaField
                      id="message"
                      label="Anything else"
                      rows={3}
                    />
                  </FormStep>

                  {error ? (
                    <p className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
                      {error}
                    </p>
                  ) : null}
                  <label className="flex items-start gap-3 rounded-[1.5rem] bg-white p-6 text-sm">
                    <input
                      name="consent"
                      required
                      type="checkbox"
                      className="size-5 shrink-0 accent-primary"
                    />
                    <span>
                      {tr(
                        "I agree to the use of my information to answer this enquiry under the",
                      )}{" "}
                      <a
                        className="underline"
                        href={localPath("/privacy")}
                        target="_blank"
                      >
                        {tr("privacy policy")}
                      </a>
                      .
                    </span>
                  </label>
                  <button
                    type="submit"
                    disabled={busy}
                    className="inline-flex h-14 w-full items-center justify-center rounded-full bg-primary text-lg font-semibold text-primary-foreground disabled:opacity-60"
                  >
                    {tr(busy ? "Sending…" : "Send requirement")}
                  </button>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {tr(
                      "We use what you send to answer your requirement and nothing else. Terms you share are not published without your approval.",
                    )}
                  </p>
                </form>
              </fieldset>
            )}
          </div>

          <aside className="rounded-[1.75rem] bg-ink p-7 text-white sm:p-8 lg:sticky lg:top-26">
            <h2 className="text-2xl font-normal !text-white">
              {tr("What happens next")}
            </h2>
            <ol className="mt-7">
              {demandSteps.map((step, index) => (
                <li
                  key={step.title}
                  className="relative flex gap-4 pb-6 last:pb-0 [&:not(:last-child)]:before:absolute [&:not(:last-child)]:before:bottom-0 [&:not(:last-child)]:before:start-[1.06rem] [&:not(:last-child)]:before:top-9 [&:not(:last-child)]:before:w-px [&:not(:last-child)]:before:bg-white/20"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-cyan/60 text-sm font-semibold text-cyan">
                    {number.format(index + 1)}
                  </span>
                  <span className="pt-1.5 leading-snug text-white/90">
                    {step.title}
                  </span>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </Band>
    </PageShell>
  );
}
