import { ArrowUpRight, FileText, ScanText } from "lucide-react";

import { useT } from "@/lib/i18n";

/**
 * What a picture says, in the visitor's language. The picture itself stays as
 * the office issued it, so pay and licence numbers can be compared.
 */
export function PictureWords({ words }: { words?: string | undefined }) {
  const t = useT();
  if (!words) return null;
  const translated = t(words);
  // Repeating the picture's own words helps only somebody who cannot see it.
  if (translated === words) return <p className="sr-only">{words}</p>;
  return (
    <div className="mt-4 rounded-[1.25rem] bg-white p-5 text-start">
      <p className="flex items-center gap-2.5 text-sm font-semibold text-primary">
        <ScanText aria-hidden className="size-4 shrink-0" />
        {t("What this picture says")}
      </p>
      <p className="mt-2.5 whitespace-pre-line leading-relaxed text-ink">
        {translated}
      </p>
    </div>
  );
}

/** The poster or document the office published, with its words underneath. */
export function Poster({
  url,
  words,
  label,
}: {
  url: string;
  words?: string | undefined;
  label: string;
}) {
  const t = useT();
  const picture = /\.(?:jpe?g|png|webp)(?:[?#]|$)/i.test(url);
  return (
    <div>
      {picture && (
        <a href={url} target="_blank" rel="noopener noreferrer">
          <img
            src={url}
            alt={t(label)}
            loading="lazy"
            decoding="async"
            className="max-h-[42rem] w-full rounded-[1.25rem] bg-white object-contain"
          />
        </a>
      )}
      <PictureWords words={words} />
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={`${picture ? "mt-3" : words ? "mt-4" : ""} inline-flex min-h-11 items-center gap-2 font-semibold text-primary hover:underline`}
      >
        <FileText aria-hidden className="size-5" />
        {t(label)}
        <ArrowUpRight aria-hidden className="size-4" />
      </a>
    </div>
  );
}
