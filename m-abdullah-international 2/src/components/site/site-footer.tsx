import { useT as useTranslate } from "@/lib/i18n";
import { Logo } from "@/components/site/logo";
import { SiteLink } from "@/components/site/site-link";
import { company, footerColumns } from "@/lib/site-nav";
import { useSiteSettings } from "@/lib/use-settings";
import { useT } from "@/lib/i18n";

/** Shared footer. Link columns come from `site-nav.ts`, same as the menu. */
export function SiteFooter({ compact = false }: { compact?: boolean } = {}) {
  const tr = useTranslate();
  const settings = useSiteSettings();
  const translate = useT();
  const social = [
    { label: "Facebook", href: settings.facebook },
    { label: "LinkedIn", href: settings.linkedin },
    { label: "YouTube", href: settings.youtube },
  ].filter((a): a is { label: string; href: string } => Boolean(a.href));

  return (
    <footer className="border-t bg-card">
      <div
        className={`container-x grid grid-cols-1 gap-12 py-16 ${compact ? "sm:grid-cols-3" : "md:grid-cols-5"}`}
      >
        {!compact && (
          <div className="md:col-span-2">
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {tr("Licensed overseas manpower recruitment from Bangladesh.")}{" "}
              {company.licence} {tr("· Established")} {company.established}.
            </p>
          </div>
        )}
        {footerColumns.map((column) => (
          <div key={translate(column.heading)}>
            <p className="eyebrow mb-4 text-ink">{translate(column.heading)}</p>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {column.links.map((link) => (
                <li key={translate(link.label)}>
                  <SiteLink to={link.to} className="hover:text-primary">
                    {translate(link.label)}
                  </SiteLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t">
        <div className="container-x flex flex-col justify-between gap-3 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <span>
            © {new Date().getFullYear()}{" "}
            {tr("M Abdullah International. All rights reserved.")}
          </span>
          <div className="flex flex-wrap items-center gap-4">
            {social.map((account) => (
              <a
                key={account.label}
                href={account.href}
                target="_blank"
                rel="noreferrer noopener"
                className="hover:text-primary"
              >
                {account.label}
              </a>
            ))}
            <span>{company.city}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
