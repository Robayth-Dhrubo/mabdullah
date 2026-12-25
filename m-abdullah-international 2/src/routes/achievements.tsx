import { createFileRoute } from "@tanstack/react-router";
import {
  BadgeCheck,
  GraduationCap,
  Plane,
  Stamp,
  type LucideIcon,
} from "lucide-react";

import logo from "@/assets/mabdullah-logo.png";
import workshop from "@/assets/training-workshop.jpg";
import consultation from "@/assets/recruitment-consultation.jpg";
import {
  Band,
  Head,
  IconBadge,
  PageClosing,
  Photo,
  TextLink,
} from "@/components/site/blocks";
import { PageShell } from "@/components/site/page-shell";
import {
  credentials as rawCredentials,
  profile as rawProfile,
} from "@/lib/company";
import { useLocale, useLocalized, useT } from "@/lib/i18n";

export const Route = createFileRoute("/achievements")({
  head: () => ({
    meta: [
      { title: "Achievements — M Abdullah International" },
      {
        name: "description",
        content: "Company registration and industry memberships.",
      },
    ],
  }),
  component: AchievementsPage,
});

const icons: LucideIcon[] = [BadgeCheck, Plane, Stamp];

export function AchievementsPage() {
  const tr = useT();
  const locale = useLocale();
  const year = new Intl.NumberFormat(locale, { useGrouping: false }).format(
    rawProfile.established,
  );
  const [licence, ...memberships] = useLocalized(rawCredentials);
  return (
    <PageShell
      eyebrow="Achievements"
      title="Our achievements and recognition."
      intro="Every licence, and exactly who holds it."
    >
      <Band>
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div className="rounded-[2rem] bg-ink p-3 text-white shadow-lift sm:p-4">
            <div className="relative overflow-hidden rounded-[1.4rem] border border-white/25 px-6 py-10 text-center sm:px-10 sm:py-14">
              <img
                src={logo}
                alt=""
                width={72}
                height={72}
                className="mx-auto size-16"
              />
              <p className="eyebrow mt-6 text-cyan">
                {licence && tr(licence.name)}
              </p>
              <p
                translate="no"
                className="mt-4 font-display text-[clamp(2.6rem,6vw,4.5rem)] leading-none"
              >
                RL No. 2205
              </p>
              <p className="mt-5 text-lg text-white/75">{licence?.issuer}</p>
              <p className="mx-auto mt-8 inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 text-sm font-semibold">
                <BadgeCheck className="size-4 text-brand" />
                {tr("Established")} {year}
              </p>
            </div>
          </div>
          <div>
            <Head
              eyebrow="Credentials"
              title="Official licences and memberships."
            />
            <ul className="mt-8 divide-y border-y">
              {memberships.map((item, i) => (
                <li key={item.name} className="flex items-center gap-4 py-5">
                  <IconBadge icon={icons[i] ?? Stamp} />
                  <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-4 gap-y-2.5">
                    <div className="min-w-0 basis-44 grow">
                      <h3 className="text-xl font-normal">{tr(item.name)}</h3>
                      <p className="text-sm text-muted-foreground">
                        {item.issuer}
                      </p>
                    </div>
                    {item.heldBy && (
                      <span className="shrink-0 rounded-full bg-gold/25 px-3 py-1.5 text-xs font-semibold text-ink">
                        {tr("Held by")} {item.heldBy}
                      </span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Band>

      <Band tone="sand">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Photo
            src={workshop}
            alt="Trainees at the technical training centre"
            badge="Trade-tested before selection"
            badgeIcon={GraduationCap}
          />
          <div>
            <Head
              eyebrow="Own technical training centre"
              title="Raabed Technical Training Center"
              intro="We teach and test the trades we recruit for."
            />
            <div className="mt-6">
              <TextLink label="Explore training programmes" href="/training" />
            </div>
          </div>
        </div>
      </Band>

      <PageClosing
        eyebrow="Check before you pay"
        title="Ask to see our licence, and match the number."
        image={consultation}
        actions={[
          { label: "Visit our offices", href: "/contact" },
          { label: "Our ethical commitments", href: "/ethical-recruitment" },
        ]}
      />
    </PageShell>
  );
}
