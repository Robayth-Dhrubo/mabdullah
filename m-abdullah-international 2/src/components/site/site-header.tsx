import { useState } from "react";
import { ArrowUpRight, Menu as MenuIcon, MessageCircle, X } from "lucide-react";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Logo } from "@/components/site/logo";
import { SiteLink } from "@/components/site/site-link";
import { company, languages, mainLinks, menuColumns } from "@/lib/site-nav";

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
  const [open, setOpen] = useState(false);
  const overlay = variant === "overlay";

  return (
    <header
      className={
        overlay ? "absolute inset-x-0 top-0 z-30" : "relative z-30 bg-ink"
      }
    >
      <div className="border-b border-ink-foreground/10 bg-ink/40 backdrop-blur-sm">
        <div className="container-x flex h-9 items-center justify-between text-xs text-ink-foreground/75">
          <span className="truncate">{company.licenceLine}</span>
          <div className="hidden items-center gap-7 sm:flex">
            <SiteLink
              to="/for-employers"
              className="inline-flex items-center gap-1 text-ink-foreground/85 transition-colors hover:text-ink-foreground"
            >
              For employers <ArrowUpRight className="h-3 w-3" />
            </SiteLink>
            <span className="flex gap-4">
              {languages.map((l, i) => (
                <span
                  key={l.code}
                  className={
                    i === 0 ? "font-semibold text-ink-foreground" : undefined
                  }
                >
                  {l.label}
                </span>
              ))}
            </span>
          </div>
        </div>
      </div>

      <div className="container-x flex h-20 items-center justify-between gap-6">
        <Logo light />

        <nav className="hidden items-center gap-7 lg:flex">
          {mainLinks.map((link) => (
            <SiteLink
              key={link.label}
              to={link.to}
              className="text-sm font-medium text-ink-foreground/80 transition-colors hover:text-ink-foreground"
            >
              {link.label}
            </SiteLink>
          ))}
        </nav>

        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="inline-flex h-11 shrink-0 items-center gap-2.5 rounded-full bg-card px-5 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
            >
              {open ? (
                <X className="h-4 w-4" />
              ) : (
                <MenuIcon className="h-4 w-4" />
              )}
              Menu
            </button>
          </PopoverTrigger>

          <PopoverContent
            align="end"
            sideOffset={10}
            className="w-[min(40rem,calc(100vw-2rem))] overflow-hidden rounded-2xl p-0"
          >
            <div className="grid gap-10 p-7 sm:grid-cols-2">
              {menuColumns.map((column, i) => (
                <div key={i} className="space-y-6">
                  {column.map((group) => (
                    <div key={group.heading}>
                      <p className="eyebrow mb-3 text-muted-foreground">
                        {group.heading}
                      </p>
                      <ul className="space-y-1.5">
                        {group.links.map((link) => (
                          <li key={link.label}>
                            <SiteLink
                              to={link.to}
                              className={
                                link.to
                                  ? "block text-[0.95rem] font-medium text-ink transition-colors hover:text-primary"
                                  : "block text-[0.95rem] font-medium text-muted-foreground/70"
                              }
                            >
                              {link.label}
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
                Submit your CV <ArrowUpRight className="h-4 w-4" />
              </SiteLink>
              <SiteLink
                to="/contact"
                className="inline-flex h-10 items-center gap-2 rounded-full border px-5 text-sm font-semibold text-ink"
              >
                <MessageCircle className="h-4 w-4" /> Call the office
              </SiteLink>
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </header>
  );
}
