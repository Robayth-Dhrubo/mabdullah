import { useFormReady } from "@/lib/use-form-ready";
import { useT as useTranslate, useLocalPath } from "@/lib/i18n";
import { useSiteSettings } from "@/lib/use-settings";
import { createFileRoute, useLocation } from "@tanstack/react-router";
import { BadgeCheck, EyeOff, Hash, MapPin, Trash2 } from "lucide-react";
import { useState } from "react";

import {
  Field,
  SelectField,
  TextAreaField,
  TextField,
} from "@/components/site/form-field";
import { submitApplication } from "@/api/public";
import { PageShell } from "@/components/site/page-shell";
import { Band, FormsClosed, TextLink } from "@/components/site/blocks";
import { FormStep } from "@/components/site/form-step";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { usePageData } from "@/lib/page-data";
import { applyLoader } from "@/lib/page-loaders";

export const Route = createFileRoute("/apply")({
  loader: applyLoader,
  head: () => ({
    meta: [
      { title: "Submit Your CV | M Abdullah International" },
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

const promises = [
  { icon: BadgeCheck, text: "Free. Nobody may charge you to register." },
  { icon: EyeOff, text: "Private. Only recruitment staff can open it." },
  { icon: Hash, text: "You get a reference number to check your status." },
  { icon: Trash2, text: "Ask us to delete it at any time." },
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
  const { intakeEnabled, destinations, trades } = useSiteSettings();
  const ready = useFormReady();
  const [busy, setBusy] = useState(false);

  return (
    <PageShell
      eyebrow="Submit your CV"
      title="Tell us your trade."
      accent="We look for the job."
      intro="Apply for one job, or register once and we will call when your trade opens."
    >
      <Band tone="sand">
        {!intakeEnabled && !reference && (
          <FormsClosed text="Online applications are not open yet. Apply by phone, WhatsApp or at our office." />
        )}
        <div className="grid items-start gap-6 lg:grid-cols-[1.6fr_1fr] lg:gap-10">
          <div className="min-w-0">
            {reference ? (
              <div className="rounded-[1.75rem] bg-white p-8 sm:p-10">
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
                  {tr("Track your application")}
                </a>
              </div>
            ) : (
              <fieldset disabled={!intakeEnabled || !ready} className="min-w-0">
                <form
                  method="post"
                  className="space-y-4"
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
                  <FormStep step={1} title="About you">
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
                  </FormStep>

                  <FormStep step={2} title="What you are applying for">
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
                      placeholder="General registration, no specific circular"
                      key={selectedJob}
                      defaultValue={selectedJob}
                      options={jobs.map((job) => ({
                        value: job.slug,
                        label: tr(job.title) + ", " + tr(job.country),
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
                  </FormStep>

                  <FormStep step={3} title="Your background">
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
                  </FormStep>

                  <div className="flex items-start gap-3 rounded-[1.5rem] bg-white p-6 sm:p-7">
                    <Checkbox
                      id="consent"
                      checked={consented}
                      onCheckedChange={(value) => setConsented(value === true)}
                      className="mt-0.5 size-5 rounded-[0.3rem]"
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
                        className="text-primary underline underline-offset-2"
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
                    className="inline-flex h-14 w-full items-center justify-center rounded-full bg-primary text-lg font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {tr(busy ? "Sending…" : "Submit application")}
                  </button>
                </form>
              </fieldset>
            )}
          </div>

          <aside className="space-y-4 lg:sticky lg:top-26">
            <div className="rounded-[1.75rem] bg-ink p-7 text-white sm:p-8">
              <h2 className="text-2xl font-normal !text-white">
                {tr("What happens to your CV")}
              </h2>
              <ul className="mt-6 space-y-5">
                {promises.map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-center gap-4">
                    <Icon
                      aria-hidden
                      className="size-6 shrink-0 text-cyan"
                      strokeWidth={1.6}
                    />
                    <span className="leading-snug text-white/85">
                      {tr(text)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-[1.75rem] bg-white p-7 sm:p-8">
              <MapPin
                aria-hidden
                className="size-8 text-primary"
                strokeWidth={1.4}
              />
              <p className="mt-4 font-display text-2xl text-ink">
                {tr("Prefer to apply in person?")}
              </p>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                {tr("Bring your CV, passport and trade certificates.")}
              </p>
              <div className="mt-3">
                <TextLink label="Office addresses" href="/contact" />
              </div>
            </div>
          </aside>
        </div>
      </Band>
    </PageShell>
  );
}
