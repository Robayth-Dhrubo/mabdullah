import { useT } from "@/lib/i18n";

/**
 * Pay and other terms as the office published them, in the visitor's language.
 * Until a translation exists the original keeps its own reading direction, so
 * "SAR 1,200 to 1,500" is never shuffled on an Arabic page.
 */
export function PublishedText({ value }: { value: string }) {
  const text = useT()(value);
  return text === value ? (
    <bdi>{value}</bdi>
  ) : (
    <span className="[unicode-bidi:isolate]">{text}</span>
  );
}
