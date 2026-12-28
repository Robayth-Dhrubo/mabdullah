import { useEffect, useRef } from "react";

import logoUrl from "@/assets/mabdullah-logo.png";
import { useRunning } from "@/lib/motion";

const COLOURS = ["#42af4d", "#2f9e6c", "#0b7f74", "#3fbfcc", "#8fdcc4"];
const SIZE = 440;
const STEP = 13;

type Particle = {
  x: number;
  y: number;
  homeX: number;
  homeY: number;
  size: number;
  colour: string;
  delay: number;
};

/** Where the mark is, read from the logo itself. */
async function particles(): Promise<Particle[]> {
  const image = new Image();
  image.src = logoUrl;
  await image.decode();
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = SIZE;
  const context = canvas.getContext("2d", { willReadFrequently: true })!;
  context.drawImage(image, 0, 0, SIZE, SIZE);
  const { data } = context.getImageData(0, 0, SIZE, SIZE);
  const found: Particle[] = [];
  for (let row = 0, y = STEP; y < SIZE - STEP; y += STEP / 2, row++)
    for (let x = STEP + (row % 2 ? STEP / 2 : 0); x < SIZE - STEP; x += STEP) {
      const i = (Math.round(y) * SIZE + Math.round(x)) * 4;
      // The mark is white on green, and only the mark is wanted.
      if (data[i + 3]! < 200 || data[i]! < 190) continue;
      const turn = Math.random() * Math.PI * 2;
      const far = 260 + Math.random() * 420;
      found.push({
        x: SIZE / 2 + Math.cos(turn) * far * 1.7,
        y: SIZE / 2 + Math.sin(turn) * far * 0.7,
        homeX: x,
        homeY: y,
        size: 3.4 + Math.random() * 1.8,
        colour: COLOURS[Math.floor((x / SIZE) * 4 + Math.random())]!,
        delay: Math.random() * 500,
      });
    }
  return found;
}

/**
 * The company's mark, coming together from small diamonds. They make way for
 * the pointer and return. For less motion it is simply the finished mark.
 */
export function LogoParticles() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const { target, running } = useRunning<HTMLDivElement>();
  const cloud = useRef<Particle[] | null>(null);

  useEffect(() => {
    const board = canvas.current;
    const context = board?.getContext?.("2d");
    if (!board || !context) return;
    let frame = 0;
    let stopped = false;
    const pointer = { x: -9999, y: -9999 };
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    const place = () => {
      board.width = board.clientWidth * ratio;
      board.height = board.clientHeight * ratio;
    };
    const draw = (all: Particle[]) => {
      const scale = (board.height / SIZE) * 0.9;
      const left = (board.width - SIZE * scale) / 2;
      const top = (board.height - SIZE * scale) / 2;
      context.clearRect(0, 0, board.width, board.height);
      for (const p of all) {
        const x = left + p.x * scale;
        const y = top + p.y * scale;
        const wide = p.size * scale * 0.8;
        const high = p.size * scale * 1.1;
        context.fillStyle = p.colour;
        context.beginPath();
        context.moveTo(x, y - high);
        context.lineTo(x + wide, y);
        context.lineTo(x, y + high);
        context.lineTo(x - wide, y);
        context.fill();
      }
      return { scale, left, top };
    };
    const move = (event: PointerEvent) => {
      const box = board.getBoundingClientRect();
      pointer.x = (event.clientX - box.left) * ratio;
      pointer.y = (event.clientY - box.top) * ratio;
    };
    const leave = () => {
      pointer.x = pointer.y = -9999;
    };
    place();
    void (async () => {
      cloud.current ??= await particles().catch(() => []);
      if (stopped) return;
      const all = cloud.current;
      if (!running) {
        for (const p of all) [p.x, p.y] = [p.homeX, p.homeY];
        draw(all);
        return;
      }
      const start = performance.now();
      let view = draw(all);
      const step = (now: number) => {
        const px = (pointer.x - view.left) / view.scale;
        const py = (pointer.y - view.top) / view.scale;
        for (const p of all) {
          if (now - start < p.delay) continue;
          let goalX = p.homeX;
          let goalY = p.homeY;
          const awayX = p.homeX - px;
          const awayY = p.homeY - py;
          const away = Math.hypot(awayX, awayY);
          if (away < 70) {
            goalX += (awayX / (away || 1)) * (70 - away);
            goalY += (awayY / (away || 1)) * (70 - away);
          }
          p.x += (goalX - p.x) * 0.055;
          p.y += (goalY - p.y) * 0.055;
        }
        view = draw(all);
        frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    })();
    const resize = () => {
      place();
      if (cloud.current) draw(cloud.current);
    };
    window.addEventListener("resize", resize);
    board.addEventListener("pointermove", move);
    board.addEventListener("pointerleave", leave);
    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      board.removeEventListener("pointermove", move);
      board.removeEventListener("pointerleave", leave);
    };
  }, [running]);

  return (
    <div ref={target} aria-hidden className="mx-auto w-full max-w-5xl">
      <canvas ref={canvas} className="block h-64 w-full sm:h-80 lg:h-96" />
    </div>
  );
}
