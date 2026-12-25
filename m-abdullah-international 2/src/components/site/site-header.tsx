import { direction, saveLanguage } from "@/lib/language";
import { LanguagePicker } from "./language-picker";
import { useFormReady } from "@/lib/use-form-ready";
import { useState } from "react";
import { ArrowUpRight, Menu as MenuIcon, MessageCircle, X } from "lucide-react";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { NavGroup } from "./nav-group";
import { Logo } from "@/components/site/logo";
import { SiteLink } from "@/components/site/site-link";
import { mainLinks, menuColumns } from "@/lib/site-nav";
import { localeNames, localePath, locales, useLocale, useT } from "@/lib/i18n";
import { useRouterState } from "@tanstack/react-router";
import { useSiteSettings, whatsappLink } from "@/lib/use-settings";

const shortcuts = [
  { to: "/jobs", label: "Job circulars" },
  { to: "/status", label: "Check Application Status" },
  { to: "/apply", label: "Submit your CV" },
  { to: "/request-manpower", label: "Hire workers" },
  { to: "/contact", label: "Contact us" },
];
const shortcutPaths = shortcuts.map(({ to }) => to);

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
        overlay
          ? "absolute inset-x-0 top-0 z-30 bg-linear-to-b from-ink/75 to-transparent"
          : "relative z-30 bg-ink"
      }
    >
      <div className="border-b border-ink-foreground/10 bg-ink/40 backdrop-blur-sm">
        <div className="container-x flex min-h-11 items-center justify-between gap-1 text-[0.8125rem] text-ink-foreground sm:gap-4 sm:text-sm">
          <span className="min-w-0 text-balance py-1 leading-tight">
            {settings.demo ? (
              t("Demo · Fictional data only")
            ) : (
              <SiteLink to="/status" className="hover:underline">
                {t("Check your status")}
              </SiteLink>
            )}
          </span>
          <div className="flex shrink-0 items-center gap-3 sm:gap-7">
            <SiteLink
              to="/for-employers"
              className="hidden min-h-11 items-center gap-1 hover:underline sm:inline-flex"
            >
              {t("For employers")} <ArrowUpRight className="h-3 w-3" />
            </SiteLink>
            <span className="hidden items-center gap-0.5 sm:flex sm:gap-2">
              {locales.map((code) => (
                <a
                  key={code}
                  href={localePath(pathname, code)}
                  hrefLang={code}
                  lang={code}
                  onClick={(e) => {
                    saveLanguage(code);
                    e.currentTarget.hash = location.hash;
                  }}
                  aria-current={code === locale ? "true" : undefined}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center px-1 font-medium hover:underline aria-current:font-bold aria-current:underline aria-current:decoration-cyan aria-current:decoration-2 aria-current:underline-offset-[6px]"
                >
                  {localeNames[code]}
                </a>
              ))}
            </span>
            <LanguagePicker compact />
          </div>
        </div>
      </div>

      <div className="container-x flex min-h-20 items-center justify-between gap-2 py-3 sm:gap-4">
        <Logo light />

        <nav className="hidden min-w-0 flex-wrap items-center justify-end gap-x-6 gap-y-1 lg:flex">
          {mainLinks.map((link) => (
            <SiteLink
              key={link.to}
              to={link.to}
              className="inline-flex min-h-11 items-center text-sm font-semibold text-ink-foreground decoration-2 underline-offset-[7px] hover:underline hover:decoration-cyan/75 aria-[current=page]:text-cyan aria-[current=page]:underline"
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
              className="inline-flex h-11 min-w-11 shrink-0 items-center justify-center gap-2.5 rounded-full bg-card min-[420px]:px-5 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
            >
              {open ? (
                <X className="size-5" />
              ) : (
                <MenuIcon className="size-5" />
              )}
              <span className="hidden min-[420px]:inline">{t("Menu")}</span>
            </button>
          </PopoverTrigger>

          <PopoverContent
            align={direction(locale) === "rtl" ? "start" : "end"}
            dir={direction(locale)}
            aria-label={t("Menu")}
            collisionPadding={12}
            sideOffset={26}
            className="w-[min(42rem,calc(100vw-2rem))] max-h-[var(--radix-popover-content-available-height)] overflow-y-auto overscroll-contain rounded-2xl p-0"
          >
            <div
              onClick={(event) => {
                if (
                  event.target instanceof Element &&
                  event.target.closest("a")
                )
                  setOpen(false);
              }}
              className="px-5 py-2 sm:p-6"
            >
              <div className="pb-2 sm:hidden">
                {shortcuts.map(({ to, label }) => (
                  <SiteLink
                    key={to}
                    to={to}
                    className="flex min-h-11 items-center justify-between gap-2 font-semibold text-primary aria-[current=page]:underline aria-[current=page]:underline-offset-4"
                  >
                    {t(
                      settings.demo && to === "/apply"
                        ? "Application demo"
                        : label,
                    )}
                    <ArrowUpRight className="size-4" />
                  </SiteLink>
                ))}
              </div>
              <div className="sm:grid sm:grid-cols-2 sm:gap-x-6">
                {menuColumns.map((column) => (
                  <div key={column[0]?.heading} className="sm:space-y-5">
                    {column.map((group) => (
                      <NavGroup
                        key={group.heading}
                        group={group}
                        demo={settings.demo}
                        shortcuts={shortcutPaths}
                      />
                    ))}
                  </div>
                ))}
              </div>
              {whatsapp && (
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-full bg-secondary px-5 font-semibold text-primary"
                >
                  <MessageCircle className="size-4" /> {t("WhatsApp us")}
                </a>
              )}
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </header>
  );
}
