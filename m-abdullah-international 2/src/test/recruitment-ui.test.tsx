import type { ReactNode } from "react";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { LocaleProvider, locales, localePath } from "@/lib/i18n";
import { jobs } from "@/lib/jobs";
import { usePageData } from "@/lib/page-data";
import { MemoryRepository } from "@/server/repository-memory";
import { baseCopy } from "@/server/translate";
import { CountriesPage } from "@/routes/countries";
import { Index } from "@/routes/index";
import { JobsPage } from "@/routes/jobs.index";
import { JobDetailPage } from "@/routes/jobs.$slug";

vi.mock("@tanstack/react-router", async (original) => ({
  ...(await original<typeof import("@tanstack/react-router")>()),
  useRouterState: () => "/",
  Link: ({
    to,
    params,
    children,
  }: {
    to: string;
    params?: { slug: string };
    children: ReactNode;
  }) => <a href={params ? to.replace("$slug", params.slug) : to}>{children}</a>,
}));
vi.mock("@/lib/page-data", () => ({ usePageData: vi.fn() }));
const settings = vi.hoisted(() => ({
  demo: true,
  destinations: [] as unknown[],
}));
vi.mock("@/lib/use-settings", () => ({
  useSiteSettings: () => settings,
  whatsappLink: () => null,
}));

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

it.each(locales)(
  "shows the %s map, localized job links and recruitment steps",
  async (locale) => {
    settings.destinations =
      await new MemoryRepository().adminListDestinations();
    vi.mocked(usePageData).mockReturnValue({
      jobs: jobs.slice(0, 2),
      sample: true,
      notices: [],
    });
    const dictionary = baseCopy(locale);
    render(
      <LocaleProvider locale={locale} dictionary={dictionary}>
        <Index />
      </LocaleProvider>,
    );
    const main = screen.getByRole("main");
    const t = (key: string) => dictionary[key] || key;
    expect(within(main).getByRole("heading", { level: 1 })).toHaveTextContent(
      t("the verified way."),
    );
    const map = within(main).getByRole("group", {
      name: t("Map of recruitment routes from Dhaka to each destination"),
    });
    expect(map.querySelectorAll("a[href]")).toHaveLength(15);
    const routes = map.closest(".route-map")!;
    expect(routes).toHaveAttribute("data-running", "true");
    fireEvent.click(
      within(main).getByRole("button", { name: t("Pause route animation") }),
    );
    expect(routes).toHaveAttribute("data-running", "false");
    fireEvent.click(
      within(main).getByRole("button", { name: t("Play route animation") }),
    );
    expect(routes).toHaveAttribute("data-running", "true");
    expect(map.querySelector('a[href$="saudi-arabia"]')).toHaveAttribute(
      "href",
      localePath("/countries/saudi-arabia", locale),
    );
    expect(main.querySelectorAll("#process article")).toHaveLength(7);
    expect(main.querySelector('a[href*="related-businesses"]')).toBeNull();
    expect(main.querySelector('a[href$="/request-manpower"]')).toHaveAttribute(
      "href",
      localePath("/request-manpower", locale),
    );
    expect(main.querySelector('a[href$="/jobs"]')).toHaveTextContent(
      t("Browse job circulars"),
    );
    expect(main.querySelector('a[href$="/status"]')).toHaveAttribute(
      "href",
      localePath("/status", locale),
    );
    const list = main.querySelector("#destination-postings")!;
    expect(list.querySelectorAll("h4")).toHaveLength(15);
    expect(list.querySelector("a")).toHaveAttribute(
      "href",
      localePath("/jobs/" + jobs[0]!.slug, locale),
    );
    const filters = within(main).getByRole("group", {
      name: t("Filter by region"),
    });
    const europe = within(filters).getByText(t("Europe"));
    fireEvent.click(europe);
    expect(europe).toHaveAttribute("aria-pressed", "true");
    expect(list.querySelectorAll("h4")).toHaveLength(5);
    expect(list.querySelector('a[href$="/italy"]')).toHaveAttribute(
      "href",
      localePath("/countries/italy", locale),
    );
    expect(list.querySelector('a[href$="/qatar"]')).toBeNull();
    fireEvent.click(within(filters).getByText(t("All destinations")));
    expect(list.querySelectorAll("h4")).toHaveLength(15);
    expect(main).not.toHaveTextContent(/target market/i);
    expect(main.querySelector('a[href$="/apply"]')).toHaveTextContent(
      t("Try the application demo"),
    );
    expect(screen.getAllByText(/RL No-2205/)).toHaveLength(1);
    const toggle = screen.getByRole("button", {
      name: dictionary["Company"] || "Company",
    });
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    const group = document.getElementById(
      toggle.getAttribute("aria-controls")!,
    )!;
    expect(
      group.querySelector('a[href$="related-businesses"]'),
    ).toHaveAttribute("href", localePath("/related-businesses", locale));
  },
);

