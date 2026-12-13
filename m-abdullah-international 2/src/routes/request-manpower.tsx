import { useFormReady } from "@/lib/use-form-ready";
import { useT as useTranslate, useLocalPath } from "@/lib/i18n";
import { DemoForm } from "@/components/site/demo-form";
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
import { NoteBand, Section, SectionHead } from "@/components/site/section";
import { activeCountries as rawActiveCountries } from "@/lib/countries";
import { demandSteps as rawDemandSteps } from "@/lib/employers";
import { workerCategories as rawWorkerCategories } from "@/lib/services";
import { slugify } from "@/lib/utils";

export const Route = createFileRoute("/request-manpower")({
  head: () => ({
    meta: [
      { title: "Request Manpower — M Abdullah International" },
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

  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { demo, intakeEnabled } = useSiteSettings();
  const ready = useFormReady();
  const [busy, setBusy] = useState(false);

  return (
    <PageShell
      breadcrumb="Home / For employers / Request manpower"
      eyebrow="Request manpower"
      title={
        demo
          ? "Employer request demo"
          : "Send the requirement. We'll tell you what's realistic."
      }
      intro={
        demo
          ? "Preview a fictional request for five workers. No employer will be contacted."
          : "The more precise the brief, the more useful our answer. Salary and terms stay between us until you approve what we publish."
      }
    >
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div className="rounded-2xl border bg-card p-8 md:p-10">
            {sent ? (
              <div className="rounded-2xl border border-brand/40 bg-brand/10 p-8">
                <p className="font-display text-lg font-semibold text-ink">
                  {tr("Your requirement is with us")}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink">
                  {tr(
                    "We will come back to you with what we can realistically supply and by when — including if the answer is that we cannot.",
                  )}
                </p>
              </div>
            ) : demo ? (
              <DemoForm kind="employer" />
            ) : (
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
                  className="space-y-8"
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
                  <fieldset className="space-y-6">
                    <legend className="font-display text-xl font-semibold text-ink">
                      {tr("Your company")}
                    </legend>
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
                      hint="If your country is not listed, use the message field — we may still be able to help."
                    />
                  </fieldset>

                  <fieldset className="space-y-6">
                    <legend className="font-display text-xl font-semibold text-ink">
                      {tr("The requirement")}
                    </legend>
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
                  </fieldset>

                  {error ? (
                    <p className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
                      {error}
                    </p>
                  ) : null}
                  <label className="flex items-start gap-3 text-sm">
                    <input
                      name="consent"
                      required
                      type="checkbox"
                      className="mt-1"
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
                    className="inline-flex h-12 w-full items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground disabled:opacity-60"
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

          <aside>
            <SectionHead eyebrow="After you send it" title="How it proceeds." />
            <ol className="mt-8 space-y-3">
              {demandSteps.map((step, index) => (
                <li
                  key={step.title}
                  className="flex gap-4 rounded-2xl border bg-card px-6 py-5"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-semibold text-primary">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-display text-base font-semibold text-ink">
                      {step.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-6">
              <NoteBand>
                {tr(
                  "If we cannot fill your requirement in the time you need, we say so rather than take the demand letter and keep you waiting.",
                )}
              </NoteBand>
            </div>
          </aside>
        </div>
      </Section>
    </PageShell>
  );
}
