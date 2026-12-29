import { useLocale, useT } from "@/lib/i18n";
import { locales } from "@/lib/language";

/**
 * A headline in two parts, the second in the colours of the logo. Only the
 * languages somebody has checked are put together from parts. In every other
 * one the sentence is translated whole, because half a sentence rarely
 * survives a machine.
 */
export function Headline({
  title,
  accent,
}: {
  title: string;
  accent?: string | undefined;
}) {
  const tr = useT();
  const locale = useLocale();
  if (!accent) return tr(title);
  if (!(locales as readonly string[]).includes(locale))
    return <span className="accent">{tr(title + " " + accent)}</span>;
  return (
    <>
      {tr(title)} <span className="accent">{tr(accent)}</span>
    </>
  );
}
