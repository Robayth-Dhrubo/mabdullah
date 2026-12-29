import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

import { PageClosing } from "@/components/site/blocks";
import { Headline } from "@/components/site/headline";
import { Lattice } from "@/components/site/lattice";
import { Mosaic } from "@/components/site/mosaic";
import {
  ChangingWord,
  CountryRibbon,
  CountUp,
  MotionButton,
} from "@/components/site/moving";
import { ScrollCue } from "@/components/site/scroll-cue";
import { countries as list } from "@/lib/countries";
import { LocaleProvider } from "@/lib/i18n";
import { latticePath, mosaic, single, wide, windowBox } from "@/lib/lattice";
import { setMotion } from "@/lib/motion";
import { slugify } from "@/lib/utils";
import { baseCopy } from "@/server/translate";

const countries = list.map(({ name }) => ({ name, slug: slugify(name) }));

vi.mock("@/components/site/flag", () => ({ Flag: () => null }));

afterEach(() => {
  cleanup();
  setMotion(true);
  vi.useRealTimers();
  vi.restoreAllMocks();
});

const calm = () =>
  vi.spyOn(window, "matchMedia").mockImplementation(
    (query) =>
      ({
        matches: query.includes("reduce"),
        addEventListener: () => {},
        removeEventListener: () => {},
      }) as unknown as MediaQueryList,
  );

it("puts a headline together from parts only in languages somebody has checked", () => {
  const page = (locale: "en" | "bn" | "fr", dictionary = baseCopy(locale)) =>
    render(
      <LocaleProvider locale={locale} dictionary={dictionary}>
        <h1>
          <Headline
            title="Before you pay anyone,"
            accent="check three things."
          />
        </h1>
      </LocaleProvider>,
    ).container;
  expect(page("en")).toHaveTextContent(
    "Before you pay anyone, check three things.",
  );
  expect(page("bn")).toHaveTextContent(
    "কাউকে টাকা দেওয়ার আগে তিনটি বিষয় যাচাই করুন।",
  );
  expect(
    page("fr", {
      "Before you pay anyone, check three things.": "Trois vérifications.",
    }),
  ).toHaveTextContent(/^Trois vérifications\.$/);
});

it("gives every new line of the design in Bangla and in Arabic", () => {
  const bn = baseCopy("bn");
  const ar = baseCopy("ar");
  for (const line of [
    "{word} abroad,",
    "Weld",
    "Behind every worker,",
    "a family is waiting.",
    "to {count} target countries.",
    "Pause animations",
    "you can check.",
    "Put it in writing.",
  ]) {
    expect(bn[line], line).toMatch(/[\u0980-\u09ff]/);
    expect(ar[line], line).toMatch(/[\u0600-\u06ff]/);
  }
  expect(bn["{word} abroad,"]).toContain("{word}");
  expect(ar["to {count} target countries."]).toContain("{count}");
});

it("opens single diamonds into wide windows and ends exactly on them", () => {
  expect(latticePath(single, wide, 1)).toBe(latticePath(wide));
  expect(latticePath(single, wide, 0)).toBe(latticePath(single));
  // Joined diamonds are drawn once.
  const windows = (path: string) => path.split("Z").length - 1;
  expect(windows(latticePath(single))).toBe(18);
  expect(windows(latticePath(wide))).toBe(9);
  expect(windows(latticePath(mosaic))).toBe(15);
  // All the small ones are cut with the same outline.
  const sizes = mosaic.slice(1).map((window) => {
    const { width, height } = windowBox(window);
    return `${width.toFixed(2)} ${height.toFixed(2)}`;
  });
  expect(new Set(sizes).size).toBe(1);
});

