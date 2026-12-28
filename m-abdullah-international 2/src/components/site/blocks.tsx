import { ArrowRight, ArrowUpRight, Phone, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { Headline } from "@/components/site/headline";
import { Glow } from "@/components/site/glow";
import { officeDirectory } from "@/lib/contact";
import { useLocale, useLocalPath, useT } from "@/lib/i18n";
import { useSiteSettings, whatsappLink } from "@/lib/use-settings";

/**
 * The pieces the inner pages are built from, drawn in the homepage's style:
 * roomy bands, large light headings, photographs with a small badge, and
 * icons in place of paragraphs.
 */

export const tel = (number: string) => `tel:${number.replace(/[^\d+]/g, "")}`;

const tones = {
  plain: "bg-white",
  white: "bg-white",
  sand: "wash",
  ink: "relative isolate overflow-hidden bg-deep text-ink-foreground",
} as const;

/** One part of a page. Its blocks rise into place as they are reached. */
export function Band({
  tone = "plain",
  id,
  glow = "corners",
  children,
}: {
  tone?: keyof typeof tones;
  id?: string;
  /** Where the colours of a dark part come from. */
  glow?: "corners" | "below";
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-6 py-20 sm:py-24 lg:py-32 ${tones[tone]}`}
    >
      {tone === "ink" && <Glow dark from={glow} />}
      <div className="container-x" data-reveal-children>
        {children}
      </div>
    </section>
  );
}

export function Head({
  eyebrow,
  title,
  accent,
  intro,
  light = false,
  center = false,
  small = false,
}: {
  eyebrow?: string;
  title: string;
  /** The rest of the heading, on a line of its own in the logo's colours. */
  accent?: string;
  intro?: string;
  light?: boolean;
  /** For a heading that stands alone above its part of the page. */
  center?: boolean;
  /** For a heading that shares the width with something beside it. */
  small?: boolean;
}) {
  const tr = useT();
  return (
    <div className={center ? "mx-auto max-w-4xl text-center" : "max-w-3xl"}>
      {eyebrow && (
        <p className={`eyebrow mb-5 ${light ? "text-cyan" : "text-primary"}`}>
          {tr(eyebrow)}
        </p>
      )}
      <h2
        className={`text-balance leading-[1.07] ${small ? "text-[clamp(2.1rem,3.4vw,3.1rem)]" : "text-[clamp(2.2rem,4.6vw,4rem)]"} ${light ? "!text-white" : ""}`}
      >
        <Headline title={title} accent={accent} />
      </h2>
      {intro && (
        <p
          className={`mt-6 max-w-2xl text-pretty text-lg leading-relaxed sm:text-xl ${center ? "mx-auto" : ""} ${light ? "text-white/75" : "text-muted-foreground"}`}
        >
          {tr(intro)}
        </p>
      )}
    </div>
  );
}

const iconTones = {
  soft: "bg-primary/10 text-primary",
  ink: "bg-ink text-cyan",
  light: "bg-white/10 text-cyan",
  gold: "bg-gold/25 text-[#7a4a08]",
} as const;

export function IconBadge({
  icon: Icon,
  tone = "soft",
  large = false,
}: {
  icon: LucideIcon;
  tone?: keyof typeof iconTones;
  large?: boolean;
}) {
  return (
    <span
      aria-hidden
      className={`grid shrink-0 place-items-center rounded-full ${large ? "size-14" : "size-12"} ${iconTones[tone]}`}
    >
      <Icon className={large ? "size-6" : "size-5"} strokeWidth={1.6} />
    </span>
  );
}

/** An icon, a few words and at most one short line. */
export function Feature({
  icon,
  title,
  body,
  light = false,
}: {
  icon: LucideIcon;
  title: string;
  body?: string | undefined;
  light?: boolean;
}) {
  const tr = useT();
  return (
    <div className="flex items-start gap-4">
      <IconBadge icon={icon} tone={light ? "light" : "soft"} />
      <div className="min-w-0 pt-1">
        <h3
          className={`font-display text-xl leading-snug ${light ? "!text-white" : ""}`}
        >
          {tr(title)}
        </h3>
        {body && (
          <p
            className={`mt-1.5 leading-relaxed ${light ? "text-white/65" : "text-muted-foreground"}`}
          >
            {tr(body)}
          </p>
        )}
      </div>
    </div>
  );
}

/** Steps on one line, which fills as it passes through the screen. */
export function Timeline({
  steps,
}: {
  steps: readonly { title: string; body?: string; stage?: string }[];
}) {
  const number = new Intl.NumberFormat(useLocale());
  return (
    <ol className="steps-line mx-auto mt-14 max-w-3xl">
      {steps.map(({ title, body, stage }, i) => (
        <li
          key={title}
          className="relative grid grid-cols-[3.5rem_1fr] gap-x-6 pb-11 last:pb-0 sm:gap-x-9 sm:pb-14"
        >
          <span className="grid size-14 place-items-center rounded-full border-[3px] border-primary bg-white font-display text-xl font-semibold text-primary">
            {number.format(i + 1)}
          </span>
          <div className="min-w-0 pt-1.5">
            {stage && (
              <p className="mb-1 font-semibold text-primary">{stage}</p>
            )}
            <h3 className="text-balance text-2xl !font-light leading-tight sm:text-3xl">
              {title}
            </h3>
            {body && (
              <p className="mt-2.5 text-pretty text-lg leading-relaxed text-muted-foreground">
                {body}
              </p>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

/** A photograph with a small floating label, as on the homepage. */
export function Photo({
  src,
  alt,
  badge,
  badgeIcon: Icon,
  className = "aspect-[4/3]",
}: {
  src: string;
  alt: string;
  badge?: string;
  badgeIcon?: LucideIcon;
  className?: string;
}) {
  const tr = useT();
  return (
    <figure className="relative">
      <img
        src={src}
        alt={tr(alt)}
        loading="lazy"
        decoding="async"
        className={`w-full rounded-[2rem] object-cover ${className}`}
      />
      {badge && (
        <figcaption className="absolute bottom-5 start-5 flex max-w-[calc(100%-2.5rem)] items-center gap-3 rounded-full bg-white py-2 pe-5 ps-2 text-sm font-semibold text-ink shadow-soft">
          {Icon && (
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-ink text-cyan">
              <Icon className="size-4" />
            </span>
          )}
          {tr(badge)}
        </figcaption>
      )}
    </figure>
  );
}

export type Action = {
  label: string;
  href: string;
  icon?: LucideIcon;
  external?: boolean;
};

const buttonTones = {
  pill: "bg-pill",
  line: "border-[1.5px] border-ink text-ink hover:bg-ink hover:text-white",
  white: "bg-white text-ink hover:bg-white/90",
  outline:
    "border-[1.5px] border-white/60 text-white hover:border-white hover:bg-white/10",
  primary: "bg-primary text-primary-foreground hover:bg-primary/90",
  quiet: "border border-ink/15 bg-white text-ink hover:border-primary",
} as const;

export function ActionLink({
  action: { label, href, icon: Icon = ArrowRight, external },
  tone,
}: {
  action: Action;
  tone: keyof typeof buttonTones;
}) {
  const tr = useT();
  const localPath = useLocalPath();
  return (
    <a
      href={href.startsWith("/") ? localPath(href) : href}
      // Phone links are set left to right unless they hold words, as here.
      data-words
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group/action inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full px-7 py-2.5 text-center font-semibold transition-[background-color,border-color,color,filter] duration-200 ${buttonTones[tone]}`}
    >
      {tr(label)}{" "}
      <Icon className="size-4 shrink-0 transition-transform duration-200 group-hover/action:translate-x-1 rtl:group-hover/action:-translate-x-1" />
    </a>
  );
}

