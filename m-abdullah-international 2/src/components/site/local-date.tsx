import { formatDate, readDate } from "@/lib/dates";
import { useLocale, useT } from "@/lib/i18n";

/** A published date in the reader's language. Other wording goes to `useT`. */
export function LocalDate({ value }: { value: string }) {
  const locale = useLocale();
  const tr = useT();
  const date = readDate(value);
  if (!date)
    return /\p{N}/u.test(value) ? <bdi translate="no">{value}</bdi> : tr(value);
  // Server and browser may abbreviate a rare language differently. Either is
  // right, so whichever arrived first stays.
  return (
    <time
      dateTime={date.toISOString().slice(0, 10)}
      translate="no"
      className="[unicode-bidi:isolate]"
      suppressHydrationWarning
    >
      {formatDate(date, locale)}
    </time>
  );
}
