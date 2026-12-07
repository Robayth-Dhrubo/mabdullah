import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";

import {
  NotConnectedYet,
  SelectField,
  TextAreaField,
  TextField,
} from "@/components/site/form-field";
import { PageShell } from "@/components/site/page-shell";
import { NoteBand, Section, SectionHead } from "@/components/site/section";
import { countries } from "@/lib/countries";
import { emails, offices, pendingDetails, phones } from "@/lib/contact";
import { jobCategories } from "@/lib/services";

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

function ContactPage() {
  const [sent, setSent] = useState(false);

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
                {offices.map((office) => (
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
                      <p className="text-base leading-relaxed text-ink">
                        {office.address}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-ink">
                Phone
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

            <div>
              <h2 className="font-display text-xl font-semibold text-ink">
                Email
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

            <NoteBand tone="sample">
              Still to be confirmed before launch: {pendingDetails.join(", ")}.
              Each appears here once the company supplies it.
            </NoteBand>
          </div>

          <div className="rounded-2xl border bg-card p-8 md:p-10">
            <h2 className="font-display text-2xl font-semibold text-ink">
              Send an enquiry
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              For a specific job circular, submit your CV instead — it reaches
              the recruitment desk with your trade and documents attached.
            </p>
            {sent ? (
              <div className="mt-8">
                <NotConnectedYet what="This enquiry form" />
              </div>
            ) : (
              <form
                className="mt-8 space-y-6"
                onSubmit={(event) => {
                  event.preventDefault();
                  setSent(true);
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
                    options={countries.map((country) => country.name)}
                  />
                  <SelectField
                    id="category"
                    label="Job category"
                    options={jobCategories}
                  />
                </div>
                <TextAreaField
                  id="message"
                  label="Message"
                  required
                  placeholder="Tell us your trade, your experience and what you are looking for."
                />
                <button
                  type="submit"
                  className="inline-flex h-12 w-full items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground"
                >
                  Send enquiry
                </button>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  We use what you send only to answer your enquiry. See the{" "}
                  <a href="/privacy" className="text-primary hover:underline">
                    privacy policy
                  </a>
                  .
                </p>
              </form>
            )}
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