export function TextLink({ label, href }: { label: string; href: string }) {
  const tr = useT();
  const localPath = useLocalPath();
  return (
    <a
      href={localPath(href)}
      className="group inline-flex min-h-11 items-center gap-2 font-semibold text-primary"
    >
      {tr(label)}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
    </a>
  );
}

/** The way to reach the office that suits the visitor, always the same three. */
export function useOfficeActions() {
  const settings = useSiteSettings();
  const { phones } = officeDirectory(settings);
  const whatsapp = whatsappLink(settings);
  const phone = phones[0];
  const call: Action | null = phone
    ? { label: "Call the office", href: tel(phone.number), icon: Phone }
    : null;
  const chat: Action | null = whatsapp
    ? {
        label: "WhatsApp us",
        href: whatsapp,
        icon: ArrowUpRight,
        external: true,
      }
    : null;
  return { call, chat };
}

/** One closing invitation per page, on the colours of the logo. */
export function PageClosing({
  eyebrow,
  title,
  accent,
  body,
  actions,
}: {
  eyebrow?: string;
  title: string;
  accent?: string;
  body?: string;
  actions: (Action | null)[];
}) {
  return (
    <section className="relative isolate overflow-hidden bg-[#fbfefd] py-28 sm:py-36 lg:py-44">
      <Glow />
      <div className="container-x" data-reveal-children>
        <Head
          center
          title={title}
          {...(eyebrow ? { eyebrow } : {})}
          {...(accent ? { accent } : {})}
          {...(body ? { intro: body } : {})}
        />
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {actions
            .filter((action) => action !== null)
            .map((action, i) => (
              <ActionLink
                key={action.href}
                action={action}
                tone={i ? "line" : "pill"}
              />
            ))}
        </div>
      </div>
    </section>
  );
}

/** Shown in place of a dead form while online applications are closed. */
export function FormsClosed({ text }: { text: string }) {
  const tr = useT();
  const { call, chat } = useOfficeActions();
  return (
    <div
      role="status"
      className="mb-6 flex flex-col gap-5 rounded-[1.5rem] bg-ink p-6 text-white sm:flex-row sm:items-center sm:justify-between sm:p-7"
    >
      <p className="max-w-md text-lg leading-snug">{tr(text)}</p>
      <div className="flex flex-wrap gap-3">
        {call && <ActionLink action={call} tone="white" />}
        {chat && <ActionLink action={chat} tone="outline" />}
      </div>
    </div>
  );
}
