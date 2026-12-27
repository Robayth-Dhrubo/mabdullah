import { createFileRoute } from "@tanstack/react-router";
import {
  Building2,
  ClipboardList,
  FileCheck2,
  Globe2,
  Headset,
  PlaneTakeoff,
  Search,
  UserRoundCheck,
  type LucideIcon,
} from "lucide-react";

import uae from "@/assets/country-uae.jpg";
import arrival from "@/assets/company/laos-arrival.jpg";
import saudi from "@/assets/company/saudi-departure.jpg";
import {
  Band,
  Feature,
  Head,
  IconBadge,
  PageClosing,
} from "@/components/site/blocks";
import { PageShell } from "@/components/site/page-shell";
import { TradeIcon } from "@/components/site/trade-icon";
import { useLocalized, useT } from "@/lib/i18n";
import { services as rawServices } from "@/lib/services";
import { useSiteSettings } from "@/lib/use-settings";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Recruitment Services | M Abdullah International" },
      {
        name: "description",
        content:
          "Overseas manpower recruitment, candidate sourcing, screening, interview coordination, documentation guidance and pre-departure support.",
      },
    ],
  }),
  component: ServicesPage,
});

const icons: LucideIcon[] = [
  Globe2,
  Search,
  Building2,
  ClipboardList,
  UserRoundCheck,
  FileCheck2,
  PlaneTakeoff,
  Headset,
];

export function ServicesPage() {
  const tr = useT();
  const [main, ...others] = useLocalized(rawServices);
  const { trades } = useSiteSettings();
  const categories = useLocalized(trades);
  return (
    <PageShell
      eyebrow="What we do"
      title="Overseas recruitment, end to end."
      intro="One team, from the first CV to the flight."
      image={uae}
      imagePosition="50% 42%"
      actions={[
        { label: "Browse job circulars", href: "/jobs" },
        { label: "Request manpower", href: "/request-manpower" },
      ]}
    >
      <Band>
        <Head eyebrow="Our services" title="One recruitment desk." />
        <div className="mt-10 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <article className="relative isolate flex min-h-96 flex-col justify-end overflow-hidden rounded-[1.75rem] p-7 sm:p-9">
            <img
              src={arrival}
              alt=""
              loading="lazy"
              className="absolute inset-0 -z-20 h-full w-full object-cover object-[42%_center]"
            />
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/45 via-40% to-ink/0 to-75%" />
            <IconBadge icon={Globe2} tone="ink" large />
            <h3 className="mt-5 text-3xl font-normal !text-white">
              {main?.title}
            </h3>
            <p className="mt-2 text-lg text-white/80">{main?.body}</p>
          </article>
          <div className="grid content-between gap-x-10 gap-y-9 sm:grid-cols-2 lg:py-3">
            {others.map((service, i) => (
              <div key={service.title} className="sm:last:col-span-2">
                <Feature
                  icon={icons[i + 1]!}
                  title={service.title}
                  body={service.body}
                />
              </div>
            ))}
          </div>
        </div>
      </Band>

      <Band tone="ink">
        <Head
          light
          eyebrow="Worker categories"
          title="The trades we recruit for."
        />
        <ul className="mt-10 grid gap-px overflow-hidden rounded-[1.5rem] bg-white/15 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, i) => (
            <li key={category.slug} className="bg-ink p-6 sm:p-8">
              <TradeIcon slug={trades[i]!.slug} />
              <h3 className="mt-5 text-2xl font-normal !text-white">
                {tr(category.name)}
              </h3>
              <p className="mt-2 leading-relaxed text-white/65">
                {category.roles.join(" · ")}
              </p>
            </li>
          ))}
        </ul>
      </Band>

      <PageClosing
        eyebrow="Current job circulars"
        title="See what is open today."
        body="A trade listed here is not always hiring. The job circulars show every real vacancy."
        image={saudi}
        actions={[
          { label: "Browse job circulars", href: "/jobs" },
          { label: "Submit your CV", href: "/apply" },
        ]}
      />
    </PageShell>
  );
}
