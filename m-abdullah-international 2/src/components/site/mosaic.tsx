import { useEffect, useId, useRef, useState } from "react";

import {
  LATTICE,
  latticePath,
  mosaic,
  windowBox,
  type Window,
} from "@/lib/lattice";
import { useT } from "@/lib/i18n";
import { useRunning } from "@/lib/motion";

/** How long the pictures stay before one of them makes room for another. */
const HOLD = 1700;

const isLarge = ([a, b]: Window) => b - a > 1;
const part = (value: number, of: number) => `${(100 * value) / of}%`;

/** The outline of a window, measured by its own width and height. */
function WindowShape({ id, window: shape }: { id: string; window: Window }) {
  const { left, top, width, height } = windowBox(shape);
  return (
    <clipPath id={id} clipPathUnits="objectBoundingBox">
      <path
        transform={`scale(${1 / width} ${1 / height}) translate(${-left} ${-top})`}
        d={latticePath([shape])}
      />
    </clipPath>
  );
}

/** A window whose next photograph fades in over the one before. */
function Pane({ src, eager }: { src: string; eager: boolean }) {
  const [[now, before], setPictures] = useState([src, ""]);
  if (src !== now) setPictures([src, now]);
  return (
    <>
      {[before, now].filter(Boolean).map((picture) => (
        <img
          key={picture}
          src={picture}
          alt=""
          decoding="async"
          {...(eager && { fetchPriority: "high" as const })}
          className={`absolute inset-0 h-full w-full object-cover ${
            before && picture === now ? "pane-in" : ""
          }`}
        />
      ))}
    </>
  );
}

/**
 * Many photographs at once, each whole in a diamond of the logo. One at a time
 * they make room for others, so that everybody is seen in turn.
 */
export function Mosaic({
  large,
  small,
  label,
  className = "",
}: {
  /** Photographs for the diamond in the middle. */
  large: readonly string[];
  /** Photographs for the others: more than there are diamonds. */
  small: readonly string[];
  /** What the photographs show together. */
  label: string;
  className?: string;
}) {
  const tr = useT();
  const id = "mosaic" + useId().replace(/\W/g, "");
  const { target, running } = useRunning<HTMLDivElement>();
  const [shown, setShown] = useState(() => {
    let next = 0;
    return mosaic.map((shape) => (isLarge(shape) ? large[0]! : small[next++]!));
  });
  const turn = useRef(0);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      turn.current++;
      // Neighbours never change one after the other, and the large one in the
      // middle changes once in every five turns.
      const turns = turn.current;
      const middle = turns % 5 === 0;
      const count = mosaic.length - 1;
      const at = middle
        ? 0
        : 1 + (((turns - Math.floor(turns / 5)) * 5) % count);
      setShown((pictures) => {
        const pool = middle ? large : small;
        const from = pool.indexOf(pictures[at]!);
        // The next one that is not on show already.
        const next = pool
          .map((_, i) => pool[(from + 1 + i) % pool.length]!)
          .find((picture) => !pictures.includes(picture));
        return next
          ? pictures.map((picture, i) => (i === at ? next : picture))
          : pictures;
      });
    }, HOLD);
    return () => clearInterval(timer);
  }, [running, large, small]);

  return (
    <div
      ref={target}
      role="img"
      aria-label={tr(label)}
      className={`relative ${className}`}
      style={{ aspectRatio: `${LATTICE.width} / ${LATTICE.height}` }}
    >
      <svg aria-hidden width="0" height="0" className="absolute">
        <WindowShape id={id + "large"} window={mosaic[0]!} />
        <WindowShape id={id + "small"} window={mosaic[1]!} />
      </svg>
      {mosaic.map((shape, i) => {
        const { left, top, width, height } = windowBox(shape);
        return (
          <div
            key={shape.join()}
            className="absolute overflow-hidden"
            style={{
              left: part(left, LATTICE.width),
              top: part(top, LATTICE.height),
              width: part(width, LATTICE.width),
              height: part(height, LATTICE.height),
              clipPath: `url(#${id}${isLarge(shape) ? "large" : "small"})`,
            }}
          >
            <Pane src={shown[i]!} eager={isLarge(shape)} />
          </div>
        );
      })}
    </div>
  );
}
