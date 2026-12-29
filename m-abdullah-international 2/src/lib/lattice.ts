/**
 * The window shape of the website: the diamond in the middle of the company's
 * logo, repeated on the slant of the letter M. Neighbouring diamonds can join
 * into one larger window, and one arrangement can melt into the next.
 *
 * A window is a rectangle on the slanted grid: [from, to] along each arm.
 */
export type Window = readonly [number, number, number, number];

const ARM = { x: 76, y: 96 };
const GAP = 0.066;
const POINT = 40;
const SIDE = 30;

export const LATTICE = { width: 608, height: 524 };
const ORIGIN = { x: LATTICE.width / 2, y: -122 };

/** The diamonds that make up the shape. */
const cells: readonly (readonly [number, number])[] = [
  [2, -1],
  [1, 0],
  [2, 0],
  [3, 0],
  [0, 1],
  [1, 1],
  [2, 1],
  [3, 1],
  [4, 1],
  [-1, 2],
  [0, 2],
  [1, 2],
  [2, 2],
  [3, 2],
  [0, 3],
  [1, 3],
  [2, 3],
  [1, 4],
];

/** Every diamond on its own. What a picture opens from. */
export const single: readonly Window[] = cells.map(([u, v]) => [
  u,
  u + 1,
  v,
  v + 1,
]);

const arrange = (windows: readonly Window[]): readonly Window[] =>
  cells.map(
    ([u, v], i) =>
      windows.find(([a, b, c, d]) => u >= a && u < b && v >= c && v < d) ??
      single[i]!,
  );

/** Two wide arms around the middle, for one photograph. */
export const wide = arrange([
  [0, 4, 1, 3],
  [1, 3, 0, 1],
  [1, 3, 3, 4],
]);

/** One large diamond among small ones, each for a photograph of its own. */
export const mosaic: readonly Window[] = [
  [1, 3, 1, 3],
  ...single.filter(([u, , v]) => !(u >= 1 && u < 3 && v >= 1 && v < 3)),
];

const corner = (u: number, v: number) =>
  [
    ORIGIN.x + (u - v) * ARM.x,
    ORIGIN.y + (u + v) * ARM.y,
  ] as const satisfies readonly [number, number];

function outline([a, b, c, d]: Window) {
  const points = [
    corner(a + GAP, c + GAP),
    corner(b - GAP, c + GAP),
    corner(b - GAP, d - GAP),
    corner(a + GAP, d - GAP),
  ];
  const towards = (
    from: readonly [number, number],
    to: readonly [number, number],
    radius: number,
  ) => {
    const length = Math.hypot(to[0] - from[0], to[1] - from[1]);
    const part = Math.min(radius / length, 0.46);
    return `${(from[0] + (to[0] - from[0]) * part).toFixed(1)} ${(from[1] + (to[1] - from[1]) * part).toFixed(1)}`;
  };
  return (
    points
      .map((point, i) => {
        const radius = i % 2 ? SIDE : POINT;
        const before = points[(i + 3) % 4]!;
        const after = points[(i + 1) % 4]!;
        return `${i ? "L" : "M"}${towards(point, before, radius)}Q${point[0].toFixed(1)} ${point[1].toFixed(1)} ${towards(point, after, radius)}`;
      })
      .join("") + "Z"
  );
}

/** The outline at any moment between two arrangements. */
export function latticePath(
  from: readonly Window[],
  to: readonly Window[] = from,
  progress = 1,
) {
  const seen = new Set<string>();
  for (const [i, start] of from.entries()) {
    const end = to[i]!;
    seen.add(
      outline(
        start.map((value, side) => {
          const target = end[side]!;
          return value + (target - value) * progress;
        }) as unknown as Window,
      ),
    );
  }
  return [...seen].join("");
}

/** Where a window stands in the shape, as parts of its width and height. */
export function windowBox([a, b, c, d]: Window) {
  const [left] = corner(a + GAP, d - GAP);
  const [right] = corner(b - GAP, c + GAP);
  const [, top] = corner(a + GAP, c + GAP);
  const [, bottom] = corner(b - GAP, d - GAP);
  return { left, top, width: right - left, height: bottom - top };
}
