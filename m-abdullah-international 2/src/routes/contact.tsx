import { useFormReady } from "@/lib/use-form-ready";
import { useT as useTranslate, useLocalPath } from "@/lib/i18n";
import { DemoForm } from "@/components/site/demo-form";
import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useState } from "react";

import {
  SelectField,
  TextAreaField,
  TextField,
} from "@/components/site/form-field";
import { submitEnquiry } from "@/api/public";
import { useLocalized } from "@/lib/i18n";
import { PageShell } from "@/components/site/page-shell";
import { NoteBand, Section, SectionHead } from "@/components/site/section";
import { countries as rawCountries } from "@/lib/countries";
import { slugify } from "@/lib/utils";
import {
  emails as rawEmails,
  offices as rawOffices,
  phones as rawPhones,
} from "@/lib/contact";
import { useSiteSettings, whatsappLink } from "@/lib/use-settings";
import { jobCategories as rawJobCategories } from "@/lib/services";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — M Abdullah International" },
      {
        name: "description",
        content:
          "Offices in Motijheel and Purana Paltan, Dhaka. Phone numbers, email addresses and an enquiry form for candidates and employers.",
      },
    ],
  }),
  component: ContactPage,
});

const tel = (number: string) => `tel:${number.replace(/[^+\d]/g, "")}`;

