import { PublishedText } from "@/components/site/published-text";
import { formatDate, readDate } from "@/lib/dates";
import { useLocale } from "@/lib/i18n";

/** A published date in the reader's language. Other wording is translated. */
export function LocalDate({ value }: { value: string }) {
  const locale = useLocale();
  const date = readDate(value);
  if (!date) return <PublishedText value={value} />;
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
