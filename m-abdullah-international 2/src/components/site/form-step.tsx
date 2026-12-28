import type { ReactNode } from "react";

import { useLocale, useT } from "@/lib/i18n";

/** One numbered card of a form, so a long form reads as a few short ones. */
export function FormStep({
  step,
  title,
  children,
}: {
  step: number;
  title: string;
  children: ReactNode;
}) {
  const tr = useT();
  const number = new Intl.NumberFormat(useLocale()).format(step);
  return (
    <fieldset className="min-w-0 rounded-[1.75rem] bg-card p-6 sm:p-9">
      <legend className="sr-only">{tr(title)}</legend>
      <p aria-hidden className="mb-7 flex items-center gap-4">
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-panel font-display text-lg text-cyan">
          {number}
        </span>
        <span className="font-display text-2xl text-ink">{tr(title)}</span>
      </p>
      <div className="space-y-6">{children}</div>
    </fieldset>
  );
}
