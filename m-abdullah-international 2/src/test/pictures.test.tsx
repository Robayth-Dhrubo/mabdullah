import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { Poster } from "@/components/site/poster";
import { LocaleProvider } from "@/lib/i18n";
import { coloursOf } from "@/lib/picture-colours";
import {
  isBox,
  picturePlaces,
  pictureWords,
  readPicture,
} from "@/server/pictures";

function answer(lines: { text: string; box: number[] }[]) {
  vi.stubGlobal("fetch", async () =>
    Response.json({
      choices: [{ message: { content: JSON.stringify({ lines }) } }],
    }),
  );
}

beforeEach(() => {
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe() {}
      disconnect() {}
    },
  );
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("words in pictures", () => {
  it("keeps every line together with its place", async () => {
    const url = "https://x.example/one.png";
    answer([
      { text: "Welders needed\nin Romania", box: [100, 200, 160, 800] },
      { text: "  ", box: [170, 200, 180, 800] },
      { text: "EUR 900", box: [200, 200, 260, 800] },
    ]);
    await readPicture(url, "token");
    expect((await pictureWords()).get(url)).toBe(
      "Welders needed in Romania\nEUR 900",
    );
    expect((await picturePlaces()).get(url)).toEqual([
      [100, 200, 160, 800],
      [200, 200, 260, 800],
    ]);
  });

  it("keeps the words but no places when one place is impossible", async () => {
    const url = "https://x.example/two.png";
    answer([
      { text: "Welders", box: [100, 200, 160, 800] },
      { text: "EUR 900", box: [400, 200, 300, 1800] },
    ]);
    await readPicture(url, "token");
    expect((await pictureWords()).get(url)).toBe("Welders\nEUR 900");
    expect((await picturePlaces()).has(url)).toBe(false);
    expect(isBox([0, 0, 1000, 1000])).toBe(true);
    expect(isBox("0,0,10,10")).toBe(false);
  });

  const words = "Welders needed\nM Abdullah International";
  const show = (boxes?: [number, number, number, number][]) =>
    render(
      <LocaleProvider
        locale="ja"
        dictionary={{ "Welders needed": "溶接工募集", Poster: "ポスター" }}
      >
        <Poster
          url="https://x.example/p.png"
          words={words}
          boxes={boxes}
          label="Poster"
        />
      </LocaleProvider>,
    );

  it("puts a translation on the picture and leaves a name alone", () => {
    show([
      [100, 100, 200, 900],
      [300, 100, 400, 900],
    ]);
    const label = screen.getByText("溶接工募集").parentElement!;
    expect(label.style.top).toBe("10%");
    expect(label.style.width).toBe("80%");
    expect(label.style.textAlign).toBe("center");
    expect(screen.queryByText("M Abdullah International")).toBeNull();
    // The picture opens as the office issued it.
    expect(screen.getByAltText("ポスター").closest("a")).toHaveAttribute(
      "href",
      "https://x.example/p.png",
    );
  });

  it("lists the words under a picture when their places are unknown", () => {
    show();
    expect(
      screen.getByText(/溶接工募集\s+M Abdullah International/),
    ).toBeInTheDocument();
  });

  it("takes the colours of the poster and never an unreadable pair", () => {
    const paint = (...runs: [number, number[]][]) =>
      new Uint8ClampedArray(
        runs.flatMap(([n, rgb]) =>
          Array(n)
            .fill([...rgb, 255])
            .flat(),
        ),
      );
    expect(coloursOf(paint([80, [15, 61, 46]], [20, [255, 255, 255]]))).toEqual(
      { background: "rgb(15 61 46)", text: "rgb(255 255 255)" },
    );
    expect(
      coloursOf(paint([80, [250, 240, 100]], [20, [240, 200, 90]])).text,
    ).toBe("rgb(11 28 38)");
  });
});
