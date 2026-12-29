import { useEffect, useId, useRef } from "react";

import { LATTICE, latticePath, single, wide } from "@/lib/lattice";
import { useT } from "@/lib/i18n";
import { useRunning } from "@/lib/motion";

const OPEN = 1300;

const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/**
 * One photograph seen through the diamonds of the logo. It opens from single
 * diamonds into wide windows.
 */
export function Lattice({
  src,
  alt,
  position = "center",
  className = "",
}: {
  src: string;
  alt: string;
  /** Which part of the photograph stays in view, as in CSS. */
  position?: string;
  className?: string;
}) {
  const tr = useT();
  const id = "lattice" + useId().replace(/\W/g, "");
  const { target, running } = useRunning<HTMLDivElement>();
  const outline = useRef<SVGPathElement>(null);
  const opened = useRef(false);

  useEffect(() => {
    if (!running || opened.current) return;
    opened.current = true;
    const shape = outline.current;
    let frame = 0;
    const start = performance.now();
    const draw = (now: number) => {
      const t = Math.min(1, (now - start) / OPEN);
      shape?.setAttribute("d", latticePath(single, wide, ease(t)));
      if (t < 1) frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      // Stopped half way, it rests in the finished shape.
      shape?.setAttribute("d", latticePath(wide));
    };
  }, [running]);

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
            d={latticePath(wide)}
          />
        </clipPath>
      </svg>
      <img
        src={src}
        alt={tr(alt)}
        decoding="async"
        fetchPriority="high"
        style={{ objectPosition: position, clipPath: `url(#${id})` }}
        className="absolute inset-0 h-full w-full object-cover"
      />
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
