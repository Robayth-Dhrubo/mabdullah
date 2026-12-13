import { useFormReady } from "@/lib/use-form-ready";
import { useState } from "react";
import { ArrowUpRight, Menu as MenuIcon, MessageCircle, X } from "lucide-react";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Logo } from "@/components/site/logo";
import { SiteLink } from "@/components/site/site-link";
import { company, mainLinks, menuColumns } from "@/lib/site-nav";
import { localeNames, localePath, locales, useLocale, useT } from "@/lib/i18n";
import { useRouterState } from "@tanstack/react-router";
import { useSiteSettings, whatsappLink } from "@/lib/use-settings";

/**
 * Site header: a thin utility bar, four candidate links, and a Menu dropdown
 * holding everything else. Mirrors the Figma frame "A1 Navigation & menu".
 *
 * `overlay` sits transparently on top of a page's hero photograph; `solid`
 * gives the header its own dark band for pages without one.
 */
export function SiteHeader({
  variant = "solid",
}: {
  variant?: "overlay" | "solid";
}) {
  const settings = useSiteSettings();
  const whatsapp = whatsappLink(settings);
  const locale = useLocale();
  const t = useT();
  const ready = useFormReady();
  const pathname = useRouterState({
    select: (state) => state.location.pathname + state.location.searchStr,
  });
  const [open, setOpen] = useState(false);
  const overlay = variant === "overlay";

  return (
    <header
      className={
        overlay ? "absolute inset-x-0 top-0 z-30" : "relative z-30 bg-ink"
      }
    >
      <div className="border-b border-ink-foreground/10 bg-ink/40 backdrop-blur-sm">
        <div className="container-x flex min-h-9 items-center justify-between gap-3 text-xs text-ink-foreground/75">
          <span className="min-w-0 py-1 text-[11px] sm:text-xs">
            {settings.demo ? (
              t("Demo · Fictional data only")
            ) : overlay ? (
              <SiteLink to="/status" className="hover:underline">
                {t("Check your status")}
              </SiteLink>
            ) : (
              <>
                <span className="sm:hidden" dir="ltr">
                  {company.licence}
                </span>
                <span className="hidden sm:inline">
                  {t("Licensed overseas recruitment")} ·{" "}
                  <bdi>{company.licence}</bdi>
                </span>
              </>
            )}
          </span>
          <div className="flex shrink-0 items-center gap-3 sm:gap-7">
            <SiteLink
              to="/for-employers"
              className="hidden sm:inline-flex items-center gap-1 text-ink-foreground/85 transition-colors hover:text-ink-foreground"
            >
              {t("For employers")} <ArrowUpRight className="h-3 w-3" />
            </SiteLink>
            <span className="flex gap-3">
              {locales.map((code) => (
                <a
                  key={code}
                  href={localePath(pathname, code)}
                  hrefLang={code}
                  lang={code}
                  onClick={() => {
                    document.cookie =
                      "mai_lang=" +
                      code +
                      "; Path=/; Max-Age=31536000; SameSite=Lax" +
                      (location.protocol === "https:" ? "; Secure" : "");
                  }}
                  aria-current={code === locale ? "true" : undefined}
                  className={
                    code === locale
                      ? "font-semibold text-ink-foreground"
                      : "text-ink-foreground/70 transition-colors hover:text-ink-foreground"
                  }
                >
                  {localeNames[code]}
                </a>
              ))}
            </span>
          </div>
        </div>
      </div>

      <div className="container-x flex h-20 items-center justify-between gap-3">
        <Logo light />

        <nav className="hidden items-center gap-5 lg:flex">
          {mainLinks.map((link) => (
            <SiteLink
              key={t(link.label)}
              to={link.to}
              className="text-sm font-medium text-ink-foreground/80 transition-colors hover:text-ink-foreground"
            >
              {t(link.label)}
            </SiteLink>
          ))}
        </nav>

        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <button
              type="button"
              disabled={!ready}
              aria-label={t(open ? "Close menu" : "Open menu")}
              aria-expanded={open}
              className="inline-flex h-11 shrink-0 items-center gap-2.5 rounded-full bg-card px-5 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
            >
              {open ? (
                <X className="h-4 w-4" />
              ) : (
                <MenuIcon className="h-4 w-4" />
              )}
              {t("Menu")}
            </button>
          </PopoverTrigger>

          <PopoverContent
            align="end"
            sideOffset={10}
            className="w-[min(40rem,calc(100vw-2rem))] max-h-[min(75dvh,var(--radix-popover-content-available-height))] overflow-y-auto rounded-2xl p-0"
          >
            <div
              onClick={(event) => {
                if (
                  event.target instanceof Element &&
                  event.target.closest("a")
                )
                  setOpen(false);
              }}
              className="grid gap-10 p-7 sm:grid-cols-2"
            >
              {menuColumns.map((column, i) => (
                <div key={i} className="space-y-6">
                  {column.map((group) => (
                    <div key={t(group.heading)}>
                      <p className="eyebrow mb-3 text-muted-foreground">
                        {t(group.heading)}
                      </p>
                      <ul className="space-y-1.5">
                        {group.links.map((link) => (
                          <li key={t(link.label)}>
                            <SiteLink
                              to={link.to}
                              className={
                                link.to
                                  ? "block text-[0.95rem] font-medium text-ink transition-colors hover:text-primary"
                                  : "block text-[0.95rem] font-medium text-muted-foreground/70"
                              }
                            >
                              {t(link.label)}
                            </SiteLink>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t bg-secondary/60 px-7 py-4">
              <SiteLink
                to="/apply"
                className="inline-flex h-10 items-center gap-2 rounded-full bg-brand px-5 text-sm font-semibold text-accent-foreground"
              >
                {t(
                  settings.demo ? "Try the application demo" : "Submit your CV",
                )}{" "}
                <ArrowUpRight className="h-4 w-4" />
              </SiteLink>
              {whatsapp ? (
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex h-10 items-center gap-2 rounded-full border px-5 text-sm font-semibold text-ink"
                >
                  <MessageCircle className="h-4 w-4" /> {t("WhatsApp us")}
                </a>
              ) : (
                <SiteLink
                  to="/contact"
                  className="inline-flex h-10 items-center gap-2 rounded-full border px-5 text-sm font-semibold text-ink"
                >
                  <MessageCircle className="h-4 w-4" /> {t("Call the office")}
                </SiteLink>
              )}
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </header>
  );
}
