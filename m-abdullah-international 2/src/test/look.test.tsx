import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

import { PageClosing } from "@/components/site/blocks";
import { Headline } from "@/components/site/headline";
import { Lattice } from "@/components/site/lattice";
import {
  ChangingWord,
  CountryRibbon,
  CountUp,
  MotionButton,
} from "@/components/site/moving";
import { countries as list } from "@/lib/countries";
import { LocaleProvider } from "@/lib/i18n";
import { arrangements, latticePath, single } from "@/lib/lattice";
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

it("melts one arrangement of windows into the next and ends exactly on it", () => {
  const { portrait, group } = arrangements;
  expect(latticePath(portrait, group, 1)).toBe(latticePath(group));
  expect(latticePath(portrait, group, 0)).toBe(latticePath(portrait));
  // Joined diamonds are drawn once.
  const windows = (path: string) => path.split("Z").length - 1;
  expect(windows(latticePath(single))).toBe(18);
  expect(windows(latticePath(portrait))).toBe(13);
});

it("shows the whole picture and the whole word where motion is not wanted", () => {
  calm();
  vi.useFakeTimers();
  const { container } = render(
    <>
      <Lattice
        pictures={[
          { src: "/a.jpg", alt: "First" },
          { src: "/b.jpg", alt: "Second", arrangement: "group" },
        ]}
      />
      <ChangingWord words={["Work", "Weld"]} />
      <CountUp value={36} />
      <MotionButton />
    </>,
  );
  vi.advanceTimersByTime(20_000);
  expect(container.querySelectorAll("img")).toHaveLength(1);
  expect(screen.getByAltText("First")).toHaveClass("opacity-100");
  expect(container.querySelector("path")).toHaveAttribute(
    "d",
    latticePath(arrangements.portrait),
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
