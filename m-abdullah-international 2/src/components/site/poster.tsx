import { ArrowUpRight, FileText, ScanText } from "lucide-react";
import { useState } from "react";

import type { PictureBox } from "@/lib/domain";
import { useT } from "@/lib/i18n";

import { TranslatedPicture, usePictureLines } from "./translated-picture";

type Props = {
  url: string;
  words?: string | undefined;
  boxes?: PictureBox[] | undefined;
};

/**
 * A picture in the visitor's language. Where the words cannot go onto the
 * picture, or would be too small to read there, they are listed under it.
 */
export function PictureInLanguage({
  url,
  words,
  boxes,
  alt,
  className,
}: Props & { alt: string; className?: string }) {
  const [tiny, setTiny] = useState(false);
  return (
    <>
      <a href={url} target="_blank" rel="noopener noreferrer" className="block">
        <TranslatedPicture
          src={url}
          alt={alt}
          words={words}
          boxes={boxes}
          onFit={(smallest) => setTiny(smallest < 11)}
          {...(className ? { className } : {})}
        />
      </a>
      {(tiny || !boxes) && <PictureWords words={words} />}
    </>
  );
}

/** What a picture or document says, in the visitor's language. */
function PictureWords({ words }: { words?: string | undefined }) {
  const t = useT();
  const lines = usePictureLines(words);
  if (!lines.length) return null;
  // Repeating the picture's own words helps only somebody who cannot see it.
  if (lines.every(({ source, text }) => source === text))
    return <p className="sr-only">{words}</p>;
  return (
    <div className="mt-4 rounded-[1.25rem] bg-white p-5 text-start">
      <p className="flex items-center gap-2.5 text-sm font-semibold text-primary">
        <ScanText aria-hidden className="size-4 shrink-0" />
        {t("What this picture says")}
      </p>
      <p className="mt-2.5 whitespace-pre-line leading-relaxed text-ink">
        {lines.map(({ text }) => text).join("\n")}
      </p>
    </div>
  );
}

/** The poster or document the office published. */
export function Poster({
  url,
  words,
  boxes,
  label,
}: Props & { label: string }) {
  const t = useT();
  const picture = /\.(?:jpe?g|png|webp)(?:[?#]|$)/i.test(url);
  return (
    <div>
      {picture ? (
        <PictureInLanguage
          url={url}
          words={words}
          boxes={boxes}
          alt={t(label)}
          className="max-h-[42rem]"
        />
      ) : (
        <PictureWords words={words} />
      )}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className={`${picture || words ? "mt-3" : ""} inline-flex min-h-11 items-center gap-2 font-semibold text-primary hover:underline`}
      >
        <FileText aria-hidden className="size-5" />
        {t(label)}
        <ArrowUpRight aria-hidden className="size-4" />
      </a>
    </div>
  );
}
