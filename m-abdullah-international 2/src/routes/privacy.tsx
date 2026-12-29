import { useT as useTranslate } from "@/lib/i18n";
import { useSiteSettings } from "@/lib/use-settings";
import { createFileRoute } from "@tanstack/react-router";
import { Ban, EyeOff, Lock, Trash2 } from "lucide-react";

import { PageShell } from "@/components/site/page-shell";
import { Band, IconBadge } from "@/components/site/blocks";
import { emails, officeDirectory } from "@/lib/contact";

const enquiryEmail = emails[0]?.address ?? "the office";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | M Abdullah International" },
      {
        name: "description",
        content:
          "How M Abdullah International collects, uses, stores and protects the information submitted through this website.",
      },
    ],
  }),
  component: PrivacyPage,
});

type Clause = { heading: string; paragraphs: string[]; list?: string[] };

const clauses: Clause[] = [
  {
    heading: "What this policy covers",
    paragraphs: [
      "This policy explains what happens to the information you send us through this website: the enquiry form, the CV submission form, and any file you upload with them. It does not cover information you give us in person at an office, by phone, or through a third party.",
    ],
  },
  {
    heading: "What we collect",
    paragraphs: [
      "We collect only what a recruitment application needs. Depending on which form you use, that is:",
    ],
    list: [
      "Your name, phone number, WhatsApp number and email address",
      "Your present address",
      "The destination country and job category you are interested in",
      "Your educational qualifications, work experience and language skills",
      "Your passport status (whether you hold a valid passport, not the document itself)",
      "Your CV, where you upload one",
      "The circular you are applying to, where you apply to a specific one",
    ],
  },
  {
    heading: "Why we hold it",
    paragraphs: [
      "To match you to job circulars, to put you forward to an employer where you fit and agree to it, and to contact you about your application. We also keep what we must keep to satisfy the Government of Bangladesh and the destination country's requirements for an overseas placement.",
      "We do not sell your information, and we do not pass it to anyone outside the recruitment process for that application.",
    ],
  },
  {
    heading: "Who can see it",
    paragraphs: [
      "Our authorised recruitment staff, and the employer you are being put forward to, once you have agreed to that. Nothing you submit is published on this website. CVs and identity documents are never publicly accessible, never listed in a search engine, and never attached to an email outside the office.",
    ],
  },
  {
    heading: "How long we keep it",
    paragraphs: [
      "We keep CVs and enquiries only for as long as recruitment needs them. The exact period is shown here before online applications open.",
    ],
  },
  {
    heading: "Consent",
    paragraphs: [
      "You tick a consent box before you submit anything. We record which version of this notice you agreed to and when. If you do not consent, we cannot process the application, but you can still call or visit the office.",
    ],
  },
  {
    heading: "Your rights",
    paragraphs: [
      "You can ask us what we hold about you, ask us to correct it if it is wrong, ask us to delete it, or withdraw your consent. Contact the office and we will deal with it.",
    ],
  },
  {
    heading: "Photographs and stories",
    paragraphs: [
      "We publish a candidate's photograph, name or story only with that person's written permission, and we remove it if they later ask us to. We do not publish invented testimonials.",
    ],
  },
  {
    heading: "Security",
    paragraphs: [
      "Uploads are stored privately and reachable only by authorised staff. Forms are protected against automated abuse. If something goes wrong with a submission, tell us and we will check it.",
    ],
  },
  {
    heading: "Contact for privacy questions",
    paragraphs: [
      `Write to ${enquiryEmail}, or call either office. Ask for the person responsible for candidate records.`,
    ],
  },
];

const summary = [
  { icon: EyeOff, text: "Never published on this website" },
  { icon: Lock, text: "Opened only by recruitment staff" },
  { icon: Ban, text: "Never sold" },
  { icon: Trash2, text: "Deleted when you ask" },
];

export function PrivacyPage() {
  const tr = useTranslate();
  const settings = useSiteSettings();
  const { intakeEnabled, retention } = settings;
  const primary = officeDirectory(settings).emails[0]!.address;
  return (
    <PageShell
      eyebrow="Privacy"
      title="What happens"
      accent="to what you send us."
      intro="The short version first. The full policy is below it."
    >
      <Band>
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {summary.map(({ icon, text }) => (
            <li
              key={text}
              className="flex min-h-44 flex-col justify-between gap-6 rounded-[1.5rem] bg-secondary p-4 sm:p-6"
            >
              <IconBadge icon={icon} />
              <p className="font-display text-lg leading-snug text-ink sm:text-xl">
                {tr(text)}
              </p>
            </li>
          ))}
        </ul>
        {!intakeEnabled && (
          <p className="mt-4 rounded-[1.5rem] bg-panel px-6 py-5 text-white">
            {tr(
              "Online applications are not open yet. Please contact the office before sending documents.",
            )}
          </p>
        )}

        <div className="mt-16 grid items-start gap-10 lg:grid-cols-[17rem_1fr] lg:gap-20">
          <nav
            aria-label={tr("On this page")}
            className="hidden lg:sticky lg:top-28 lg:block"
          >
            <p className="eyebrow text-primary">{tr("On this page")}</p>
            <ul className="mt-4 border-s">
              {clauses.map((clause, i) => (
                <li key={clause.heading}>
                  <a
                    href={"#clause-" + (i + 1)}
                    className="-ms-px block border-s-2 border-transparent py-2 ps-5 text-muted-foreground hover:border-primary hover:text-ink"
                  >
                    {tr(clause.heading)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="max-w-2xl divide-y">
            {clauses.map((clause, i) => (
              <section
                key={clause.heading}
                id={"clause-" + (i + 1)}
                className="scroll-mt-6 py-9 first:pt-0"
              >
                <h2 className="text-2xl font-normal sm:text-[1.75rem]">
                  {tr(clause.heading)}
                </h2>
                {clause.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-4 text-lg leading-relaxed text-muted-foreground"
                  >
                    {tr(
                      clause.heading === "How long we keep it" &&
                        intakeEnabled &&
                        retention
                        ? retention
                        : paragraph,
                    ).replaceAll(enquiryEmail, () => primary)}
                  </p>
                ))}
                {clause.list ? (
                  <ul className="mt-5 space-y-3">
                    {clause.list.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-lg text-ink"
                      >
                        <span className="mt-[0.65rem] size-2 shrink-0 rounded-full bg-primary/60" />
                        {tr(item)}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>
        </div>
      </Band>
    </PageShell>
  );
}