it("shows many photographs at once and changes a few at a time", () => {
  const large = ["/a.jpg", "/b.jpg"];
  const small = Array.from({ length: 17 }, (_, i) => `/${i}.jpg`);
  vi.useFakeTimers();
  vi.spyOn(window, "matchMedia").mockReturnValue({
    matches: false,
    addEventListener: () => {},
    removeEventListener: () => {},
  } as unknown as MediaQueryList);
  vi.stubGlobal("IntersectionObserver", undefined);
  const { container } = render(
    <Mosaic large={large} small={small} label="Training" />,
  );
  const shown = () =>
    [...container.querySelectorAll("div[style*=clip-path]")].map((pane) =>
      [...pane.querySelectorAll("img")].at(-1)!.getAttribute("src"),
    );
  const seen = new Set(shown());
  let before = shown();
  expect(before).toHaveLength(15);
  for (let turn = 0; turn < 60; turn++) {
    act(() => void vi.advanceTimersByTime(900));
    const now = shown();
    expect(now.filter((src, i) => src !== before[i])).toHaveLength(
      turn % 3 === 2 ? 3 : 2,
    );
    expect(new Set(now).size).toBe(15);
    now.forEach((src) => seen.add(src));
    before = now;
  }
  // Everybody is seen in turn.
  expect(seen.size).toBe(large.length + small.length);
  vi.unstubAllGlobals();
});

it("shows the whole picture and the whole word where motion is not wanted", () => {
  calm();
  vi.useFakeTimers();
  const { container } = render(
    <>
      <Lattice src="/a.jpg" alt="First" />
      <ChangingWord words={["Work", "Weld"]} />
      <CountUp value={36} />
      <MotionButton />
    </>,
  );
  vi.advanceTimersByTime(20_000);
  expect(screen.getByAltText("First")).toBeInTheDocument();
  expect(container.querySelector("path")).toHaveAttribute(
    "d",
    latticePath(wide),
  );
  expect(container.querySelector(".changing")).toHaveTextContent("Work");
  expect(container).toHaveTextContent("36");
  // Nothing moves, so there is nothing to stop.
  expect(screen.queryByRole("button")).toBeNull();
});

it("keeps joined letters together while a word changes", () => {
  const letters = (words: string[]) =>
    render(<ChangingWord words={words} />).container.querySelectorAll(
      ".changing > span > span",
    ).length;
  expect(letters(["Weld"])).toBe(4);
  expect(letters(["ওয়েল্ডিং করুন"])).toBe(1);
  expect(letters(["اعمل"])).toBe(1);
});

it("lets a visitor stop everything that moves, and remembers it", () => {
  const { container } = render(
    <>
      <MotionButton />
      <CountryRibbon countries={countries} />
    </>,
  );
  const ribbon = container.querySelector(".ribbon")!;
  expect(ribbon).toHaveAttribute("data-running", "true");
  fireEvent.click(screen.getByRole("button", { name: "Pause animations" }));
  expect(ribbon).toHaveAttribute("data-running", "false");
  expect(document.documentElement.dataset["motion"]).toBe("off");
  expect(localStorage.getItem("motion")).toBe("off");
  fireEvent.click(screen.getByRole("button", { name: "Play animations" }));
  expect(ribbon).toHaveAttribute("data-running", "true");
  expect(localStorage.getItem("motion")).toBeNull();
});

it("passes the target countries by in the company's order, read out once", () => {
  const { container } = render(<CountryRibbon countries={countries} />);
  const [first, copy] = container.querySelectorAll("ul");
  const names = [...first!.querySelectorAll("a")].map((a) => a.textContent);
  expect(names).toEqual(countries.map(({ name }) => name));
  expect(copy).toHaveAttribute("aria-hidden", "true");
  expect(copy!.querySelectorAll('a:not([tabindex="-1"])')).toHaveLength(0);
});

it("closes a page with one main button", () => {
  render(
    <PageClosing
      title="Start"
      accent="where they started."
      actions={[
        { label: "Browse job circulars", href: "/jobs" },
        null,
        { label: "Submit your CV", href: "/apply" },
      ]}
    />,
  );
  const [first, second] = screen.getAllByRole("link");
  expect(first).toHaveClass("bg-pill");
  expect(second).not.toHaveClass("bg-pill");
});

it("says that there is more below until somebody scrolls", () => {
  render(<ScrollCue to="about" />);
  const cue = screen.getByRole("link", { name: "Scroll to the next section" });
  expect(cue).toHaveAttribute("href", "#about");
  expect(cue).toHaveTextContent("Scroll");
  const place = cue.parentElement!;
  expect(place).toHaveAttribute("data-begun", "false");
  vi.stubGlobal("scrollY", 200);
  fireEvent.scroll(window);
  expect(place).toHaveAttribute("data-begun", "true");
  vi.unstubAllGlobals();
});
