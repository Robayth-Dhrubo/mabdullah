import { LogIn, MessageCircle, Phone } from "lucide-react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { officeDirectory } from "@/lib/contact";
import { useT } from "@/lib/i18n";
import { isGroup, mainMenu } from "@/lib/site-nav";
import { useSiteSettings, whatsappLink } from "@/lib/use-settings";
import { LanguagePicker } from "./language-picker";
import { Logo } from "./logo";
import { MainMenu } from "./main-menu";
import { PhoneMenu } from "./phone-menu";

const small =
  "inline-flex min-h-11 items-center gap-2 text-[0.8125rem] font-semibold text-ink underline-offset-4 hover:text-primary hover:underline";

/** What is there on every page and every screen, above the bar itself. */
function TopLine() {
  const t = useT();
  const settings = useSiteSettings();
  const { phones } = officeDirectory(settings);
  const whatsapp = whatsappLink(settings);
  return (
    <div className="text-ink">
      <div className="container-x flex items-center justify-between gap-6 sm:justify-end sm:gap-7">
        <div className="hidden items-center gap-7 sm:flex">
          <a
            href={"tel:" + phones[0]!.number.replace(/[^+\d]/g, "")}
            className={small}
          >
            <Phone aria-hidden className="size-4 shrink-0" />
            <bdi dir="ltr" translate="no" className="whitespace-nowrap">
              {phones[0]!.number}
            </bdi>
          </a>
          {whatsapp && (
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer noopener"
              className={small + " hidden md:inline-flex"}
            >
              <MessageCircle aria-hidden className="size-4 shrink-0" />
              {t("WhatsApp us")}
            </a>
          )}
        </div>
        <div className="flex min-w-0 flex-1 items-center justify-between gap-3 sm:flex-none sm:gap-7">
          <span className="-ms-3 sm:ms-0">
            <LanguagePicker compact />
          </span>
          {/* On phones the office number sits between the two. */}
          <a
            href={"tel:" + phones[0]!.number.replace(/[^+\d]/g, "")}
            className={small + " sm:hidden"}
          >
            <Phone aria-hidden className="size-4 shrink-0" />
            <bdi dir="ltr" translate="no" className="whitespace-nowrap">
              {phones[0]!.number}
            </bdi>
          </a>
          {/* The way in for the office. Not a localised page, so a plain link. */}
          <a href="/admin/login" rel="nofollow" className={small}>
            <LogIn aria-hidden className="size-4 shrink-0 rtl:-scale-x-100" />
            {t("Staff sign in")}
          </a>
        </div>
      </div>
    </div>
  );
}

/**
 * Whether the words of the bar need a second line. No count of letters settles
 * that for 110 languages and their fonts, so the bar is measured where it is.
 */
function useCrowded() {
  const row = useRef<HTMLDivElement>(null);
  const [crowded, setCrowded] = useState(false);
  useLayoutEffect(() => {
    const list = row.current?.querySelector("nav ul");
    if (!row.current || !list || typeof ResizeObserver === "undefined") return;
    const measure = () => {
      const [logo, nav] = row.current!.children as unknown as HTMLElement[];
      const style = getComputedStyle(row.current!);
      const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
      const words = [...list.children].reduce(
        (sum, item) => sum + (item as HTMLElement).offsetWidth + gap,
        -gap,
      );
      const room =
        row.current!.clientWidth -
        parseFloat(style.paddingInlineStart) -
        parseFloat(style.paddingInlineEnd) -
        parseFloat(style.columnGap) -
        parseFloat(getComputedStyle(logo!).maxInlineSize);
      setCrowded(nav!.offsetWidth > 0 && words + 8 > room);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(row.current);
    for (const item of list.children) observer.observe(item);
    measure();
    return () => observer.disconnect();
  }, []);
  return { row, crowded };
}

/** Off the top of the page, and on the way down it. */
function useScrolled() {
  const [state, setState] = useState({ away: false, down: false });
  useEffect(() => {
    let last = window.scrollY;
    const read = () => {
      const y = Math.max(0, window.scrollY);
      const moved = Math.abs(y - last) > 8;
      const down = y > last && y > 240;
      if (moved) last = y;
      setState((now) => {
        const next = { away: y > 44, down: moved ? down : now.down };
        return next.away === now.away && next.down === now.down ? now : next;
      });
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    return () => window.removeEventListener("scroll", read);
  }, []);
  return state;
}

/**
 * The top line scrolls away and the bar stays. On a phone the bar makes room
 * while reading on, and comes back with the first move up.
 */
export function SiteHeader({
  variant = "solid",
}: {
  variant?: "overlay" | "solid";
}) {
  const t = useT();
  const [open, setOpen] = useState("");
  // A first guess, so that most long languages arrive with the Menu button.
  const letters = mainMenu
    .map((item) => t(isGroup(item) ? item.heading : item.label))
    .join("")
    // Vowel signs and accents sit on a letter and take no room of their own.
    .replace(/\p{M}/gu, "").length;
  const long = letters > 78;
  const { row, crowded } = useCrowded();
  const { away, down } = useScrolled();

  return (
    <header
      className={`sticky -top-[2.8125rem] z-30 ${variant === "overlay" ? "h-0" : ""}`}
    >
      <div
        className={`relative transition-[background-color,translate,box-shadow] duration-200 motion-reduce:transition-none ${
          variant === "overlay" && !open && !away
            ? "border-b border-ink/10 bg-background/25"
            : open
              ? "bg-background"
              : "bg-background/90 backdrop-blur-xl"
        } ${away ? "shadow-[0_18px_40px_-28px_rgb(0_0_0/0.9)]" : ""} ${down ? "max-md:not-focus-within:-translate-y-full" : ""}`}
      >
        {open && (
          <div
            aria-hidden
            className="pointer-events-none fixed inset-0 -z-10 bg-black/55 animate-in fade-in motion-reduce:!animate-none"
          />
        )}
        <TopLine />
        <div
          ref={row}
          className="container-x flex min-h-20 items-center justify-between gap-6"
        >
          <div className="w-full max-w-[22rem] min-w-0 xl:shrink-0">
            <Logo />
          </div>
          <MainMenu
            open={open}
            onOpen={setOpen}
            className={`hidden ${long ? "2xl:block" : "xl:block"} ${crowded ? "invisible absolute" : ""}`}
          />
          <PhoneMenu
            top={<TopLine />}
            className={crowded ? "" : long ? "2xl:hidden" : "xl:hidden"}
          />
        </div>
        <span aria-hidden className="read-line" />
      </div>
    </header>
  );
}
