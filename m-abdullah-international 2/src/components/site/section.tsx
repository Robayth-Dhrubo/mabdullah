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
        className={`font-display text-3xl font-semibold leading-tight sm:text-4xl ${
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

/**
 * The banded note used across the designs. `sample` marks content the company
 * has not supplied yet, so a reviewer is never misled by placeholder data.
 */
export function NoteBand({
  children,
  tone = "info",
}: {
  children: ReactNode;
  tone?: "info" | "sample";
}) {
  const sample = tone === "sample";
  return (
    <div
      className={`flex items-start gap-3 rounded-2xl border px-5 py-4 text-sm leading-relaxed ${
        sample
          ? "border-gold/35 bg-gold/10 text-ink"
          : "border-border bg-secondary/70 text-ink"
      }`}
    >
      <span
        className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${sample ? "bg-gold" : "bg-primary"}`}
      />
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
    tone === "ink"
      ? "bg-ink"
      : tone === "surface"
        ? "bg-secondary/50"
        : "bg-background";
  return (
    <section id={id} className={`py-8 sm:py-12 lg:py-16 ${background}`}>
      <div className="container-x">{children}</div>
    </section>
  );
}
