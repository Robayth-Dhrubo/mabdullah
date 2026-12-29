import { useEffect, useId, useRef, useState } from "react";

import {
  type Arrangement,
  arrangements,
  LATTICE,
  latticePath,
  single,
  type Window,
} from "@/lib/lattice";
import { useT } from "@/lib/i18n";
import { useRunning } from "@/lib/motion";

export type LatticePicture = {
  src: string;
  alt: string;
  arrangement?: Arrangement;
  /** Which part of the photograph stays in view, as in CSS. */
  position?: string;
};

const HOLD = 5200;
const MELT = 1300;

const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/**
 * Photographs seen through the diamonds of the logo. Alone, a picture opens
 * from single diamonds into its arrangement. With more than one, each picture
 * and its windows melt into the next.
 */
export function Lattice({
  pictures,
  className = "",
  priority = false,
}: {
  pictures: readonly LatticePicture[];
  className?: string;
  /** On the first screen, so it is loaded before anything else. */
  priority?: boolean;
}) {
  const tr = useT();
  const id = "lattice" + useId().replace(/\W/g, "");
  const { target, running } = useRunning<HTMLDivElement>();
  const outline = useRef<SVGPathElement>(null);
  const shape = useRef<readonly Window[] | null>(null);
  const [[at, last], setAt] = useState([0, 0]);
  // The others are fetched once the first has been seen.
  const [others, setOthers] = useState(false);
  const goal = arrangements[pictures[at]!.arrangement ?? "portrait"];
  const first = arrangements[pictures[0]!.arrangement ?? "portrait"];

  useEffect(() => {
    if (!running) {
      // Stopped half way, it rests in the finished shape.
      if (shape.current && shape.current !== goal) {
        outline.current?.setAttribute("d", latticePath(goal));
        shape.current = goal;
      }
      return;
    }
    const from = shape.current ?? single;
    shape.current = goal;
    let frame = 0;
    if (from !== goal) {
      const start = performance.now();
      const draw = (now: number) => {
        const t = Math.min(1, (now - start) / MELT);
        outline.current?.setAttribute("d", latticePath(from, goal, ease(t)));
        if (t < 1) frame = requestAnimationFrame(draw);
      };
      frame = requestAnimationFrame(draw);
    }
    const next =
      pictures.length > 1
        ? window.setTimeout(() => {
            setOthers(true);
            setAt([(at + 1) % pictures.length, at]);
          }, HOLD)
        : 0;
    const ready = window.setTimeout(() => setOthers(true), 1500);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(next);
      clearTimeout(ready);
    };
  }, [running, goal, at, pictures.length]);

  return (
    <div
      ref={target}
      className={`relative ${className}`}
      style={{ aspectRatio: `${LATTICE.width} / ${LATTICE.height}` }}
    >
      <svg aria-hidden width="0" height="0" className="absolute">
        <clipPath id={id} clipPathUnits="objectBoundingBox">
          <path
            ref={outline}
            transform={`scale(${1 / LATTICE.width} ${1 / LATTICE.height})`}
            d={latticePath(first)}
          />
        </clipPath>
      </svg>
      <div className="absolute inset-0" style={{ clipPath: `url(#${id})` }}>
        {pictures.map((picture, i) =>
          i === 0 || others ? (
            <img
              key={picture.src}
              src={picture.src}
              alt={i === at ? tr(picture.alt) : ""}
              aria-hidden={i !== at || undefined}
              decoding="async"
              {...(priority && i === 0
                ? { fetchPriority: "high" as const }
                : { loading: "lazy" as const })}
              style={{ objectPosition: picture.position ?? "center" }}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1300ms] motion-reduce:transition-none ${
                // The one before stays whole underneath, so nothing shines
                // through while the next one appears.
                i === at
                  ? "z-20 opacity-100"
                  : i === last
                    ? "z-10 opacity-100"
                    : "opacity-0"
              }`}
            />
          ) : null,
        )}
      </div>
    </div>
  );
}

/** One photograph in one diamond, with two small ones resting against it. */
export function Diamond({
  src,
  alt,
  position = "center",
  accents = 0,
  className = "",
}: {
  src: string;
  alt: string;
  position?: string;
  /** Which of three ways the small diamonds are placed. */
  accents?: 0 | 1 | 2;
  className?: string;
}) {
  const tr = useT();
  return (
    <div className={`diamond diamond-${accents} ${className}`}>
      <img
        src={src}
        alt={tr(alt)}
        loading="lazy"
        decoding="async"
        style={{ objectPosition: position }}
      />
      <i aria-hidden />
      <i aria-hidden />
    </div>
  );
}

/** The one outline every single diamond is cut with. Drawn once per page. */
export function DiamondShape() {
  return (
    <svg aria-hidden width="0" height="0" className="absolute">
      <clipPath id="diamond" clipPathUnits="objectBoundingBox">
        <path d="M.36 .13Q.5-.045 .64 .13L.905 .4Q1 .5 .905 .6L.64 .87Q.5 1.045 .36 .87L.095 .6Q0 .5 .095 .4Z" />
      </clipPath>
    </svg>
  );
}
