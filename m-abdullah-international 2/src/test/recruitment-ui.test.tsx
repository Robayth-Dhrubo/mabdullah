import type { ReactNode, ComponentType } from "react";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
  waitFor,
} from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { LocaleProvider, locales, localePath } from "@/lib/i18n";
import { jobs } from "@/lib/jobs";
import {
  countryHub,
  routeLayout,
  mapCountryNames,
} from "@/lib/destination-map";
import { hubs } from "@/lib/destination-hubs";
import { countryImage } from "@/lib/countries";
import { slugify } from "@/lib/utils";
import { usePageData } from "@/lib/page-data";
import { MemoryRepository } from "@/server/repository-memory";
import { baseCopy } from "@/server/translate";
import { CountriesPage } from "@/routes/countries";
import { CountryDetail } from "@/routes/countries_.$slug";
import { Route as DestinationsAdmin } from "@/routes/admin.destinations";
import { adminSaveDestination } from "@/api/admin";
import { destinationInputSchema } from "@/lib/schemas";
import { Index } from "@/routes/index";
import { JobsPage } from "@/routes/jobs.index";
import { JobDetailPage } from "@/routes/jobs.$slug";

const route = vi.hoisted(() => ({
  navigate: vi.fn(),
  location: {
    pathname: "/",
    searchStr: "",
    search: {} as Record<string, unknown>,
  },
}));
vi.mock("@tanstack/react-router", async (original) => ({
  ...(await original<typeof import("@tanstack/react-router")>()),
  useRouterState: ({ select }: { select: (state: typeof route) => unknown }) =>
    select(route),
  useRouter: () => ({ invalidate: vi.fn(), navigate: route.navigate }),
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
vi.mock("@/api/admin", () => ({ adminSaveDestination: vi.fn() }));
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
  route.location.search = {};
  vi.clearAllMocks();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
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
    expect(routes.querySelector(".motion-toggle")).toBeNull();
    expect(
      map.querySelector(
        ".route-arrow, .route-arrival, .route-pulse, #current-tip",
      ),
    ).toBeNull();
    expect(map.querySelector('a[href$="saudi-arabia"]')).toHaveAttribute(
      "href",
      localePath("/countries/saudi-arabia", locale),
    );
    const hero = main.querySelector(".home-hero")!;
    expect(hero).toHaveAttribute("data-running", "true");
    expect(hero.querySelector(".motion-toggle")).toBeNull();
    expect(main.querySelectorAll("#process details[open]")).toHaveLength(1);
    expect(main.querySelector("#process-step-1 details")).toHaveAttribute(
      "open",
    );
    expect(main.querySelectorAll("#process article")).toHaveLength(7);
    const shortcuts = main.querySelectorAll("#process .phase-link");
    expect([...shortcuts].map((link) => link.getAttribute("href"))).toEqual([
      "#process-step-1",
      "#process-step-4",
      "#process-step-6",
    ]);
    expect(
      [...main.querySelectorAll(".journey-track li")].map((step) =>
        step.getAttribute("data-phase"),
      ),
    ).toEqual(["ocean", "ocean", "ocean", "amber", "amber", "jade", "jade"]);
    expect(main.querySelector('a[href*="related-businesses"]')).toHaveAttribute(
      "href",
      localePath("/related-businesses", locale),
    );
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
    expect(screen.getAllByText(/RL No-2205/)).toHaveLength(2);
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

it("sends a soft strand of light from Dhaka to each linked marker", async () => {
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
  expect(
    screen.getByRole("button", { name: /Europe 5 destinations/i }),
  ).toHaveStyle({ top: (15 / 820) * 100 + "%" });
  const origin = map.querySelector(".route-origin")!;
  const flows = map.querySelectorAll<SVGGElement>(".route-flow");
  expect(flows).toHaveLength(15);
  const sweeps = map.querySelectorAll('[attributeName="gradientTransform"]');
  expect(sweeps).toHaveLength(15);
  expect(
    new Set([...sweeps].map((sweep) => sweep.getAttribute("begin"))).size,
  ).toBe(15);
  const stops = map.querySelectorAll("#fiber-stops stop");
  expect(stops[0]).toHaveAttribute("stop-opacity", "0");
  expect(stops[stops.length - 1]).toHaveAttribute("stop-opacity", "0");
  for (const flow of flows) {
    const id = flow.querySelector("use")!.getAttribute("href")!;
    const track = map.querySelector(id)!;
    expect(track).toHaveAttribute("vector-effect", "non-scaling-stroke");
    const curve = track.getAttribute("d")!;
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
    const gradient = flow.querySelector("#fiber-" + slug)!;
    expect(flow).toHaveAttribute("stroke", "url(#fiber-" + slug + ")");
    expect(gradient).toHaveAttribute("href", "#fiber-stops");
    expect(gradient).toHaveAttribute("x1", origin.getAttribute("cx"));
    expect(gradient).toHaveAttribute("y1", origin.getAttribute("cy"));
    expect(gradient).toHaveAttribute("x2", x);
    expect(gradient).toHaveAttribute("y2", y);
  }
});

it("keeps several lights in transit and shortens the wait on a focused route", async () => {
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
  const lights = [
    ...map.querySelectorAll('[attributeName="gradientTransform"]'),
  ];
  const period = parseFloat(lights[0]!.getAttribute("dur")!);
  // The center of the light enters after half the gradient's width and
  // leaves before the end of the transform. Count only this visible interval.
  const travel =
    period * Number(lights[0]!.getAttribute("keyTimes")!.split(";")[1]);
  const delays = lights.map((light) =>
    parseFloat(light.getAttribute("begin")!),
  );
  for (let t = 0; t < period; t += 0.25) {
    const visible = delays.filter((delay) => {
      const position = (((t - delay) % period) / travel) * 1.36 - 0.18;
      return position >= 0 && position <= 1;
    });
    expect(visible.length).toBeGreaterThanOrEqual(3);
    expect(visible.length).toBeLessThanOrEqual(6);
  }
  const marker = map.querySelector('a[href="/countries/malaysia"]')!;
  const sweep = map.querySelector(
    '#fiber-malaysia [attributeName="gradientTransform"]',
  )!;
  fireEvent.focus(marker);
  expect(parseFloat(sweep.getAttribute("dur")!)).toBeLessThan(travel + 1);
  fireEvent.blur(marker);
  expect(parseFloat(sweep.getAttribute("dur")!)).toBe(period);
});

it("keeps the map and all its links still when reduced motion is requested", async () => {
  settings.destinations = await new MemoryRepository().adminListDestinations();
  vi.mocked(usePageData).mockReturnValue({
    jobs: [],
    sample: false,
    notices: [],
  });
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  vi.spyOn(window, "matchMedia").mockReturnValue({
    ...preference,
    matches: true,
  });
  render(<Index />);
  const map = screen.getByRole("group", {
    name: "Map of recruitment routes from Dhaka to each destination",
  });
  expect(document.querySelector(".home-hero")).toHaveAttribute(
    "data-running",
    "false",
  );
  expect(map.querySelector(".route-flow")).toBeNull();
  expect(map.querySelectorAll('path[id^="arc-"]')).toHaveLength(15);
  expect(map.querySelectorAll("a[href]")).toHaveLength(15);
});

it("can add a suggested country through the dashboard without typing a key or coordinates", async () => {
  // Radix sizes checkboxes with the browser's ResizeObserver.
  vi.stubGlobal(
    "ResizeObserver",
    class {
      observe = vi.fn();
      unobserve = vi.fn();
      disconnect = vi.fn();
    },
  );
  vi.spyOn(DestinationsAdmin, "useLoaderData").mockReturnValue({
    destinations: [],
    trades: [],
  });
  const save = vi.mocked(adminSaveDestination).mockResolvedValue({ ok: true });
  const Admin = DestinationsAdmin.options.component as ComponentType;
  render(<Admin />);
  fireEvent.click(screen.getByRole("button", { name: "New destination" }));
  const country = screen.getByLabelText(/Country name/);
  expect(country).toHaveAttribute("list", "field-name-suggestions");
  expect(
    document.querySelector('datalist option[value="Japan"]'),
  ).toBeInTheDocument();
  fireEvent.change(country, { target: { value: "Japnn" } });
  fireEvent.click(screen.getByRole("button", { name: "Save" }));
  expect(save).not.toHaveBeenCalled();
  expect(screen.getByText(/Choose a recognized country/)).toBeInTheDocument();
  fireEvent.change(country, { target: { value: "Japan" } });
  fireEvent.change(screen.getByLabelText(/Region/), {
    target: { value: "East Asia" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Save" }));
  await waitFor(() =>
    expect(screen.queryByRole("button", { name: "Save" })).toBeNull(),
  );
  const values = destinationInputSchema.parse(
    save.mock.calls[0]![0].data.values,
  );
  expect(values).toMatchObject({
    name: "Japan",
    slug: "japan",
    region: "East Asia",
    active: true,
    isTarget: false,
  });
  expect(routeLayout([values]).plotted[0]?.canonical).toBe("Japan");
});

it("fits every suggested country and resolves international names, abbreviations and custom display names", () => {
  const destinations = mapCountryNames.map((name) => ({
    name,
    slug: slugify(name),
    region: "Asia",
    active: true,
    isTarget: false,
  }));
  const { plotted, world } = routeLayout(destinations);
  expect(world).not.toBeNull();
  expect(plotted).toHaveLength(hubs.length - 1);
  for (const {
    point: [x, y],
    name,
    canonical,
  } of plotted) {
    expect(canonical).toBe(name);
    expect(x).toBeGreaterThan(25);
    expect(x).toBeLessThan(1475);
    expect(y).toBeGreaterThan(25);
    expect(y).toBeLessThan(795);
  }
  for (const [code, iso3, name] of hubs) {
    if (code === "BD") continue;
    expect(countryHub(code)?.name).toBe(name);
    expect(countryHub(iso3)?.name).toBe(name);
    expect(countryHub(slugify(name))?.name).toBe(name);
  }
  expect(countryHub(" turkey  ")?.code).toBe("TR");
  expect(countryHub("U.K.")?.code).toBe("GB");
  expect(countryHub("U.S.A.")?.code).toBe("US");
  expect(countryHub("জাপান", "jp")?.code).toBe("JP");
  expect(countryHub("not a destination")).toBeUndefined();
  expect(countryImage("japan")).not.toEqual(countryImage("saudi-arabia"));
});

it("adds active destinations outside the original map, reacts to status changes and updates the region filters", async () => {
  const original = await new MemoryRepository().adminListDestinations();
  expect(routeLayout(original).world).toBeNull();
  const added = [
    ["Japan", "East Asia"],
    ["Canada", "North America"],
    ["Australia", "Oceania"],
    ["Germany", "Europe"],
    ["Singapore", "Asia"],
    ["New Zealand", "Oceania"],
  ].map(([name, region]) => ({
    name: name!,
    slug: slugify(name!),
    region: region!,
    img: countryImage(name!),
    active: true,
    isTarget: false,
    trades: [],
  }));
  settings.destinations = [...original, ...added];
  vi.mocked(usePageData).mockReturnValue({
    jobs: [],
    sample: false,
    notices: [],
  });
  const { rerender } = render(<Index />);
  const map = screen.getByRole("group", {
    name: "Map of recruitment routes from Dhaka to each destination",
  });
  expect(map.querySelector("image")).toBeInTheDocument();
  expect(map.querySelectorAll(".route-flow")).toHaveLength(21);
  expect(map.querySelector('a[href="/countries/seychelles"]')).toBeNull();
  for (const { slug } of added) {
    expect(map.querySelector("#arc-" + slug)).toBeInTheDocument();
    expect(
      map.querySelector('a[href="/countries/' + slug + '"]'),
    ).toBeInTheDocument();
  }
  const filters = screen.getByRole("group", { name: "Filter by region" });
  expect(filters).toHaveTextContent("Europe 6");
  expect(filters).toHaveTextContent("Asia 4");
  fireEvent.click(within(filters).getByText("Oceania"));
  expect(document.querySelectorAll("#destination-postings h4")).toHaveLength(2);
  expect(
    document.querySelector(
      '#destination-postings a[href="/countries/australia"]',
    ),
  ).toBeInTheDocument();
  settings.destinations = [
    ...original,
    ...added.map((d) => ({ ...d, active: false })),
  ];
  rerender(<Index />);
  expect(map.querySelectorAll(".route-flow")).toHaveLength(15);
  expect(map.querySelector("image")).toBeNull();
  expect(document.querySelectorAll("#destination-postings h4")).toHaveLength(
    15,
  );
});

it("lets readers open steps directly and jump to the start of a phase", async () => {
  settings.destinations = await new MemoryRepository().adminListDestinations();
  vi.mocked(usePageData).mockReturnValue({ jobs, sample: true });
  render(<Index />);
  const summary = document.querySelector("#process-step-2 summary")!;
  fireEvent.click(summary);
  expect(summary.closest("details")).toHaveAttribute("open");
  fireEvent.click(summary);
  expect(summary.closest("details")).not.toHaveAttribute("open");
  const shortcut = document.querySelector('a[href="#process-step-4"]')!;
  shortcut.addEventListener("click", (event) => event.preventDefault());
  fireEvent.click(shortcut);
  expect(document.querySelector("#process-step-4 details")).toHaveAttribute(
    "open",
  );
  expect(document.querySelector("#process-step-1 details")).toHaveAttribute(
    "open",
  );
});

it("filters the directory with the phone selector and keeps all guides reachable", async () => {
  settings.destinations = await new MemoryRepository().adminListDestinations();
  vi.mocked(usePageData).mockReturnValue({
    jobs: jobs.slice(0, 2),
    sample: true,
  });
  render(<Index />);
  const select = screen.getByRole("combobox", { name: "Filter by region" });
  const list = document.querySelector("#destination-postings")!;
  const more = screen.getByRole("button", { name: /Show all destinations/ });
  expect(list).toHaveClass("compact-postings");
  fireEvent.click(more);
  expect(list).not.toHaveClass("compact-postings");
  fireEvent.change(select, { target: { value: "europe" } });
  expect(list).toHaveClass("compact-postings");
  expect(list.querySelectorAll("a")).toHaveLength(5);
  expect(document.querySelector("#job-circulars")).not.toHaveTextContent(
    "Sample job postings",
  );
  expect(list.querySelector('a[href="/countries/italy"]')).toBeInTheDocument();
});

it("keeps closed jobs in the archive and clears combined search filters", () => {
  vi.mocked(usePageData).mockReturnValue({ jobs, sample: true });
  render(<JobsPage />);
  expect(screen.queryByRole("option", { name: "Qatar" })).toBeNull();
  expect(screen.queryByRole("option", { name: "Hospitality" })).toBeNull();
  expect(
    screen.getByRole("option", { name: "Qatar · Closed" }),
  ).toBeInTheDocument();
  expect(screen.getByText(jobs[2]!.title)).toBeInTheDocument();
  const country = screen.getByRole("combobox", { name: "Destination" });
  const trade = screen.getByRole("combobox", { name: "Trade" });
  const search = screen.getByRole("searchbox");
  fireEvent.change(country, { target: { value: "Saudi Arabia" } });
  fireEvent.change(trade, { target: { value: "Construction" } });
  expect(screen.getByRole("status")).toHaveTextContent("1 of 2");
  expect(screen.queryByText(jobs[2]!.title)).toBeNull();
  expect(route.navigate).toHaveBeenLastCalledWith(
    expect.objectContaining({
      href: "/jobs?country=Saudi+Arabia&trade=Construction",
      replace: true,
      resetScroll: false,
    }),
  );
  fireEvent.change(search, { target: { value: "drivers" } });
  expect(screen.getByRole("status")).toHaveTextContent("0 of 2");
  fireEvent.click(screen.getByRole("button", { name: "Clear filters" }));
  expect(screen.getByRole("status")).toHaveTextContent("2 of 2");
  expect(search).toHaveValue("");
  expect(country).toHaveValue("All");
  expect(trade).toHaveValue("All");
});

it("matches all search terms, labels archived-only results and excludes drafts", () => {
  vi.mocked(usePageData).mockReturnValue({
    jobs: [...jobs, { ...jobs[0], title: "Unpublished role", status: "draft" }],
    sample: true,
  });
  render(<JobsPage />);
  const search = screen.getByRole("searchbox");
  fireEvent.change(search, { target: { value: "driver   arab" } });
  expect(screen.getByText(jobs[1]!.title)).toBeInTheDocument();
  expect(document.querySelector("#archive")).toBeNull();
  fireEvent.change(search, { target: { value: "QATAR" } });
  expect(document.querySelector("#archive")).toHaveTextContent(jobs[2]!.title);
  expect(screen.queryByText(/No circular matches/)).toBeNull();
  expect(screen.getByRole("status")).toHaveTextContent(/Archive 1/);
  fireEvent.change(search, { target: { value: "unpublished" } });
  expect(document.querySelector("#archive")).toBeNull();
  expect(screen.getByText(/No circular matches/)).toBeVisible();
});

it("saves the last keyword when leaving the search and keeps unrelated parameters", () => {
  route.location.search = { campaign: "office" };
  vi.mocked(usePageData).mockReturnValue({ jobs, sample: true });
  render(<JobsPage />);
  const search = screen.getByRole("searchbox");
  fireEvent.change(search, { target: { value: "driver" } });
  fireEvent.blur(search);
  expect(route.navigate).toHaveBeenCalledWith(
    expect.objectContaining({
      href: "/jobs?campaign=office&q=driver",
      replace: true,
    }),
  );
  fireEvent.click(screen.getByRole("button", { name: "Clear filters" }));
  expect(route.navigate).toHaveBeenLastCalledWith(
    expect.objectContaining({ href: "/jobs?campaign=office" }),
  );
});

it("opens the linked step while preserving the start of the guide", async () => {
  settings.destinations = await new MemoryRepository().adminListDestinations();
  vi.mocked(usePageData).mockReturnValue({ jobs, sample: true });
  const url = window.location.href;
  try {
    window.history.replaceState(null, "", "#process-step-6");
    render(<Index />);
    expect(document.querySelector("#process-step-6 details")).toHaveAttribute(
      "open",
    );
    expect(document.querySelector("#process-step-1 details")).toHaveAttribute(
      "open",
    );
    expect(
      document.querySelector("#process-step-3 details"),
    ).not.toHaveAttribute("open");
  } finally {
    window.history.replaceState(null, "", url);
  }
});

it("restores a shared search in Bangla and uses local digits", () => {
  route.location.search = {
    country: "Saudi Arabia",
    q: "রাজমিস্ত্রি",
    trade: "Construction",
  };
  vi.mocked(usePageData).mockReturnValue({ jobs, sample: true });
  render(
    <LocaleProvider locale="bn" dictionary={baseCopy("bn")}>
      <JobsPage />
    </LocaleProvider>,
  );
  expect(screen.getByRole("searchbox")).toHaveValue("রাজমিস্ত্রি");
  expect(screen.getByRole("status")).toHaveTextContent("১ / ২");
  expect(screen.getByText(/৪০ শূন্যপদ/)).toBeInTheDocument();
  expect(document.querySelector("#archive")).toBeNull();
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
  expect(directory.querySelectorAll("article")).toHaveLength(15);
  for (const country of destinations) {
    if (!country.active || country.isTarget) {
      expect(directory).not.toHaveTextContent(country.name);
      continue;
    }
    expect(
      within(directory).getByRole("link", { name: country.name }),
    ).toHaveAttribute("href", "/countries/" + country.slug);
  }
  expect(directory).not.toHaveTextContent(/target market/i);
});

it("links each region to its localised directory and keeps the original country slugs", async () => {
  settings.destinations = await new MemoryRepository().adminListDestinations();
  render(
    <LocaleProvider locale="bn" dictionary={baseCopy("bn")}>
      <CountriesPage />
    </LocaleProvider>,
  );
  const directory = screen.getByRole("main");
  const shortcuts = directory.querySelectorAll('a[href^="#region-"]');
  expect(shortcuts.length).toBeGreaterThan(1);
  for (const shortcut of shortcuts) {
    const region = directory.querySelector(shortcut.getAttribute("href")!)!;
    expect(region.querySelector("h2")).toBeVisible();
    expect(shortcut).toHaveTextContent(
      new Intl.NumberFormat("bn").format(
        region.querySelectorAll("article").length,
      ),
    );
  }
  expect(
    directory.querySelector('a[href="/bn/countries/qatar"]'),
  ).toBeVisible();
});

it("sends readers to only the closed listings for their destination in the same language", async () => {
  const country = (await new MemoryRepository().adminListDestinations()).find(
    (c) => c.slug === "qatar",
  )!;
  vi.mocked(usePageData).mockReturnValue({
    country: { ...country, img: countryImage(country.slug) },
    sample: true,
    archiveCountry: country.name,
    archiveCount: 1,
    jobs: [],
    notices: [],
  });
  render(
    <LocaleProvider locale="bn" dictionary={baseCopy("bn")}>
      <CountryDetail />
    </LocaleProvider>,
  );
  const guide = screen.getByRole("main");
  expect(
    guide.querySelector('a[href="/bn/jobs?country=Qatar#archive"]'),
  ).toHaveTextContent("১");
  expect(guide).toHaveTextContent(
    baseCopy("bn")["No open circulars for this destination."]!,
  );
  expect(guide.querySelector('a[href^="/bn/jobs/"]')).toBeNull();
  expect(guide.querySelector('a[href="/bn/countries"]')).toBeVisible();
  expect(guide.querySelector('a[href="/bn/process"]')).toBeVisible();
});

it("renders the French destination guide and steps before device translation is available", async () => {
  settings.destinations = await new MemoryRepository().adminListDestinations();
  vi.mocked(usePageData).mockReturnValue({ jobs, sample: true, notices: [] });
  const dictionary = baseCopy("fr");
  const page = render(
    <LocaleProvider locale="fr" dictionary={dictionary}>
      <Index />
    </LocaleProvider>,
  );
  const guide = document.querySelector("#process")!;
  expect(guide).toHaveTextContent("Vérifier l’offre");
  expect(guide).toHaveTextContent("Préparer le départ");
  expect(guide).toHaveTextContent("vos documents en règle");
  expect(guide).not.toHaveTextContent(
    /Browse current|some trades|apply and assess/i,
  );
  expect(document.querySelector("#job-circulars")).toHaveTextContent(
    "Toutes les destinations",
  );
  page.rerender(
    <LocaleProvider locale="fr" dictionary={dictionary}>
      <CountriesPage />
    </LocaleProvider>,
  );
  expect(screen.getByRole("main")).toHaveTextContent("Afrique du Nord");
  expect(screen.getByRole("main")).not.toHaveTextContent(
    /Facility services|Drivers|Manufacturing/,
  );
  expect(dictionary["No open circulars for this destination."]).toBe(
    "Aucune offre en cours pour cette destination.",
  );
});

it("keeps the sample-only message on guides with no circulars at all", async () => {
  const country = (await new MemoryRepository().adminListDestinations()).find(
    (c) => c.slug === "italy",
  )!;
  vi.mocked(usePageData).mockReturnValue({
    country: { ...country, img: countryImage(country.slug) },
    sample: true,
    archiveCount: 0,
    jobs: [],
    notices: [],
  });
  render(<CountryDetail />);
  const guide = screen.getByRole("main");
  expect(guide).toHaveTextContent("No sample circulars for this destination.");
  expect(guide.querySelector('a[href$="#archive"]')).toBeNull();
});

it("links to published circulars and notices without showing an empty archive or a trades heading", async () => {
  const country = (await new MemoryRepository().adminListDestinations())[0]!;
  vi.mocked(usePageData).mockReturnValue({
    country: { ...country, img: countryImage(country.slug), trades: [] },
    sample: false,
    archiveCount: 0,
    jobs: [jobs[0]],
    notices: [{ id: "a b", title: "Interview time" }],
  });
  render(<CountryDetail />);
  const guide = screen.getByRole("main");
  expect(guide.querySelector('a[href$="#archive"]')).toBeNull();
  expect(
    guide.querySelector('a[href="/jobs/' + jobs[0]!.slug + '"]'),
  ).toHaveTextContent(jobs[0]!.title);
  expect(guide.querySelector('a[href="/notices/a%20b"]')).toHaveTextContent(
    "Interview time",
  );
  expect(within(guide).queryByRole("heading", { name: "Trades" })).toBeNull();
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

it.each(["ar", "bn", "fr"] as const)(
  "translates the placeholder in %s while protecting confirmed pay",
  (locale) => {
    const copy = baseCopy(locale);
    const job = jobs[0]!;
    const page = (
      <LocaleProvider locale={locale} dictionary={copy}>
        <JobDetailPage />
      </LocaleProvider>
    );
    vi.mocked(usePageData).mockReturnValue({ job, sample: true, others: [] });
    const initial = render(page);
    expect(screen.getByText(copy[job.salary!]!)).toBeInTheDocument();
    initial.unmount();
    vi.mocked(usePageData).mockReturnValue({
      job: { ...job, salary: "SAR 2,500" },
      sample: false,
      others: [],
    });
    render(page);
    expect(screen.getByText("SAR 2,500")).toHaveAttribute("translate", "no");
  },
);
