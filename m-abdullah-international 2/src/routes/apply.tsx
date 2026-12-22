import { useFormReady } from "@/lib/use-form-ready";
import { useT as useTranslate, useLocalPath } from "@/lib/i18n";
import { DemoForm } from "@/components/site/demo-form";
import { useSiteSettings } from "@/lib/use-settings";
import { createFileRoute, useLocation } from "@tanstack/react-router";
import { ShieldCheck } from "lucide-react";
import { useState } from "react";

import {
  Field,
  SelectField,
  TextAreaField,
  TextField,
} from "@/components/site/form-field";
import { submitApplication } from "@/api/public";
import { PageShell } from "@/components/site/page-shell";
import { NoteBand, Section } from "@/components/site/section";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { countries } from "@/lib/countries";
import { usePageData } from "@/lib/page-data";
import { applyLoader } from "@/lib/page-loaders";
import { slugify } from "@/lib/utils";
import { jobCategories } from "@/lib/services";

export const Route = createFileRoute("/apply")({
  loader: applyLoader,
  head: () => ({
    meta: [
      { title: "Submit Your CV — M Abdullah International" },
      {
        name: "description",
        content:
          "Register with M Abdullah International. Submit your CV for a specific job circular or for general consideration.",
      },
    ],
  }),
  component: ApplyPage,
});

const passportOptions = [
  "I hold a valid passport",
  "My passport has expired",
  "I have applied for a passport",
  "I do not have a passport yet",
];

