import { useFormReady } from "@/lib/use-form-ready";
import { useT as useTranslate, useLocalPath } from "@/lib/i18n";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Clock,
  FileText,
  IdCard,
  Image,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";

import office from "@/assets/company/office-welcome.jpg";
import {
  SelectField,
  TextAreaField,
  TextField,
} from "@/components/site/form-field";
import { submitEnquiry } from "@/api/public";
import { useLocalized } from "@/lib/i18n";
import { PageShell } from "@/components/site/page-shell";
import { Band, Head, IconBadge, tel } from "@/components/site/blocks";
import { Flag } from "@/components/site/flag";
import {
  emails as rawEmails,
  offices as rawOffices,
  phones as rawPhones,
} from "@/lib/contact";
import { bring } from "@/lib/company-life";
import { useSiteSettings, whatsappLink } from "@/lib/use-settings";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us | M Abdullah International" },
      {
        name: "description",
        content:
          "Offices in Motijheel and Purana Paltan, Dhaka. Phone numbers, email addresses and an enquiry form for candidates and employers.",
      },
    ],
  }),
  component: ContactPage,
});

const bringIcons: LucideIcon[] = [IdCard, FileText, Image, Stethoscope];

export function ContactPage() {
  const localPath = useLocalPath();
  const tr = useTranslate();
  const emails = useLocalized(rawEmails);
  const offices = useLocalized(rawOffices);
  const phones = useLocalized(rawPhones);

  const settings = useSiteSettings();
  const whatsapp = whatsappLink(settings);

  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const { intakeEnabled, destinations, trades } = settings;
  const ready = useFormReady();
  const [busy, setBusy] = useState(false);

  const [phone, ...otherPhones] = phones;
  const [email, ...otherEmails] = emails;
  const methods = [
    phone && {
      icon: Phone,
      title: "Call us",
      value: phone.number,
      href: tel(phone.number),
    },
    whatsapp && {
      icon: MessageCircle,
      title: "Message us on WhatsApp",
      value: settings.whatsapp ?? "",
      href: whatsapp,
    },
    email && {
      icon: Mail,
      title: "Write to us",
      value: email.address,
      href: "mailto:" + email.address,
    },
  ].filter((method) => !!method);

  return (
    <PageShell
      overlap
      eyebrow="Contact"
      title="Talk to the office, not to a middleman."
      intro="Only the numbers and addresses on this page are ours."
    >
      <div
        className="relative z-10"
        style={{
          background: "linear-gradient(var(--ink) 6rem, transparent 6rem)",
        }}
      >
        <ul className="container-x grid gap-4 lg:grid-cols-3">
          {methods.map(({ icon: Icon, title, value, href }) => (
            <li key={href}>
              <a
                href={href}
                data-words
                {...(href.startsWith("https:")
                  ? { target: "_blank", rel: "noreferrer noopener" }
                  : {})}
                className="group flex h-full min-h-40 flex-col justify-between gap-5 lg:min-h-52 rounded-[1.75rem] bg-white p-6 shadow-lift sm:p-7"
              >
                <span className="flex items-start justify-between">
                  <span className="grid size-14 place-items-center rounded-full bg-primary text-white">
                    <Icon aria-hidden className="size-6" strokeWidth={1.6} />
                  </span>
                  <ArrowUpRight className="size-6 text-primary/50 group-hover:text-primary" />
                </span>
                <span>
                  <span className="block text-muted-foreground">
                    {tr(title)}
                  </span>
                  <bdi
                    dir="ltr"
                    translate="no"
                    className="mt-1 block break-all rtl:text-right font-display text-lg text-ink sm:text-2xl lg:text-lg xl:text-[1.3rem]"
                  >
                    {value}
                  </bdi>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <Band>
        <div className="flex flex-wrap items-end justify-between gap-5">
          <Head eyebrow="Offices" title="Two addresses in Dhaka." />
          {settings.openingHours ? (
            <p className="flex items-center gap-3 rounded-full bg-secondary px-5 py-3 font-semibold text-ink">
              <Clock aria-hidden className="size-5 text-primary" />
              {tr(settings.openingHours)}
            </p>
          ) : null}
        </div>
        <ul className="mt-10 grid gap-4 lg:grid-cols-[1.7fr_1fr]">
          {offices.map(({ label, address, map }, index) => (
            <li
              key={address}
              className={`page-intro relative isolate flex flex-col overflow-hidden rounded-[1.75rem] bg-ink text-white ${index ? "" : "sm:grid sm:grid-cols-2"}`}
            >
              {index === 0 && (
                <img
                  src={office}
                  alt={tr("The reception at our Dhaka office")}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover sm:aspect-auto sm:h-full"
                />
              )}
              <div className="flex flex-1 flex-col justify-between gap-10 p-7 sm:p-9">
                <span className="grid size-14 place-items-center rounded-full bg-brand text-ink">
                  <MapPin aria-hidden className="size-6" strokeWidth={1.8} />
                </span>
                <div>
                  <h3 className="text-2xl font-normal !text-white">{label}</h3>
                  <p className="mt-2 max-w-md text-lg leading-relaxed text-white/80">
                    {address}
                  </p>
                  {settings[map] ? (
                    <a
                      href={settings[map]}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-cyan hover:underline"
                    >
                      {tr("Open in Google Maps")}
                      <ArrowUpRight className="size-4" />
                    </a>
                  ) : null}
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-14 grid gap-12 sm:mt-20 lg:grid-cols-2 lg:gap-16">
          <div>
            <Head eyebrow="Before you come" title="Bring these with you." />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {bring.map((item, i) => (
                <li
                  key={item}
                  className="flex items-center gap-4 rounded-[1.25rem] bg-secondary p-4 sm:flex-col sm:items-start sm:gap-6 sm:p-6"
                >
                  <IconBadge icon={bringIcons[i]!} />
                  <span className="font-display text-lg leading-snug text-ink">
                    {tr(item)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Head eyebrow="Other lines" title="More ways to reach us." />
            <ul className="mt-6">
              {[
                ...otherPhones.map(({ number, place }, i) => ({
                  icon: Phone,
                  flag:
                    rawPhones[i + 1]!.place === "Saudi Arabia"
                      ? "Saudi Arabia"
                      : "Bangladesh",
                  value: number,
                  note: place,
                  href: tel(number),
                })),
                ...otherEmails.map(({ address, label }) => ({
                  icon: Mail,
                  flag: undefined,
                  value: address,
                  note: label,
                  href: "mailto:" + address,
                })),
              ].map(({ icon: Icon, flag, value, note, href }) => (
                <li key={value} className="border-b last:border-0">
                  <a
                    href={href}
                    className="group flex flex-wrap items-center gap-x-4 gap-y-1 py-4"
                  >
                    <span className="grid w-8 shrink-0 place-items-center">
                      {flag ? (
                        <Flag
                          country={flag}
                          size={28}
                          className="!ring-border"
                        />
                      ) : (
                        <Icon aria-hidden className="size-5 text-primary" />
                      )}
                    </span>
                    <bdi
                      dir="ltr"
                      translate="no"
                      className="font-semibold text-ink group-hover:text-primary"
                    >
                      {value}
                    </bdi>
                    <span className="ms-auto text-sm text-muted-foreground">
                      {note}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Band>

      <Band tone="sand">
        <div className="grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <Head
              eyebrow="Send an enquiry"
              title="Tell us what you need."
              intro="Applying for a job? Submit your CV instead."
            />
            <a
              href={localPath("/apply")}
              className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-6 font-semibold text-primary-foreground"
            >
              {tr("Submit your CV")} <ArrowUpRight className="size-4" />
            </a>
          </div>
          <div className="min-w-0 rounded-[1.75rem] bg-white p-6 sm:p-9">
            {sent ? (
              <div>
                <p className="font-display text-lg font-semibold text-ink">
                  {tr("Thank you. Your enquiry is with the office")}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink">
                  {tr(
                    "Somebody will get back to you on the number you gave. If it is urgent, call the office directly rather than waiting.",
                  )}
                </p>
              </div>
            ) : (
              <fieldset disabled={!intakeEnabled || !ready} className="min-w-0">
                {!intakeEnabled && (
                  <p
                    role="status"
                    className="mb-7 rounded-[1.25rem] bg-ink px-5 py-4 text-white"
                  >
                    {tr(
                      "This form is not open yet. Please call, message or write to us.",
                    )}
                  </p>
                )}
                <form
                  method="post"
                  className="space-y-6"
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
                      className="text-primary underline"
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
      </Band>
    </PageShell>
  );
}