it("sends each staggered arrow from Dhaka along its track to its own linked marker", async () => {
  settings.destinations = await new MemoryRepository().adminListDestinations();
  vi.mocked(usePageData).mockReturnValue({
    jobs: [],
    sample: false,
    notices: [],
  });
  render(<Index />);
  const map = screen.getByRole("group", {
    name: "Map of recruitment routes from Dhaka to each destination",
  });
  const origin = map.querySelector(".route-pulse")!;
  const flows = map.querySelectorAll<SVGGElement>(".route-flow");
  expect(flows).toHaveLength(15);
  expect(
    new Set([...flows].map((flow) => flow.style.getPropertyValue("--phase")))
      .size,
  ).toBe(15);
  for (const flow of flows) {
    const id = flow.querySelector(".route-trail use")!.getAttribute("href")!;
    const curve = map.querySelector(id)!.getAttribute("d")!;
    const slug = id.slice("#arc-".length);
    const marker = map.querySelector(
      'a[href="/countries/' + slug + '"] circle',
    )!;
    const x = marker.getAttribute("cx");
    const y = marker.getAttribute("cy");
    expect(
      curve.startsWith(
        "M" +
          origin.getAttribute("cx") +
          " " +
          origin.getAttribute("cy") +
          " Q",
      ),
    ).toBe(true);
    expect(curve.endsWith(" " + x + " " + y)).toBe(true);
    expect(
      flow.querySelector<SVGGElement>(".route-arrow")!.style.offsetPath,
    ).toContain(curve);
    expect(flow.querySelector(".route-arrival")).toHaveAttribute("cx", x);
    expect(flow.querySelector(".route-arrival")).toHaveAttribute("cy", y);
  }
});

it("keeps closed jobs in the archive and clears combined search filters", () => {
  vi.mocked(usePageData).mockReturnValue({ jobs, sample: true });
  render(<JobsPage />);
  expect(screen.queryByRole("option", { name: "Qatar" })).toBeNull();
  expect(screen.queryByRole("option", { name: "Hospitality" })).toBeNull();
  expect(screen.getByText(jobs[2]!.title)).toBeInTheDocument();
  const country = screen.getByRole("combobox", { name: "Destination" });
  const trade = screen.getByRole("combobox", { name: "Trade" });
  const search = screen.getByRole("searchbox");
  fireEvent.change(country, { target: { value: "Saudi Arabia" } });
  fireEvent.change(trade, { target: { value: "Construction" } });
  expect(screen.getByRole("status")).toHaveTextContent("1 of 2");
  fireEvent.change(search, { target: { value: "drivers" } });
  expect(screen.getByRole("status")).toHaveTextContent("0 of 2");
  fireEvent.click(screen.getByRole("button", { name: "Clear filters" }));
  expect(screen.getByRole("status")).toHaveTextContent("2 of 2");
  expect(search).toHaveValue("");
  expect(country).toHaveValue("All");
  expect(trade).toHaveValue("All");
});

it.each([
  [true, "open", "/apply"],
  [false, "closed", "/apply"],
  [false, "open", "/apply?job=" + jobs[0]!.slug],
  [false, "closing-soon", "/apply?job=" + jobs[0]!.slug],
] as const)(
  "shows one job summary and respects eligibility (sample %s, %s)",
  (sample, status, path) => {
    const job = { ...jobs[0]!, status };
    vi.mocked(usePageData).mockReturnValue({ job, sample, others: [] });
    render(<JobDetailPage />);
    expect(screen.getAllByText(job.summary)).toHaveLength(1);
    const main = screen.getByRole("main");
    expect(main.querySelector('a[href^="/apply"]')).toHaveAttribute(
      "href",
      path,
    );
  },
);

it("links every listed destination to its detail page, including those outside the featured set", async () => {
  const destinations = await new MemoryRepository().adminListDestinations();
  settings.destinations = destinations;
  render(<CountriesPage />);
  const directory = screen.getByRole("main");
  for (const country of destinations) {
    expect(
      within(directory).getByRole("link", { name: country.name }),
    ).toHaveAttribute("href", "/countries/" + country.slug);
  }
  expect(directory).not.toHaveTextContent(/target market/i);
});

it("keeps example vacancies out of the published destination directory", async () => {
  settings.destinations = await new MemoryRepository().adminListDestinations();
  vi.mocked(usePageData).mockReturnValue({
    jobs: [{ ...jobs[0], contract: "Actual published contract" }],
    sample: false,
    notices: [],
  });
  render(<Index />);
  const directory = screen
    .getByRole("main")
    .querySelector("#destination-postings")!;
  expect(directory).toHaveTextContent("Actual published contract");
  expect(directory).not.toHaveTextContent(
    /Sample posting|Seasonal agricultural workers|2-year contract/i,
  );
  expect(
    directory.querySelector('a[href="/countries/italy"]'),
  ).toHaveTextContent("Explore destination");
});

it("does not fabricate an opening if no jobs or destinations are published", () => {
  settings.destinations = [];
  vi.mocked(usePageData).mockReturnValue({
    jobs: [],
    sample: false,
    notices: [],
  });
  render(<Index />);
  const main = screen.getByRole("main");
  expect(main.querySelector("#destination-postings")).toBeNull();
  expect(main.querySelector('a[href^="/jobs/"]')).toBeNull();
  expect(main.querySelector('a[href="/status"]')).toBeInTheDocument();
});
