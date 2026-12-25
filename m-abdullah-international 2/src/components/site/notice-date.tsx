/** "24 December 2026" as a small calendar leaf. Anything else is shown as it is. */
export function NoticeDate({ value }: { value: string }) {
  const [day, month, year] = value.split(" ");
  if (!month || !year || !/^\d{1,2}$/.test(day ?? ""))
    return <bdi className="text-sm text-muted-foreground">{value}</bdi>;
  return (
    <time
      dir="ltr"
      translate="no"
      aria-label={value}
      className="grid size-16 shrink-0 place-content-center rounded-2xl bg-secondary text-center"
    >
      <span className="font-display text-2xl leading-none text-ink">{day}</span>
      <span className="mt-1 text-xs font-bold uppercase text-primary">
        {month.slice(0, 3)}
      </span>
    </time>
  );
}
