import { formatDate, readDate } from "@/lib/dates";
import { useLocale } from "@/lib/i18n";

/** "24 December 2026" as a small calendar leaf. Anything else is shown as it is. */
export function NoticeDate({ value }: { value: string }) {
  const locale = useLocale();
  const date = readDate(value);
  if (!date)
    return <bdi className="text-sm text-muted-foreground">{value}</bdi>;
  return (
    <time
      dateTime={date.toISOString().slice(0, 10)}
      translate="no"
      aria-label={formatDate(date, locale)}
      className="grid size-16 shrink-0 place-content-center rounded-2xl bg-secondary text-center"
      suppressHydrationWarning
    >
      <span className="font-display text-2xl leading-none text-ink">
        {date.getUTCDate()}
      </span>
      <span
        className="mt-1 text-xs font-bold uppercase text-primary"
        suppressHydrationWarning
      >
        {locale === "en"
          ? value.split(" ")[1]!.slice(0, 3)
          : formatDate(date, locale, { month: "short" })}
      </span>
    </time>
  );
}
