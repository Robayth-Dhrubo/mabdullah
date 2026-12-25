import { createFileRoute } from "@tanstack/react-router";
import { BadgeCheck, Building2, Plane, UsersRound } from "lucide-react";

import { Band, Head, IconBadge } from "@/components/site/blocks";
import { Flag } from "@/components/site/flag";
import { PageShell } from "@/components/site/page-shell";
import { relatedBusinesses as rawRelatedBusinesses } from "@/lib/businesses";
import { useLocalized, useT } from "@/lib/i18n";

export const Route = createFileRoute("/related-businesses")({
  head: () => ({
    meta: [
      { title: "Related Businesses — M Abdullah International" },
      {
        name: "description",
        content:
          "Fast Fly, our travel sister concern, and Mahbub Technical Services Est. in the UAE — separate businesses with their own licences.",
      },
    ],
  }),
  component: RelatedBusinessesPage,
});

const routes = [
  {
    icon: UsersRound,
    need: "Work abroad or hiring",
    company: "M Abdullah International",
  },
  { icon: Plane, need: "Tickets, tours and visit visas", company: "Fast Fly" },
  {
    icon: Building2,
    need: "Building work in the UAE",
    company: "Mahbub Technical Services Est.",
  },
];

export function RelatedBusinessesPage() {
  const tr = useT();
  const businesses = useLocalized(rawRelatedBusinesses);
  return (
    <PageShell
      eyebrow="Related businesses"
      title="Two other companies in the group."
      intro="Same owner. Separate names, licences and contact details."
    >
      <Band>
        <div className="space-y-16 lg:space-y-24">
          {businesses.map((business, i) => (
            <article
              key={business.name}
              className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
            >
              <img
                src={business.img}
                alt=""
                loading="lazy"
                className={`aspect-[4/3] w-full rounded-[1.75rem] object-cover shadow-soft ${i % 2 ? "lg:order-last" : ""}`}
              />
              <div>
                <p className="flex items-center gap-3 font-semibold text-primary">
                  <Flag
                    country={rawRelatedBusinesses[i]!.country}
                    size={28}
                    className="!ring-border"
                  />
                  {business.country}
                </p>
                <h2 className="mt-4 text-[clamp(1.95rem,3.6vw,3.1rem)] font-normal leading-[1.1]">
                  {business.name}
                </h2>
                <p className="mt-4 text-xl leading-relaxed text-muted-foreground">
                  {business.intro}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {business.services.map((service) => (
                    <li
                      key={service}
                      className="rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-ink"
                    >
                      {service}
                    </li>
                  ))}
                </ul>
                <div className="mt-7 flex gap-3 border-t pt-5">
                  <BadgeCheck
                    aria-hidden
                    className="mt-0.5 size-5 shrink-0 text-primary"
                  />
                  <p className="text-ink">
                    <span className="font-semibold">
                      {business.credentials.join(" · ")}
                    </span>
                    <span className="mt-1 block text-sm text-muted-foreground">
                      {business.credentialNote}
                    </span>
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Band>

      <Band tone="ink">
        <Head light eyebrow="Who to contact" title="One need, one company." />
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {routes.map(({ icon, need, company }) => (
            <li
              key={company}
              className="flex min-h-36 flex-col md:min-h-52 justify-between gap-8 rounded-[1.5rem] border border-white/15 p-6 sm:p-7"
            >
              <IconBadge icon={icon} tone="light" />
              <div>
                <p className="text-white/65">{tr(need)}</p>
                <p
                  translate="no"
                  className="mt-1 font-display text-2xl leading-tight text-white"
                >
                  {company}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Band>
    </PageShell>
  );
}
