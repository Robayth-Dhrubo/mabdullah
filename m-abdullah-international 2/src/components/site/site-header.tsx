import { direction, locales } from "@/lib/language";
import { LanguagePicker } from "./language-picker";
import { useFormReady } from "@/lib/use-form-ready";
import { useState } from "react";
import {
  ArrowUpRight,
  LogIn,
  Menu as MenuIcon,
  MessageCircle,
  X,
} from "lucide-react";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { NavGroup } from "./nav-group";
import { Logo } from "@/components/site/logo";
import { SiteLink } from "@/components/site/site-link";
import { mainLinks, menuColumns } from "@/lib/site-nav";
import { useLocale, useT } from "@/lib/i18n";
import { useSiteSettings, whatsappLink } from "@/lib/use-settings";

const shortcuts = [
  { to: "/jobs", label: "Job circulars" },
  { to: "/status", label: "Track your application" },
  { to: "/apply", label: "Submit your CV" },
  { to: "/request-manpower", label: "Hire workers" },
  { to: "/contact", label: "Contact us" },
];
const shortcutPaths = shortcuts.map(({ to }) => to);

/** The way in for the office. Not a localised page, so a plain link. */
function StaffSignIn({ className }: { className: string }) {
  const t = useT();
  return (
    <a
      href="/admin/login"
      rel="nofollow"
      className={
        "min-h-11 items-center gap-2 whitespace-nowrap text-sm font-semibold text-ink-foreground " +
        className
      }
    >
      <LogIn aria-hidden className="size-4 shrink-0 rtl:-scale-x-100" />
      {t("Staff sign in")}
    </a>
  );
}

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
  const [open, setOpen] = useState(false);
  const overlay = variant === "overlay";
  // Wordings we wrote ourselves are known to fit beside the links on a wide
  // screen. Every other language keeps the line above the bar.
  const fits = (locales as readonly string[]).includes(locale);

  return (
    <header
      className={
        overlay
          ? "absolute inset-x-0 top-0 z-30 bg-linear-to-b from-ink/75 to-transparent"
          : "relative z-30 bg-ink"
      }
    >
      <div
        className={`border-b border-white/15 ${fits ? "min-[1460px]:hidden" : ""}`}
      >
        <div className="container-x flex justify-end">
          <StaffSignIn className="inline-flex hover:underline" />
        </div>
      </div>
      <div className="container-x flex min-h-20 items-center justify-between gap-2 py-3 sm:gap-4">
        <Logo light />

        <nav className="hidden min-w-0 flex-wrap items-center justify-end gap-x-6 gap-y-1 lg:flex">
          {mainLinks.map((link) => (
            <SiteLink
              key={link.to}
              to={link.to}
              className={`${link.wide ? "hidden xl:inline-flex" : "inline-flex"} min-h-11 items-center text-sm font-semibold text-ink-foreground decoration-2 underline-offset-[7px] hover:underline hover:decoration-cyan/75 aria-[current=page]:text-cyan aria-[current=page]:underline`}
            >
              {t(link.label)}
            </SiteLink>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-0.5 text-ink-foreground sm:gap-3">
          <LanguagePicker compact />
          {fits && (
            <StaffSignIn className="hidden rounded-full border border-white/35 px-4 transition-colors hover:bg-white/10 min-[1460px]:inline-flex" />
          )}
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
                      {t(label)}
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
      </div>
    </header>
  );
}
