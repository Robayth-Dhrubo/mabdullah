import * as Dialog from "@radix-ui/react-dialog";
import {
  ChevronDown,
  Menu as MenuIcon,
  MessageCircle,
  Phone,
  Plane,
  X,
} from "lucide-react";
import { type ReactNode, useId, useRef, useState } from "react";

import { officeDirectory } from "@/lib/contact";
import { useLocale, useT } from "@/lib/i18n";
import { direction } from "@/lib/language";
import { isGroup, type MainGroup, mainMenu } from "@/lib/site-nav";
import { useFormReady } from "@/lib/use-form-ready";
import { useSiteSettings, whatsappLink } from "@/lib/use-settings";
import { Glow } from "./glow";
import { Logo } from "./logo";
import { holds } from "./main-menu";
import { leadsHere, SiteLink, useCurrentPath } from "./site-link";

const round =
  "inline-flex h-11 min-w-11 shrink-0 items-center justify-center gap-2.5 rounded-full bg-pill text-sm font-semibold transition-[filter] min-[420px]:px-5";

/**
 * The same menu where the bar has no room for it. It opens over the whole
 * screen with the header left in place, so closing is where opening was.
 */
export function PhoneMenu({
  top,
  className,
}: {
  /** The line above the bar, repeated so that nothing moves. */
  top: ReactNode;
  className: string;
}) {
  const t = useT();
  const locale = useLocale();
  const ready = useFormReady();
  const path = useCurrentPath();
  const settings = useSiteSettings();
  const { phones } = officeDirectory(settings);
  const whatsapp = whatsappLink(settings);
  const groups = mainMenu.filter(isGroup);
  const close = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [unfolded, setUnfolded] = useState<string | null>(null);

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (next)
          setUnfolded(
            (groups.find((group) => holds(group, path)) ?? groups[0]!).id,
          );
      }}
    >
      <Dialog.Trigger
        disabled={!ready}
        aria-label={t("Open menu")}
        className={`${round} ${className}`}
      >
        <MenuIcon aria-hidden className="size-5" />
        <span className="hidden min-[420px]:inline">{t("Menu")}</span>
      </Dialog.Trigger>
      <Dialog.Portal>
        {/* Also keeps the page behind from scrolling. */}
        <Dialog.Overlay className="fixed inset-0 z-50" />
        <Dialog.Content
          dir={direction(locale)}
          aria-describedby={undefined}
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            close.current?.focus({ preventScroll: true });
          }}
          onClick={(event) => {
            if (event.target instanceof Element && event.target.closest("a"))
              setOpen(false);
          }}
          // Outside the page's own wrapper, so it names its lettering itself.
          className={`${locale === "bn" ? "font-bangla" : locale === "ar" ? "font-arabic" : ""} fixed inset-0 z-50 isolate flex flex-col bg-background text-ink outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=open]:animate-in data-[state=open]:fade-in motion-reduce:!animate-none`}
        >
          <Glow />
          <Dialog.Title className="sr-only">{t("Menu")}</Dialog.Title>
          {top}
          <div className="border-b border-ink/12">
            <div className="container-x flex min-h-20 items-center justify-between gap-6">
              <div className="w-full max-w-[22rem] min-w-0">
                <Logo />
              </div>
              <Dialog.Close
                ref={close}
                aria-label={t("Close menu")}
                className={round}
              >
                <X aria-hidden className="size-5" />
                <span className="hidden min-[420px]:inline">{t("Menu")}</span>
              </Dialog.Close>
            </div>
          </div>

          <nav
            aria-label={t("Menu")}
            className="min-h-0 flex-1 overflow-y-auto overscroll-contain"
          >
            <div className="container-x pb-8">
              <ul className="grid grid-cols-2 border-b border-ink/12 py-2.5 md:flex md:flex-wrap md:justify-between md:gap-x-8 md:py-6">
                {mainMenu.map(
                  (item) =>
                    !isGroup(item) && (
                      <li key={item.label} className="max-md:first:col-span-2">
                        <SiteLink
                          to={item.to}
                          className="flex min-h-14 items-center pe-3 font-display text-[1.375rem] leading-tight text-ink hover:text-primary aria-[current=page]:text-primary md:text-2xl"
                        >
                          {t(item.label)}
                        </SiteLink>
                      </li>
                    ),
                )}
              </ul>
              <div className="md:grid md:grid-cols-3 md:gap-x-10 md:pt-8">
                {groups.map((group) => (
                  <Group
                    key={group.id}
                    group={group}
                    path={path}
                    open={unfolded === group.id}
                    onToggle={() =>
                      setUnfolded(unfolded === group.id ? null : group.id)
                    }
                  />
                ))}
              </div>
            </div>
          </nav>

          <div className="border-t border-ink/12 pb-[env(safe-area-inset-bottom)]">
            <div className="container-x flex gap-3 py-3.5 text-center text-sm font-semibold leading-tight">
              <a
                href={"tel:" + phones[0]!.number.replace(/[^+\d]/g, "")}
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-ink px-4 text-background hover:bg-primary sm:flex-none sm:px-7"
              >
                <Phone aria-hidden className="size-4 shrink-0" />
                {t("Call the office")}
              </a>
              {whatsapp && (
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border border-ink/30 bg-background/50 px-4 hover:border-primary hover:text-primary sm:flex-none sm:px-7"
                >
                  <MessageCircle aria-hidden className="size-4 shrink-0" />
                  {t("WhatsApp us")}
                </a>
              )}
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/** Folds on a phone, one at a time. A tablet has room for all three. */
function Group({
  group,
  path,
  open,
  onToggle,
}: {
  group: MainGroup;
  path: string;
  open: boolean;
  onToggle: () => void;
}) {
  const t = useT();
  const id = useId();
  const route = group.route ?? [];
  const at = Math.max(
    0,
    route.findIndex(({ to }) => leadsHere(to, path)),
  );
  const line =
    "flex min-h-11 items-center py-1.5 text-base font-medium leading-snug text-ink/85 hover:text-primary aria-[current=page]:text-primary";
  return (
    <section className="border-b border-ink/12 md:border-0">
      <h2 className="font-sans text-base font-semibold !tracking-normal !text-ink">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={onToggle}
          className="flex min-h-14 w-full items-center justify-between gap-3 text-start md:hidden"
        >
          {t(group.heading)}
          <ChevronDown
            aria-hidden
            className={`size-5 shrink-0 text-ink/60 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          />
        </button>
        <span className="hidden pb-3 text-primary md:block">
          {t(group.heading)}
        </span>
      </h2>
      <div id={id} className={`pb-4 md:block ${open ? "" : "hidden"}`}>
        {route.length > 0 && (
          <ol>
            {route.map((stop, index) => (
              <li
                key={stop.label}
                className="relative ps-9 before:absolute before:inset-y-0 before:start-[0.5625rem] before:w-px before:bg-ink/20 first:before:top-1/2 last:before:bottom-1/2"
              >
                <span
                  aria-hidden
                  className="absolute start-0 top-1/2 grid size-5 -translate-y-1/2 place-items-center bg-background"
                >
                  {index === at ? (
                    <Plane
                      strokeWidth={1.5}
                      className="size-5 rotate-[135deg] fill-primary text-background"
                    />
                  ) : (
                    <span className="size-3 rounded-full border-2 border-primary/60" />
                  )}
                </span>
                <SiteLink to={stop.to} className={line}>
                  {t(stop.label)}
                </SiteLink>
              </li>
            ))}
          </ol>
        )}
        {group.links.length > 0 && (
          <ul>
            {group.links.map((link) => (
              <li key={link.label}>
                <SiteLink to={link.to} className={line}>
                  {t(link.label)}
                </SiteLink>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
