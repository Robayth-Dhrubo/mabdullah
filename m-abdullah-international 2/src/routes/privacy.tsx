import { useT as useTranslate } from "@/lib/i18n";
import { useSiteSettings } from "@/lib/use-settings";
import { createFileRoute } from "@tanstack/react-router";

import { PageShell } from "@/components/site/page-shell";
import { NoteBand, Section } from "@/components/site/section";
import { emails } from "@/lib/contact";

const enquiryEmail = emails[0]?.address ?? "the office";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — M Abdullah International" },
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
      "Your passport status — whether you hold a valid passport, not the document itself",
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
      "For live applications, the office reviews CVs and enquiries for removal after one day. Staff handle deletion manually. Fictional demo records are kept separately for review until staff remove them.",
    ],
  },
  {
    heading: "Consent",
    paragraphs: [
      "You tick a consent box before you submit anything. We record which version of this notice you agreed to and when. If you do not consent, we cannot process the application — but you can still call or visit the office.",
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

export function PrivacyPage() {
  const tr = useTranslate();
  const { intakeEnabled, retention } = useSiteSettings();
  return (
    <PageShell
      breadcrumb="Home / Privacy"
      eyebrow="Privacy"
      title="What happens to what you send us."
      intro="Plain terms. If any part of this is unclear, ask us before you submit anything."
    >
      <Section>
        <div className="max-w-3xl">
          {!intakeEnabled && (
            <NoteBand>
              {tr(
                "Demo mode uses fictional details only. Please contact the office before sending documents.",
              )}
            </NoteBand>
          )}
          <div className="mt-12 space-y-10">
            {clauses.map((clause) => (
              <section key={clause.heading}>
                <h2 className="font-display text-xl font-semibold text-ink">
                  {tr(clause.heading)}
                </h2>
                {clause.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-4 text-base leading-relaxed text-muted-foreground"
                  >
                    {tr(
                      clause.heading === "How long we keep it" &&
                        intakeEnabled &&
                        retention
                        ? retention
                        : paragraph,
                    )}
                  </p>
                ))}
                {clause.list ? (
                  <ul className="mt-5 space-y-2.5">
                    {clause.list.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-base text-muted-foreground"
                      >
                        <span className="mt-[0.55rem] h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" />
                        {tr(item)}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>
        </div>
      </Section>
    </PageShell>
  );
}
