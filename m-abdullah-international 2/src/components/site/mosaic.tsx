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

/** How long the pictures stay before some of them make room for others. */
const HOLD = 900;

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

/** A window whose next photograph, once it is here, fades in over the last. */
function Pane({ src, eager }: { src: string; eager: boolean }) {
  const [{ now, before, ready }, setPictures] = useState({
    now: src,
    before: "",
    ready: true,
  });
  if (src !== now)
    setPictures({ now: src, before: ready ? now : before, ready: false });
  return (
    <>
      {[before, now].filter(Boolean).map((picture) => (
        <img
          key={picture}
          src={picture}
          alt=""
          decoding="async"
          {...(eager && { fetchPriority: "high" as const })}
          onLoad={() =>
            picture === now &&
            setPictures((pictures) => ({ ...pictures, ready: true }))
          }
          className={`absolute inset-0 h-full w-full object-cover ${
            before && picture === now ? (ready ? "pane-in" : "opacity-0") : ""
          }`}
        />
      ))}
    </>
  );
}

/**
 * Many photographs at once, each whole in a diamond of the logo. A few at a
 * time they make room for others, so that everybody is seen in turn.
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
      const turns = ++turn.current;
      const count = mosaic.length - 1;
      // Two small ones on opposite sides, and every third turn the large one.
      const places = [1 + ((turns * 5) % count), 1 + ((turns * 5 + 7) % count)];
      if (turns % 3 === 0) places.push(0);
      setShown((pictures) => {
        const shownNext = [...pictures];
        for (const at of places) {
          const pool = at ? small : large;
          const from = pool.indexOf(shownNext[at]!);
          // The next one that is not on show already.
          const next = pool
            .map((_, i) => pool[(from + 1 + i) % pool.length]!)
            .find((picture) => !shownNext.includes(picture));
          if (next) shownNext[at] = next;
        }
        return shownNext;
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
