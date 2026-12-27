import { ArrowRight, ArrowUpRight, Phone, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import departure from "@/assets/departure-hall.jpg";
import { officeDirectory } from "@/lib/contact";
import { useLocalPath, useT } from "@/lib/i18n";
import { useSiteSettings, whatsappLink } from "@/lib/use-settings";

/**
 * The pieces the inner pages are built from, drawn in the homepage's style:
 * roomy bands, large light headings, photographs with a small badge, and
 * icons in place of paragraphs.
 */

export const tel = (number: string) => `tel:${number.replace(/[^\d+]/g, "")}`;

const tones = {
  plain: "bg-background",
  white: "bg-white",
  sand: "tone-sand bg-[#f7f6f2]",
  ink: "bg-ink text-ink-foreground",
} as const;

export function Band({
  tone = "plain",
  id,
  children,
}: {
  tone?: keyof typeof tones;
  id?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`scroll-mt-6 py-14 sm:py-20 lg:py-24 ${tones[tone]}`}
    >
      <div className="container-x">{children}</div>
    </section>
  );
}

export function Head({
  eyebrow,
  title,
  intro,
  light = false,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  light?: boolean;
}) {
  const tr = useT();
  return (
    <div className="max-w-2xl">
      {eyebrow && (
        <p className={`eyebrow mb-4 ${light ? "text-cyan" : "text-primary"}`}>
          {tr(eyebrow)}
        </p>
      )}
      <h2
        className={`text-balance text-[clamp(1.95rem,3.6vw,3.1rem)] font-normal leading-[1.1] ${light ? "!text-white" : ""}`}
      >
        {tr(title)}
      </h2>
      {intro && (
        <p
          className={`mt-4 max-w-xl text-lg leading-relaxed ${light ? "text-white/70" : "text-muted-foreground"}`}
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
          className={`font-display text-xl font-normal leading-snug ${light ? "!text-white" : ""}`}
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
        className={`w-full rounded-[1.75rem] object-cover shadow-soft ${className}`}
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
  white: "bg-white text-ink hover:bg-white/90",
  outline: "border border-white/30 text-white hover:border-white",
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
      className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 py-2.5 text-center font-semibold transition-colors ${buttonTones[tone]}`}
    >
      {tr(label)} <Icon className="size-4 shrink-0" />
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

/** One closing invitation per page, over a photograph. */
export function PageClosing({
  eyebrow,
  title,
  body,
  actions,
  image = departure,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  actions: (Action | null)[];
  image?: string;
}) {
  const tr = useT();
  return (
    <section className="bg-[#f7f6f2] py-14 sm:py-20 [.tone-sand+&]:pt-0 [.tone-sand+&]:sm:pt-0">
      <div className="container-x">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-ink px-6 py-12 sm:px-12 sm:py-16 lg:px-16">
          <img
            src={image}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-y-0 end-0 -z-20 h-full w-full object-cover object-[70%_center] lg:w-3/4"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink from-25% via-ink/85 via-55% to-ink/25 rtl:bg-linear-to-l" />
          <p className="eyebrow text-cyan">{tr(eyebrow)}</p>
          <h2 className="mt-4 max-w-2xl text-balance text-[clamp(1.95rem,3.8vw,3.25rem)] font-normal leading-[1.08] !text-white">
            {tr(title)}
          </h2>
          {body && (
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-white/75">
              {tr(body)}
            </p>
          )}
          <div className="mt-8 flex flex-wrap gap-3">
            {actions
              .filter((action) => action !== null)
              .map((action, i) => (
                <ActionLink
                  key={action.href}
                  action={action}
                  tone={i ? "outline" : "white"}
                />
              ))}
          </div>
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
