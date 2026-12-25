import { useEffect, useRef, useState } from "react";

import type { PictureBox } from "@/lib/domain";
import { useT } from "@/lib/i18n";
import { pictureColours, type Colours } from "@/lib/picture-colours";

/** The words of a picture line by line, in the visitor's language. */
export function usePictureLines(words?: string) {
  const t = useT();
  return (words ?? "")
    .split("\n")
    .filter(Boolean)
    .map((source) => ({ source, text: t(source) }));
}

/**
 * A picture whose words appear in the visitor's language, each line laid over
 * the one it translates. The file is never changed: opening it shows what the
 * office issued.
 */
export function TranslatedPicture({
  src,
  alt,
  words,
  boxes,
  onFit,
  className = "",
}: {
  src: string;
  alt: string;
  words?: string | undefined;
  boxes?: PictureBox[] | undefined;
  /** Told the size in pixels of the smallest translated line. */
  onFit?: (smallest: number) => void;
  className?: string;
}) {
  const lines = usePictureLines(words);
  const placed =
    boxes?.length === lines.length
      ? lines
          .map((line, i) => ({ ...line, box: boxes[i]! }))
          .filter((line) => line.text !== line.source)
      : [];
  // Lines of a list start at the same place and end at different ones. Others
  // are centred when they sit in the middle of the picture, or above one
  // another around the same middle.
  const middle = ([, left, , right]: PictureBox) => (left + right) / 2;
  const centred = (box: PictureBox) => {
    const others = boxes?.filter((other) => other !== box) ?? [];
    const listed = others.some(
      ([, left, , right]) =>
        Math.abs(left - box[1]) <= 6 && Math.abs(right - box[3]) > 15,
    );
    return (
      !listed &&
      (Math.abs(middle(box) - 500) <= 12 ||
        others.some((other) => Math.abs(middle(other) - middle(box)) <= 8))
    );
  };
  const [colours, setColours] = useState<Colours[]>([]);
  const layer = useRef<HTMLSpanElement>(null);
  const report = useRef(onFit);
  report.current = onFit;
  const shapes = JSON.stringify(placed.map((line) => line.box));
  const texts = placed.map((line) => line.text).join("\n");

  useEffect(() => {
    let open = true;
    const wanted: PictureBox[] = JSON.parse(shapes);
    if (wanted.length)
      void pictureColours(src, wanted).then(
        (found) => open && setColours(found),
        () => undefined, // plain white labels are readable on anything
      );
    return () => {
      open = false;
    };
  }, [src, shapes]);

  // A translation is rarely as long as the original, so every line gets the
  // largest size that fits its own place, again whenever the picture resizes.
  useEffect(() => {
    const area = layer.current;
    if (!area) return;
    const fit = () => {
      if (!area.clientHeight) return; // the picture has not loaded yet
      const sizes = [...area.children].map((l) => fitText(l as HTMLElement));
      report.current?.(Math.min(...sizes));
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(area);
    void document.fonts?.ready.then(fit);
    return () => observer.disconnect();
  }, [texts, shapes]);

  return (
    <span className="relative mx-auto block w-fit max-w-full overflow-hidden rounded-[1.25rem]">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={"block h-auto max-w-full bg-white " + className}
      />
      {placed.length > 0 && (
        <span ref={layer} className="absolute inset-0" dir="ltr">
          {placed.map(({ text, box }, i) => {
            const [top, left, bottom, right] = box;
            const align = centred(box) ? "center" : "start";
            return (
              <span
                key={i}
                dir="auto"
                className="absolute flex items-center rounded-[2px] font-semibold leading-[1.3]"
                style={{
                  top: top / 10 + "%",
                  left: left / 10 + "%",
                  width: (right - left) / 10 + "%",
                  height: (bottom - top) / 10 + "%",
                  background: colours[i]?.background ?? "#fff",
                  color: colours[i]?.text ?? "#0b1c26",
                  justifyContent: align,
                  textAlign: align,
                }}
              >
                <span>{text}</span>
              </span>
            );
          })}
        </span>
      )}
    </span>
  );
}

function fitText(label: HTMLElement) {
  const words = label.firstElementChild as HTMLElement;
  let small = 4;
  let large = Math.max(small, label.clientHeight);
  for (let i = 0; i < 9; i++) {
    const size = (small + large) / 2;
    label.style.fontSize = size + "px";
    const fits =
      words.offsetHeight <= label.clientHeight &&
      words.scrollWidth <= label.clientWidth;
    if (fits) small = size;
    else large = size;
  }
  label.style.fontSize = small + "px";
  return small;
}
