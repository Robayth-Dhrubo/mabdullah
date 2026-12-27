import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Building2,
  Check,
  GraduationCap,
  Mail,
  Plane,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

import workshop from "@/assets/training-workshop.jpg";
import { Band, Head, IconBadge, PageClosing } from "@/components/site/blocks";
import { Flag } from "@/components/site/flag";
import { PageShell } from "@/components/site/page-shell";
import { relatedBusinesses as rawRelatedBusinesses } from "@/lib/businesses";
import { useSiteSettings } from "@/lib/use-settings";
import { officeDirectory } from "@/lib/contact";
import { useLocalized, useT } from "@/lib/i18n";
import { centre } from "@/lib/training";

export const Route = createFileRoute("/related-businesses")({
  head: () => ({
    meta: [
      { title: "Related Businesses | M Abdullah International" },
      {
        name: "description",
        content:
          "Fast Fly, our travel sister concern, and Mahbub Technical Services Est. in the UAE. Separate businesses with their own licences.",
      },
    ],
  }),
  component: RelatedBusinessesPage,
});

const agency = "M Abdullah International";
const travel = rawRelatedBusinesses[0]!.name;
const technical = rawRelatedBusinesses[1]!.name;

/** One need, one company: the first thing a visitor has to sort out. */
const group: { icon: LucideIcon; need: string; company: string }[] = [
  { icon: UsersRound, need: "Work abroad or hiring", company: agency },
  { icon: Plane, need: "Tickets, tours and visit visas", company: travel },
  { icon: Building2, need: "Building work in the UAE", company: technical },
  { icon: GraduationCap, need: "Learning a trade", company: centre.name },
];

const holders = [agency, travel, technical];
/** Which company holds what. A licence never covers a sister company. */
const papers: { name: string; heldBy: string }[] = [
  { name: "Recruitment licence, RL No. 2205", heldBy: agency },
  { name: "BAIRA membership", heldBy: agency },
  { name: "IATA accreditation", heldBy: travel },
  { name: "ATAB membership", heldBy: travel },
  { name: rawRelatedBusinesses[1]!.credentials[0]!, heldBy: technical },
];

export function RelatedBusinessesPage() {
  const { emails } = officeDirectory(useSiteSettings());
  const tr = useT();
  const businesses = useLocalized(rawRelatedBusinesses);
  const travelEmail = emails.find((email) => email.label.startsWith(travel));
  return (
    <PageShell
      overlap
      eyebrow="Related businesses"
      title="One owner, four names."
      intro="Find the right one for what you need."
    >
      <div
        className="relative z-10"
        style={{
          background: "linear-gradient(var(--ink) 7rem, transparent 7rem)",
        }}
      >
        <ul className="container-x grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {group.map(({ icon, need, company }) => (
            <li
              key={company}
              className="flex min-h-44 flex-col justify-between gap-8 rounded-[1.5rem] bg-white p-6 shadow-lift lg:min-h-60"
            >
              <IconBadge icon={icon} large />
              <div>
                <p className="text-muted-foreground">{tr(need)}</p>
                <p
                  translate="no"
                  className="mt-1 font-display text-[1.35rem] leading-tight text-ink"
                >
                  <bdi>{company}</bdi>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <Band>
        <div className="space-y-6">
          {businesses.map((business, i) => {
            const raw = rawRelatedBusinesses[i]!;
            return (
              <article
                key={business.name}
                className="grid overflow-hidden rounded-[2rem] bg-secondary lg:grid-cols-2"
              >
                <img
                  src={business.img}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className={`aspect-[4/3] h-full w-full object-cover lg:aspect-auto lg:min-h-[32rem] ${i % 2 ? "lg:order-last" : ""}`}
                />
                <div className="flex flex-col p-6 sm:p-10 lg:p-12">
                  <p className="flex items-center gap-3 font-semibold text-primary">
                    <Flag
                      country={raw.country}
                      size={28}
                      className="!ring-border"
                    />
                    {business.country}
                  </p>
                  <h2 className="mt-4 text-[clamp(1.95rem,3.4vw,2.9rem)] font-normal leading-[1.1]">
                    <bdi>{business.name}</bdi>
                  </h2>
                  <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                    {business.intro}
                  </p>
                  <ul className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                    {business.services.map((service) => (
                      <li
                        key={service}
                        className="flex items-center gap-3 font-semibold text-ink"
                      >
                        <Check
                          aria-hidden
                          className="size-5 shrink-0 text-primary"
                        />
                        {service}
                      </li>
                    ))}
                  </ul>
                  {raw.name === travel && travelEmail && (
                    <a
                      href={"mailto:" + travelEmail.address}
                      className="mt-8 inline-flex min-h-12 items-center gap-2.5 self-start rounded-full bg-primary px-6 font-semibold text-primary-foreground hover:bg-primary/90"
                    >
                      <Mail aria-hidden className="size-4" />
                      <span translate="no">{travelEmail.address}</span>
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </Band>

      <Band tone="ink">
        <Head
          light
          eyebrow="Licences"
          title="Who holds which licence."
          intro="A licence covers only the company named beside it."
        />
        <div className="mt-10 overflow-hidden rounded-[1.5rem] border border-white/15">
          <table className="w-full text-start">
            <thead className="max-md:sr-only">
              <tr className="border-b border-white/15 text-white/65">
                <th scope="col" className="p-5 text-start font-semibold">
                  {tr("Licence or membership")}
                </th>
                {holders.map((holder) => (
                  <th
                    key={holder}
                    scope="col"
                    translate="no"
                    className="p-5 text-center text-sm font-semibold"
                  >
                    <bdi>{holder}</bdi>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {papers.map(({ name, heldBy }) => (
                <tr
                  key={name}
                  className="border-b border-white/15 last:border-0 max-md:block max-md:p-5"
                >
                  <th
                    scope="row"
                    className="text-start font-display text-xl font-normal text-white max-md:block md:p-5"
                  >
                    {tr(name)}
                  </th>
                  {holders.map((holder) => (
                    <td
                      key={holder}
                      className={`md:p-5 md:text-center ${holder === heldBy ? "max-md:mt-2 max-md:flex max-md:items-center max-md:gap-2.5" : "max-md:hidden"}`}
                    >
                      {holder === heldBy ? (
                        <>
                          <span className="inline-grid size-9 place-items-center rounded-full bg-brand text-ink max-md:size-7">
                            <Check aria-hidden className="size-4" />
                          </span>
                          <span
                            translate="no"
                            className="text-white/75 md:sr-only"
                          >
                            <bdi>{holder}</bdi>
                          </span>
                        </>
                      ) : (
                        <span aria-hidden className="text-white/30">
                          ·
                        </span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Band>

      <PageClosing
        eyebrow="Own technical training centre"
        title={centre.name}
        body="We teach and test the trades we recruit for."
        image={workshop}
        actions={[
          {
            label: "Explore training programmes",
            href: "/training",
            icon: ArrowUpRight,
          },
        ]}
      />
    </PageShell>
  );
}