export function ApplyPage() {
  const localPath = useLocalPath();
  const tr = useTranslate();
  const jobs = usePageData<Awaited<ReturnType<typeof applyLoader>>>();
  const search = useLocation({ select: (location) => location.searchStr });
  const requestedJob = new URLSearchParams(search).get("job");
  const selectedJob = jobs.find((job) => job.slug === requestedJob)?.slug ?? "";
  const [reference, setReference] = useState<string | null>(null);
  const [consented, setConsented] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const { demo, intakeEnabled, destinations, trades } = useSiteSettings();
  const ready = useFormReady();
  const [busy, setBusy] = useState(false);

  return (
    <PageShell
      title={demo ? "Application demo" : "Submit your CV"}
      intro={
        demo
          ? "Use the sample profile below to get a reference number. No personal documents are needed."
          : "Apply to a specific circular, or register generally and we will contact you when something in your trade comes up."
      }
    >
      <Section>
        <div className="grid items-start gap-7 lg:gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="min-w-0 rounded-2xl border bg-card p-5 sm:p-8 lg:p-10">
            {reference ? (
              <div className="rounded-2xl border border-brand/40 bg-brand/10 p-8">
                <p className="font-display text-lg font-semibold text-ink">
                  {tr("Your application is with us")}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink">
                  {tr(
                    "Write this reference number down. Quote it when you call, and use it to check where your application stands.",
                  )}
                </p>
                <p className="mt-5 rounded-xl bg-card px-5 py-4 text-center font-display text-2xl font-semibold tracking-wide text-ink">
                  {reference}
                </p>
                <a
                  href={localPath("/status")}
                  className="mt-5 inline-flex font-semibold text-primary hover:underline"
                >
                  {tr("Check your status")}
                </a>
              </div>
            ) : demo ? (
              <DemoForm kind="application" />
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
                    const cv = form.get("cv");
                    if (cv instanceof File && cv.size > 4 * 1024 * 1024) {
                      setError("Choose a file up to 4 MB.");
                      return;
                    }
                    form.set("consent", consented ? "true" : "false");
                    setBusy(true);
                    setError(null);
                    setFieldErrors({});
                    void submitApplication({ data: form })
                      .then((result) => {
                        if (result.ok) setReference(result.reference ?? null);
                        else {
                          setError(result.message);
                          setFieldErrors(result.fieldErrors ?? {});
                        }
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
                      {tr("About you")}
                    </legend>
                    <TextField
                      id="fullName"
                      label="Full name"
                      hint="Exactly as it appears in your passport."
                      required
                      autoComplete="name"
                    />
                    <div className="grid gap-6 sm:grid-cols-2">
                      <TextField
                        id="phone"
                        label="Phone number"
                        type="tel"
                        required
                        autoComplete="tel"
                      />
                      <TextField
                        id="whatsapp"
                        label="WhatsApp number"
                        type="tel"
                        hint="If it is the same, repeat it."
                      />
                    </div>
                    <TextField
                      id="email"
                      label="Email address"
                      type="email"
                      autoComplete="email"
                    />
                    <TextAreaField
                      id="presentAddress"
                      label="Present address"
                      rows={3}
                      required
                    />
                  </fieldset>

                  <fieldset className="space-y-6">
                    <legend className="font-display text-xl font-semibold text-ink">
                      {tr("What you are applying for")}
                    </legend>
                    {requestedJob && !selectedJob && (
                      <p
                        role="alert"
                        className="rounded-xl border border-gold bg-gold/10 p-4 text-sm"
                      >
                        {tr(
                          "This circular is unavailable. Choose another open job or continue with general registration.",
                        )}
                      </p>
                    )}
                    <SelectField
                      id="jobSlug"
                      label="Job circular"
                      placeholder="General registration — no specific circular"
                      key={selectedJob}
                      defaultValue={selectedJob}
                      options={jobs.map((job) => ({
                        value: job.slug,
                        label: tr(job.title) + " — " + tr(job.country),
                      }))}
                      hint="Leave this as general registration if no open circular fits you."
                    />
                    <div className="grid gap-6 sm:grid-cols-2">
                      <SelectField
                        id="countrySlug"
                        label="Preferred destination"
                        options={destinations
                          .filter((c) => !c.isTarget)
                          .map((country) => ({
                            value: country.slug,
                            label: country.name,
                          }))}
                        required
                      />
                      <SelectField
                        id="categorySlug"
                        label="Preferred job category"
                        options={trades.map((category) => ({
                          value: category.slug,
                          label: category.name,
                        }))}
                        required
                      />
                    </div>
                  </fieldset>

                  <fieldset className="space-y-6">
                    <legend className="font-display text-xl font-semibold text-ink">
                      {tr("Your background")}
                    </legend>
                    <TextAreaField
                      id="education"
                      label="Educational qualifications"
                      rows={3}
                      required
                    />
                    <TextAreaField
                      id="experience"
                      label="Work experience"
                      rows={4}
                      required
                      placeholder="Trade, years, where you worked and what you did."
                    />
                    <TextField
                      id="languages"
                      label="Language skills"
                      placeholder="For example Bangla, Hindi, basic English"
                    />
                    <SelectField
                      id="passportStatus"
                      label="Passport status"
                      options={passportOptions}
                      required
                      hint="We record the status only. Do not upload your passport here."
                    />
                    <Field
                      id="cv"
                      label="Upload your CV"
                      hint="PDF or Word, up to 4 MB. Your CV is seen only by our recruitment staff and is never published."
                      required
                    >
                      <Input
                        id="cv"
                        name="cv"
                        type="file"
                        accept=".pdf,.doc,.docx"
                        required
                        className="cursor-pointer file:mr-4 file:rounded-full file:border-0 file:bg-secondary file:px-4 file:py-1.5 file:text-sm file:font-semibold file:text-primary"
                      />
                    </Field>
                  </fieldset>

                  <div className="flex items-start gap-3 rounded-2xl border bg-secondary/60 p-5">
                    <Checkbox
                      id="consent"
                      checked={consented}
                      onCheckedChange={(value) => setConsented(value === true)}
                      className="mt-0.5"
                    />
                    <label
                      htmlFor="consent"
                      className="text-sm leading-relaxed text-ink"
                    >
                      {tr(
                        "I agree that M Abdullah International may hold my details and my CV to consider me for overseas employment, and may share them with an employer when I am put forward for a specific job. I have read the",
                      )}{" "}
                      <a
                        href={localPath("/privacy")}
                        className="text-primary hover:underline"
                      >
                        {tr("privacy policy")}
                      </a>
                      .
                    </label>
                  </div>

                  {error ? (
                    <div className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
                      <p>{error}</p>
                      {Object.entries(fieldErrors).length > 0 ? (
                        <ul className="mt-2 space-y-1">
                          {Object.entries(fieldErrors).map(
                            ([field, problem]) => (
                              <li key={field}>{problem}</li>
                            ),
                          )}
                        </ul>
                      ) : null}
                    </div>
                  ) : null}

                  <button
                    type="submit"
                    disabled={!consented || busy}
                    className="inline-flex h-12 w-full items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {tr(busy ? "Sending…" : "Submit application")}
                  </button>
                </form>
              </fieldset>
            )}
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl border bg-card p-7">
              <ShieldCheck className="h-7 w-7 text-primary" strokeWidth={1.5} />
              <h2 className="mt-4 font-display text-lg font-semibold text-ink">
                {tr(
                  demo
                    ? "How live applications work"
                    : "What happens to your CV",
                )}
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
                <li>{tr("It is stored privately and never published.")}</li>
                <li>{tr("Only our recruitment staff can open it.")}</li>
                <li>
                  {tr(
                    "It goes to an employer only when you are put forward for a specific job.",
                  )}
                </li>
                <li>
                  {tr(
                    "You get a reference number you can use to check your status.",
                  )}
                </li>
                <li>
                  {tr("You can ask us to delete your details at any time.")}
                </li>
              </ul>
            </div>
            <NoteBand>
              {tr(
                "Submitting a CV is free. Nobody is authorised to charge you for registering with us, and no payment is ever required to be considered for a circular.",
              )}
            </NoteBand>
            {!demo && (
              <div className="rounded-2xl border bg-card p-7">
                <p className="font-display text-base font-semibold text-ink">
                  {tr("Prefer to apply in person?")}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {tr(
                    "Bring your CV, passport and any trade certificates to either office. We will register you there.",
                  )}
                </p>
                <a
                  href={localPath("/contact")}
                  className="mt-4 inline-flex font-semibold text-primary hover:underline"
                >
                  {tr("Office addresses")}
                </a>
              </div>
            )}
          </aside>
        </div>
      </Section>
    </PageShell>
  );
}
