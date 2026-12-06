import { Logo } from "@/components/site/logo";
import { SiteLink } from "@/components/site/site-link";
import { company, footerColumns } from "@/lib/site-nav";

/** Shared footer. Link columns come from `site-nav.ts`, same as the menu. */
export function SiteFooter() {
  return (
    <footer className="border-t bg-card">
      <div className="container-x grid gap-12 py-16 md:grid-cols-5">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Licensed overseas manpower recruitment from Bangladesh.{" "}
            {company.licence} · Established {company.established}.
          </p>
        </div>
        {footerColumns.map((column) => (
          <div key={column.heading}>
            <p className="eyebrow mb-4 text-ink">{column.heading}</p>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {column.links.map((link) => (
                <li key={link.label}>
                  <SiteLink to={link.to} className="hover:text-primary">
                    {link.label}
                  </SiteLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t">
        <div className="container-x flex flex-col justify-between gap-2 py-6 text-xs text-muted-foreground sm:flex-row">
          <span>
            © {new Date().getFullYear()} M Abdullah International. All rights
            reserved.
          </span>
          <span>{company.city}</span>
        </div>
      </div>
    </footer>
  );
}
