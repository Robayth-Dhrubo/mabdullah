import type { PictureBox } from "./domain";

export type Colours = { background: string; text: string };
type Rgb = [number, number, number];

function luminance([r, g, b]: Rgb) {
  const [x, y, z] = [r, g, b].map((value) => {
    const c = value / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  }) as Rgb;
  return 0.2126 * x + 0.7152 * y + 0.0722 * z;
}
export function contrast(a: Rgb, b: Rgb) {
  const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (high! + 0.05) / (low! + 0.05);
}

/**
 * The background of a line is its commonest colour, and its lettering is
 * whatever stands out most against that. Unreadable pairs become black or white.
 */
export function coloursOf(pixels: Uint8ClampedArray): Colours {
  const groups = new Map<number, { count: number; sum: Rgb }>();
  for (let i = 0; i < pixels.length; i += 4) {
    const [r, g, b] = [pixels[i]!, pixels[i + 1]!, pixels[i + 2]!];
    const key = ((r >> 5) << 6) | ((g >> 5) << 3) | (b >> 5);
    const group = groups.get(key) ?? { count: 0, sum: [0, 0, 0] as Rgb };
    group.count++;
    group.sum[0] += r;
    group.sum[1] += g;
    group.sum[2] += b;
    groups.set(key, group);
  }
  const total = pixels.length / 4;
  const shades = [...groups.values()]
    .sort((a, b) => b.count - a.count)
    .map(({ count, sum }) => ({
      share: count / total,
      rgb: sum.map((value) => Math.round(value / count)) as Rgb,
    }));
  const background = shades[0]?.rgb ?? [255, 255, 255];
  const lettering = shades
    .filter((shade) => shade.share > 0.02)
    .map((shade) => shade.rgb)
    .sort((a, b) => contrast(b, background) - contrast(a, background))[0];
  const black: Rgb = [11, 28, 38];
  const white: Rgb = [255, 255, 255];
  const text =
    lettering && contrast(lettering, background) >= 4.5
      ? lettering
      : contrast(white, background) > contrast(black, background)
        ? white
        : black;
  return {
    background: `rgb(${background.join(" ")})`,
    text: `rgb(${text.join(" ")})`,
  };
}

/** Reads the colours around each line, so its translation blends in. */
export async function pictureColours(src: string, boxes: PictureBox[]) {
  // A second copy: asking the visible picture for its pixels would stop it from
  // loading at all on hosts that do not allow it.
  const image = new Image();
  image.crossOrigin = "anonymous";
  image.src = src;
  await image.decode();
  const scale = Math.min(1, 1000 / image.naturalWidth);
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
  canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
  const context = canvas.getContext("2d", { willReadFrequently: true })!;
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  return boxes.map(([top, left, bottom, right]) =>
    coloursOf(
      context.getImageData(
        Math.floor((left / 1000) * canvas.width),
        Math.floor((top / 1000) * canvas.height),
        Math.max(1, Math.ceil(((right - left) / 1000) * canvas.width)),
        Math.max(1, Math.ceil(((bottom - top) / 1000) * canvas.height)),
      ).data,
    ),
  );
}
