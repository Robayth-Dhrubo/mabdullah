import { LanguagePicker } from "./language-picker";
import { officeDirectory } from "@/lib/contact";
import { useT as useTranslate } from "@/lib/i18n";
import { Logo } from "@/components/site/logo";
import { MotionButton } from "./moving";
import { NavGroup } from "./nav-group";
import { company, footerColumns } from "@/lib/site-nav";
import { useSiteSettings } from "@/lib/use-settings";

/** Shared footer. Link columns come from `site-nav.ts`, same as the menu. */
export function SiteFooter() {
  const tr = useTranslate();
  const settings = useSiteSettings();
  const { phones, emails } = officeDirectory(settings);
  const social = [
    { label: "Facebook", href: settings.facebook },
    { label: "Instagram", href: settings.instagram },
    { label: "LinkedIn", href: settings.linkedin },
    { label: "YouTube", href: settings.youtube },
  ].filter((a): a is { label: string; href: string } => Boolean(a.href));

  return (
    <footer className="bg-deep relative text-white/75">
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-brand via-cyan to-transparent"
      />
      <div className="container-x grid grid-cols-1 py-12 sm:grid-cols-3 sm:gap-6 sm:py-20 lg:grid-cols-5">
        <div className="mb-6 sm:col-span-3 sm:mb-0 lg:col-span-2">
          <Logo light />
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            {tr("Licensed overseas manpower recruitment from Bangladesh.")}
          </p>
          <div
            className="my-4 flex flex-col items-start gap-1 text-sm text-white"
            translate="no"
          >
            <a
              dir="ltr"
              className="hover:underline"
              href={"tel:" + phones[0]!.number.replace(/\s/g, "")}
            >
              {phones[0]!.number}
            </a>
            <div className="flex gap-3">
              <span translate="yes" className="text-white/70">
                {tr("Hotline")}
              </span>
              <span className="flex flex-col items-start gap-1">
                {phones
                  .filter((phone) => phone.place === "Hotline")
                  .map(({ number }) => (
                    <a
                      key={number}
                      dir="ltr"
                      className="whitespace-nowrap hover:underline"
                      href={"tel:" + number.replace(/[^+\d]/g, "")}
                    >
                      {number}
                    </a>
                  ))}
              </span>
            </div>
            <a
              dir="ltr"
              className="hover:underline"
              href={"mailto:" + emails[0]!.address}
            >
              {emails[0]!.address}
            </a>
          </div>
          <LanguagePicker />
        </div>
        {footerColumns.map((column) => (
          <NavGroup key={column.heading} group={column} />
        ))}
      </div>
      <div className="border-t border-white/15">
        <div className="container-x flex flex-col justify-between gap-2 py-5 text-[0.8125rem] sm:flex-row sm:items-center">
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
                className="hover:text-cyan"
              >
                {account.label}
              </a>
            ))}
            <span>{tr(company.city)}</span>
            <MotionButton />
          </div>
        </div>
      </div>
    </footer>
  );
}