export function ContactPage() {
  const localPath = useLocalPath();
  const tr = useTranslate();
  const emails = useLocalized(rawEmails);
  const offices = useLocalized(rawOffices);
  const phones = useLocalized(rawPhones);

  const settings = useSiteSettings();
  const whatsapp = whatsappLink(settings);
  const maps = [settings.mapsMain, settings.mapsSecond];

  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const { demo, intakeEnabled, destinations, trades } = settings;
  const ready = useFormReady();
  const [busy, setBusy] = useState(false);

  return (
    <PageShell
      breadcrumb="Home / Contact"
      eyebrow="Contact"
      title="Talk to the office, not to a middleman."
      intro="These are our verified channels. Anyone collecting money or documents in our name elsewhere is not acting for us."
    >
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-10">
            <div>
              <SectionHead eyebrow="Offices" title="Two addresses in Dhaka." />
              <div className="mt-8 space-y-5">
                {offices.map((office, index) => (
                  <article
                    key={office.address}
                    className="rounded-2xl border bg-card p-7"
                  >
                    <p className="eyebrow text-primary">{office.label}</p>
                    <div className="mt-3 flex gap-3">
                      <MapPin
                        className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground"
                        strokeWidth={1.5}
                      />
                      <div>
                        <p className="text-base leading-relaxed text-ink">
                          {office.address}
                        </p>
                        {maps[index] ? (
                          <a
                            href={maps[index]}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="mt-2 inline-flex text-sm font-semibold text-primary hover:underline"
                          >
                            {tr("Open in Google Maps")}
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-ink">
                {tr("Phone")}
              </h2>
              <ul className="mt-5 space-y-3">
                {phones.map((phone) => (
                  <li
                    key={phone.number}
                    className="flex items-center justify-between gap-4 rounded-2xl border bg-card px-6 py-4"
                  >
                    <span className="flex items-center gap-3">
                      <Phone
                        className="h-4 w-4 text-muted-foreground"
                        strokeWidth={1.5}
                      />
                      <a
                        href={tel(phone.number)}
                        className="font-medium text-ink hover:text-primary"
                      >
                        {phone.number}
                      </a>
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {phone.place}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {whatsapp || settings.openingHours ? (
              <div className="space-y-3">
                {whatsapp ? (
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex items-center gap-3 rounded-2xl border bg-card px-6 py-4 font-medium text-ink hover:border-primary/30"
                  >
                    <MessageCircle
                      className="h-4 w-4 text-muted-foreground"
                      strokeWidth={1.5}
                    />
                    {tr("Message us on WhatsApp")}
                  </a>
                ) : null}
                {settings.openingHours ? (
                  <p className="flex items-center gap-3 rounded-2xl border bg-card px-6 py-4 text-sm text-ink">
                    <Clock
                      className="h-4 w-4 shrink-0 text-muted-foreground"
                      strokeWidth={1.5}
                    />
                    {tr(settings.openingHours)}
                  </p>
                ) : null}
              </div>
            ) : null}

            <div>
              <h2 className="font-display text-xl font-semibold text-ink">
                {tr("Email")}
              </h2>
              <ul className="mt-5 space-y-3">
                {emails.map((email) => (
                  <li
                    key={email.address}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border bg-card px-6 py-4"
                  >
                    <span className="flex items-center gap-3">
                      <Mail
                        className="h-4 w-4 text-muted-foreground"
                        strokeWidth={1.5}
                      />
                      <a
                        href={`mailto:${email.address}`}
                        className="font-medium text-ink hover:text-primary"
                      >
                        {email.address}
                      </a>
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {email.label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border bg-card p-8 md:p-10">
            {!demo && (
              <>
                <h2 className="font-display text-2xl font-semibold text-ink">
                  {tr("Send an enquiry")}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {tr(
                    "For a specific job circular, submit your CV instead — it reaches the recruitment desk with your trade and documents attached.",
                  )}
                </p>
              </>
            )}
            {sent ? (
              <div className="mt-8 rounded-2xl border border-brand/40 bg-brand/10 p-8">
                <p className="font-display text-lg font-semibold text-ink">
                  {tr("Thank you — your enquiry is with the office")}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink">
                  {tr(
                    "Somebody will get back to you on the number you gave. If it is urgent, call the office directly rather than waiting.",
                  )}
                </p>
              </div>
            ) : demo ? (
              <DemoForm kind="candidate" />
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
                      href={phones[0] ? tel(phones[0].number) : "#offices"}
                    >
                      {tr("call the office")}
                    </a>
                    .
                  </p>
                )}
                <form
                  method="post"
                  className="mt-8 space-y-6"
                  onSubmit={(event) => {
                    event.preventDefault();
                    const form = new FormData(event.currentTarget);
                    const text = (key: string) => String(form.get(key) ?? "");
                    setBusy(true);
                    setError(null);
                    setFieldErrors({});
                    void submitEnquiry({
                      data: {
                        consent: form.has("consent"),
                        name: text("name"),
                        phone: text("phone"),
                        email: text("email"),
                        countrySlug: text("country") || undefined,
                        categorySlug: text("category") || undefined,
                        message: text("message"),
                      },
                    })
                      .then((result) => {
                        if (result.ok) setSent(true);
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
                  <TextField
                    id="name"
                    label="Full name"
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
                      id="email"
                      label="Email address"
                      type="email"
                      autoComplete="email"
                    />
                  </div>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <SelectField
                      id="country"
                      label="Country of interest"
                      options={destinations
                        .filter((c) => !c.isTarget)
                        .map((c) => ({ value: c.slug, label: c.name }))}
                    />
                    <SelectField
                      id="category"
                      label="Job category"
                      options={trades.map((c) => ({
                        value: c.slug,
                        label: c.name,
                      }))}
                    />
                  </div>
                  <TextAreaField
                    id="message"
                    label="Message"
                    required
                    placeholder="Tell us your trade, your experience and what you are looking for."
                  />
                  {error ? (
                    <p className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">
                      {error}
                      {Object.values(fieldErrors).length > 0
                        ? ` ${Object.values(fieldErrors).join(" ")}`
                        : ""}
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
                    {tr(busy ? "Sending…" : "Send enquiry")}
                  </button>
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {tr(
                      "We use what you send only to answer your enquiry. See the",
                    )}{" "}
                    <a
                      href={localPath("/privacy")}
                      className="text-primary hover:underline"
                    >
                      {tr("privacy policy")}
                    </a>
                    .
                  </p>
                </form>
              </fieldset>
            )}
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
