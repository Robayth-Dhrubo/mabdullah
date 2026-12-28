import { useT } from "@/lib/i18n";
import type { ReactNode } from "react";

/** Eyebrow, heading and optional intro, used at the top of a page section. */
export function SectionHead({
  eyebrow,
  title,
  intro,
  light = false,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  light?: boolean;
}) {
  const t = useT();
  return (
    <div className="max-w-3xl">
      <p className={`eyebrow mb-4 ${light ? "text-cyan" : "text-primary"}`}>
        {eyebrow ? t(eyebrow) : eyebrow}
      </p>
      <h2
        className={`text-balance text-[clamp(2.2rem,4.6vw,4rem)] leading-[1.07] ${
          light ? "!text-ink-foreground" : "text-ink"
        }`}
      >
        {title ? t(title) : title}
      </h2>
      {intro ? (
        <p
          className={`mt-5 text-lg leading-relaxed ${light ? "text-ink-foreground/70" : "text-muted-foreground"}`}
        >
          {intro ? t(intro) : intro}
        </p>
      ) : null}
    </div>
  );
}

/** The banded note used across the designs. */
export function NoteBand({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-border bg-secondary/70 px-5 py-4 text-sm leading-relaxed text-ink">
      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
      <p>{children}</p>
    </div>
  );
}

/** A plain content section with consistent vertical rhythm. */
export function Section({
  children,
  tone = "default",
  id,
}: {
  children: ReactNode;
  tone?: "default" | "surface" | "ink";
  id?: string;
}) {
  const background =
    tone === "ink" ? "bg-deep" : tone === "surface" ? "wash" : "bg-background";
  return (
    <section id={id} className={`py-14 sm:py-20 lg:py-24 ${background}`}>
      <div className="container-x" data-reveal-children>
        {children}
      </div>
    </section>
  );
}
