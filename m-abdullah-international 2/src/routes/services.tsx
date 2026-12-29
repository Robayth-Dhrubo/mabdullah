import { createFileRoute } from "@tanstack/react-router";

import interviews from "@/assets/company/office-interviews.jpg";
import { Band, Head, PageClosing } from "@/components/site/blocks";
import { PageShell } from "@/components/site/page-shell";
import { TradeIcon } from "@/components/site/trade-icon";
import { useLocale, useLocalized, useT } from "@/lib/i18n";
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

export function ServicesPage() {
  const tr = useT();
  const number = new Intl.NumberFormat(useLocale());
  const services = useLocalized(rawServices);
  const { trades } = useSiteSettings();
  const categories = useLocalized(trades);
  return (
    <PageShell
      eyebrow="What we do"
      title="One team,"
      accent="from the first CV to the flight."
      intro="Eight services under one roof in Dhaka, for workers and for employers."
      image={interviews}
      imageAlt="Candidates waiting for interviews at the office"
      whole="aspect-[3/2]"
      actions={[
        { label: "Browse job circulars", href: "/jobs" },
        { label: "Request manpower", href: "/request-manpower" },
      ]}
    >
      <Band>
        <Head
          center
          eyebrow="Our services"
          title="Eight things we do,"
          accent="so you do not have to."
        />
        <ol className="mt-14 grid gap-x-10 md:grid-cols-2 lg:gap-x-16">
          {services.map((service, i) => (
            <li
              key={service.title}
              className="group grid grid-cols-[4.5rem_1fr] items-baseline border-t border-ink/12 py-8 sm:grid-cols-[6rem_1fr]"
            >
              <span
                aria-hidden
                className="accent font-display text-5xl font-light leading-none transition-transform duration-500 ease-out group-hover:translate-x-1.5 sm:text-6xl"
              >
                {number.format(i + 1)}
              </span>
              <div>
                <h3 className="text-balance text-2xl !font-light leading-tight sm:text-3xl">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-lg leading-relaxed text-muted-foreground">
                  {service.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Band>

      <Band tone="ink">
        <Head
          light
          center
          eyebrow="Worker categories"
          title="The trades"
          accent="we recruit for."
        />
        <ul className="mt-14 grid gap-x-16 md:grid-cols-2">
          {categories.map((category, i) => (
            <li
              key={category.slug}
              className="flex gap-6 border-b border-white/15 py-7"
            >
              <span className="shrink-0 pt-1">
                <TradeIcon slug={trades[i]!.slug} />
              </span>
              <div>
                <h3 className="text-2xl !font-light !text-white sm:text-3xl">
                  {tr(category.name)}
                </h3>
                <p className="mt-2 leading-relaxed text-white/70">
                  {category.roles.join(", ")}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Band>

      <PageClosing
        title="See what is open"
        accent="today."
        body="A trade listed here is not always hiring. The job circulars show every real vacancy."
        actions={[
          { label: "Browse job circulars", href: "/jobs" },
          { label: "Submit your CV", href: "/apply" },
        ]}
      />
    </PageShell>
  );
}
