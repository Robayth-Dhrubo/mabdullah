// @vitest-environment jsdom
import { localizedHead } from "@/lib/locale-meta";
import { describe, it, expect, vi, afterEach } from "vitest";
import {
  cleanup,
  render,
  screen,
  fireEvent,
  waitFor,
} from "@testing-library/react";
import {
  saveLanguage,
  allLocales,
  direction,
  isLocale,
  isPublicEntry,
  localePath,
  preferredLanguage,
  countryLanguages,
  urlLanguage,
} from "@/lib/language";
import { placeCodes, places, plain } from "@/lib/places";
import {
  keepsFacts,
  keepsNumbers,
  translatePhrase,
  sourceLanguage,
  canTranslate,
} from "@/lib/device-translation";
import { LocaleProvider, useT, useLocalized } from "@/lib/i18n";
import {
  LanguagePicker,
  TranslationNotice,
} from "@/components/site/language-picker";
import {
  baseCopy,
  correct,
  dictionaryFor,
  reviewSources,
} from "@/server/translate";
import { isPublicDestination } from "@/lib/publication";
import { buildSitemap } from "@/server/sitemap";
import { publicPaths } from "@/lib/sitemap";
import { pageFields } from "@/server/page-copy";
vi.mock("@tanstack/react-router", () => ({
  useRouterState: () => "/jobs?filter=trade",
}));
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  sessionStorage.clear();
  document.cookie = "mai_lang=; Max-Age=0; Path=/";
});
describe("First visit and explicit language choice", () => {
  it.each([
    // The country decides, whatever the phone is set to.
    ["IN", "en-IN", "hi"],
    ["IN", "bn-IN, en;q=0.8", "hi"],
    ["JP", "en", "ja"],
    ["JP", "it-IT", "ja"],
    ["BD", "en-US", "bn"],
    ["SA", "bn-BD, ar;q=0.8", "ar"],
    ["SA", "en-GB,en;q=0.9", "ar"],
    ["BR", "es", "pt"],
    ["DE", "de;q=0,xy;q=0.8", "de"],
    ["CA", "fr-CA, en;q=0.8", "en"],
    ["CH", "en, it;q=0.9, fr;q=0.8", "de"],
    ["SN", "rw", "fr"],
    ["FR", "*", "fr"],
    ["WS", "", "sm"],
    ["XK", "", "sq"],
    [" mv ", "", "dv"],
    // Only an unknown country leaves it to the browser.
    ["", "bn;q=0.3, yue;q=0.9,ja;q=0.8", "ja"],
    ["", "fr;q=0.5,bn;q=0.5", "fr"],
    ["", "ja;q=1.1,uk;Q=0.8", "uk"],
    ["", "es;q=nonsense,bn;q=.8", "bn"],
    ["", "en-US;q=0, bn_BD", "bn"],
    ["", "zh-Hans-TW", "zh"],
    ["", "zh-Hant-US", "zh-Hant"],
    ["", "sr-Latn-RS", "sr-Latn"],
    ["", "tl-PH", "fil"],
    ["", "iw-IL", "he"],
    ["", "nn-NO", "no"],
    ["ZZ", "*", "en"],
    ["ZZ", "es;q=0, ja;q=0.3, pt-BR;q=0.9", "pt"],
    ["", "zh-TW", "zh-Hant"],
    ["", "zz, *;q=0", "en"],
    ["", "__proto__", "en"],
  ])("matches %s with %s to %s", (country, browser, want) => {
    expect(
      preferredLanguage(
        new Headers({
          "x-vercel-ip-country": country,
          "accept-language": browser,
        }),
      ),
    ).toBe(want);
  });
  it("covers each ISO 3166-1 country or territory and XK independent of recruitment destinations", () => {
    // Independent fixture, not derived from the fallback table.
    const countries =
      "AD AE AF AG AI AL AM AO AQ AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BV BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GS GT GU GW GY HK HM HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TF TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG UM US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW".split(
        " ",
      );
    expect(new Set(countries).size).toBe(249);
    for (const country of [...countries, "XK"]) {
      const languages = countryLanguages(country);
      expect(languages.length, country).toBeGreaterThan(0);
      expect(languages.every(isLocale)).toBe(true);
      const headers = new Headers({ "x-vercel-ip-country": country });
      expect(preferredLanguage(headers), country).toBe(languages[0]);
      for (const locale of allLocales) {
        headers.set("accept-language", locale + ",en;q=0.2");
        if (preferredLanguage(headers) !== languages[0])
          throw Error("The phone overruled " + country + " with " + locale);
      }
      headers.set("cookie", "mai_lang=bn");
      expect(preferredLanguage(headers)).toBe("bn");
    }
  });
  it("protects a stored language when location, device preference and cookie differ", () => {
    expect(
      preferredLanguage(
        new Headers({
          "x-vercel-ip-country": "JP",
          "accept-language": "it-IT",
          cookie: "first=0; mai_lang=fr; last=1",
        }),
      ),
    ).toBe("fr");
    expect(
      preferredLanguage(
        new Headers({
          "x-vercel-ip-country": "JP",
          "accept-language": "it-IT",
          cookie: "mai_lang=invalid",
        }),
      ),
    ).toBe("ja");
    expect(direction("dv")).toBe("rtl");
  });
  it("recognizes only registered locales, handles all public URLs and keeps job links intact", () => {
    for (const path of publicPaths) expect(isPublicEntry(path)).toBe(true);
    for (const path of [
      "/robots.txt",
      "/sitemap.xml",
      "/assets/a.svg",
      "/_serverFn/apply",
      "/admin/login",
      "/admin",
      "/jobs/x/y",
      "/bn/jobs",
      "/jobs/x.png",
    ])
      expect(isPublicEntry(path)).toBe(false);
    for (const lang of allLocales) {
      for (const path of [
        "/",
        "/jobs/mason",
        "/notices/one",
        "/countries/italy",
        "/training/carpentry",
        "/success-stories/abc",
      ]) {
        const link = localePath(path + "?job=two%20words#apply", lang);
        expect(urlLanguage(link) ?? "en").toBe(lang);
        expect(localePath(link, "en")).toBe(path + "?job=two%20words#apply");
      }
      expect(
        preferredLanguage(
          new Headers({
            cookie: "mai_lang=" + lang,
            "x-vercel-ip-country": "BD",
          }),
        ),
      ).toBe(lang);
      expect(() => baseCopy(lang)).not.toThrow();
    }
    expect(isLocale("constructor")).toBe(false);
    expect(isLocale("__proto__")).toBe(false);
    expect(direction("ur")).toBe("rtl");
    expect(direction("ja")).toBe("ltr");
  });
  it("lists every country with its languages, and finds one in any language", () => {
    // 193 members of the United Nations, the Vatican and Palestine.
    expect(new Set(placeCodes).size).toBe(placeCodes.length);
    for (const code of ["VA", "PS", "XK", "TW", "SS", "TL", "KP", "NR"])
      expect(placeCodes).toContain(code);
    const list = places("en");
    for (const { name, languages } of list) {
      expect(name).not.toMatch(/^[A-Z]{2}$/);
      expect(languages.length, name).toBeGreaterThan(0);
    }
    const reachable = new Set(list.flatMap(({ languages }) => languages));
    expect(allLocales.filter((code) => !reachable.has(code))).toEqual([]);
    const found = (typed: string) =>
      list
        .filter(({ search }) => search.includes(plain(typed)))
        .map(({ code }) => code);
    expect(found("Cote d")).toEqual(["CI"]);
    expect(found("日本")).toEqual(["JP"]);
    expect(found("বাংলাদেশ")).toEqual(["BD"]);
    expect(found("hindi").sort()).toEqual(["FJ", "IN"]);
    expect(places("bn").find(({ code }) => code === "JP")!.name).toBe("জাপান");
  });
  it("opens the list of countries and remembers the visitor", async () => {
    render(<LanguagePicker />);
    fireEvent.click(screen.getByRole("button", { name: "Language · English" }));
    const box = await screen.findByRole("searchbox");
    expect(screen.getAllByRole("listitem")).toHaveLength(placeCodes.length);
    fireEvent.change(box, { target: { value: "nippon" } });
    await waitFor(() => expect(screen.queryAllByRole("listitem")).toEqual([]));
    fireEvent.change(box, { target: { value: "japan" } });
    const [japan, ...others] = await screen.findAllByRole("listitem");
    expect(others).toEqual([]);
    expect(japan).toHaveTextContent("Japan日本語");
    saveLanguage("ja");
    expect(
      preferredLanguage(
        new Headers({ cookie: document.cookie, "x-vercel-ip-country": "SA" }),
      ),
    ).toBe("ja");
  });
  it("serves translated first-screen controls in every language before the browser translator runs", () => {
    for (const lang of allLocales) {
      if (lang === "en") continue;
      const copy = baseCopy(lang);
      const lower = new Map(
        Object.entries(copy).map(([key, value]) => [key.toLowerCase(), value]),
      );
      for (const key of [
        "Work abroad,",
        "Every job we recruit for is published under our licence. Check it, then apply directly, with no brokers in between.",
        "the verified way.",
        "Current job circulars",
        "Job circulars",
        "Training",
        "Countries",
        "Contact",
        "Menu",
        "Language",
        "Home",
        "For candidates",
        "For employers",
        "Browse job circulars",
        "Track your application",
      ]) {
        const value = lower.get(key.toLowerCase());
        expect(value?.trim(), lang + ": " + key).toBeTruthy();
        expect(keepsFacts(key, value!), lang + ": " + key).toBe(true);
      }
      expect(copy["Work abroad,"]).not.toBe("Work abroad,");
      expect(copy["Current job circulars"]).not.toBe("Current job circulars");
    }
  });
  it("keeps automatic country names and the extended dictionaries", () => {
    for (const lang of ["fr", "ja", "pt", "sw", "es", "hi", "ur"]) {
      const copy = baseCopy(lang);
      expect(copy["Work abroad,"]).toBeTruthy();
      expect(copy["Job Circulars"]).toBeTruthy();
      expect(copy["Saudi Arabia"]).toBeTruthy();
      for (const [source, value] of Object.entries(copy))
        expect(keepsNumbers(source, value), source).toBe(true);
    }
  });
  it("keeps planning markets and unreviewed editions out of the sitemap", async () => {
    expect(isPublicDestination({ active: true, isTarget: true })).toBe(false);
    expect(isPublicDestination({ active: false, isTarget: false })).toBe(false);
    const xml = await buildSitemap("https://site.example");
    expect(xml).toContain("https://site.example/bn/jobs");
    expect(xml).toContain('hreflang="ar"');
    expect(xml).toContain('hreflang="x-default"');
    expect(xml).not.toMatch(/\/fr\/jobs|\/admin/);
  });
});
function PublicText({ title = "Fresh vacancy" }: { title?: string }) {
  const t = useT();
  const info = useLocalized({
    body: "Apply now",
    slug: "do-not-translate",
    url: "https://example.org",
    salary: "SAR 2500",
  });
  return (
    <>
      <TranslationNotice />
      <h1>{t(title)}</h1>
      <span>{info.body}</span>
      <span>{t("Reviewed text")}</span>
      <input defaultValue="Private enquiry" />
      <p>
        {info.slug} · {info.salary}
      </p>
    </>
  );
}
function setup(availability = "available") {
  const translate = vi.fn(async (text: string) => "FR " + text);
  const destroy = vi.fn();
  const create = vi.fn(async () => ({ translate, destroy }));
  vi.stubGlobal("Translator", {
    availability: async () => availability,
    create,
  });
  return { translate, create, destroy };
}
describe("Local translation of newly published content", () => {
  it("translates new public text, respects reviews, reuses exact matches and ignores form data", async () => {
    const { translate, destroy } = setup();
    const content = (title: string) => (
      <LocaleProvider locale="fr" dictionary={{ "Reviewed text": "Relu" }}>
        <PublicText title={title} />
      </LocaleProvider>
    );
    const view = render(content("Fresh vacancy"));
    await screen.findByText("FR Fresh vacancy");
    expect(screen.getByText("FR Apply now")).toBeInTheDocument();
    expect(screen.getByText("Relu")).toBeInTheDocument();
    view.rerender(content("New course"));
    await screen.findByText("FR New course");
    view.rerender(content("Fresh vacancy"));
    expect(translate.mock.calls.flat().sort()).toEqual([
      "Apply now",
      "Fresh vacancy",
      "New course",
    ]);
    view.unmount();
    expect(destroy).toHaveBeenCalledOnce();
  });
  it("reuses translations on a new page but never over a correction or a revision", async () => {
    const { translate } = setup();
    const view = render(
      <LocaleProvider locale="fr" dictionary={{}}>
        <PublicText />
      </LocaleProvider>,
    );
    await screen.findByText("FR Fresh vacancy");
    view.unmount();
    translate.mockClear();
    const again = render(
      <LocaleProvider locale="fr" dictionary={{ "Reviewed text": "Revu" }}>
        <PublicText />
      </LocaleProvider>,
    );
    await screen.findByText("FR Fresh vacancy");
    expect(screen.getByText("Revu")).toBeInTheDocument();
    expect(translate).not.toHaveBeenCalled();
    again.rerender(
      <LocaleProvider locale="fr" dictionary={{ "Reviewed text": "Revu" }}>
        <PublicText title="Updated vacancy" />
      </LocaleProvider>,
    );
    await screen.findByText("FR Updated vacancy");
    expect(translate).toHaveBeenCalledOnce();
  });
  it("waits for a gesture when the browser needs a model download", async () => {
    const { create } = setup("downloadable");
    render(
      <LocaleProvider locale="fr" dictionary={{}}>
        <PublicText />
      </LocaleProvider>,
    );
    const button = await screen.findByRole("button", { name: /Télécharger/i });
    expect(create).not.toHaveBeenCalled();
    fireEvent.click(button);
    await screen.findByText("FR Fresh vacancy");
    expect(create).toHaveBeenCalledOnce();
  });
  it("keeps queued text after a failed pack download and lets the visitor retry in place", async () => {
    const { create } = setup("downloadable");
    create.mockRejectedValueOnce(new Error("Pack temporarily unavailable"));
    const view = render(
      <LocaleProvider locale="de" dictionary={baseCopy("de")}>
        <PublicText />
      </LocaleProvider>,
    );
    const prompt = () =>
      screen.findByRole("button", { name: "Sprachpaket herunterladen" });
    fireEvent.click(await prompt());
    await waitFor(() => expect(create).toHaveBeenCalledTimes(1));
    await prompt();
    view.rerender(
      <LocaleProvider locale="de" dictionary={baseCopy("de")}>
        <PublicText title="Another vacancy" />
      </LocaleProvider>,
    );
    expect(create).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Another vacancy")).toBeInTheDocument();
    fireEvent.click(await prompt());
    await screen.findByText("FR Another vacancy");
    expect(create).toHaveBeenCalledTimes(2);
    expect(screen.getByText("FR Apply now")).toBeInTheDocument();
  });
  it("keeps source copy readable and identifies missing support without an external service", async () => {
    const network = vi.fn();
    vi.stubGlobal("fetch", network);
    vi.stubGlobal("Translator", undefined);
    render(
      <LocaleProvider locale="fr" dictionary={{}}>
        <PublicText />
      </LocaleProvider>,
    );
    await screen.findByText(/langue d’origine/);
    expect(screen.getByText("Fresh vacancy")).toBeInTheDocument();
    expect(network).not.toHaveBeenCalled();
  });
  it("localizes the download prompt and the unsupported-device notice outside the original languages", async () => {
    const { create } = setup("downloadable");
    const view = render(
      <LocaleProvider locale="de" dictionary={baseCopy("de")}>
        <PublicText />
      </LocaleProvider>,
    );
    const button = await screen.findByRole("button", {
      name: "Sprachpaket herunterladen",
    });
    expect(create).not.toHaveBeenCalled();
    fireEvent.click(button);
    await waitFor(() =>
      expect(create).toHaveBeenCalledWith({
        sourceLanguage: "en",
        targetLanguage: "de",
      }),
    );
    view.unmount();
    vi.stubGlobal("Translator", undefined);
    render(
      <LocaleProvider locale="ht" dictionary={baseCopy("ht")}>
        <PublicText />
      </LocaleProvider>,
    );
    await screen.findByText(/Gen tèks ki rete/);
    expect(screen.getByText("Fresh vacancy")).toBeInTheDocument();
  });
  it("detects Bangla source copy on a public English page", async () => {
    const { create } = setup();
    render(
      <LocaleProvider locale="en" automatic dictionary={{}}>
        <PublicText title="নতুন বিজ্ঞপ্তি" />
      </LocaleProvider>,
    );
    await waitFor(() =>
      expect(create).toHaveBeenCalledWith({
        sourceLanguage: "bn",
        targetLanguage: "en",
      }),
    );
    expect(sourceLanguage("নতুন বিজ্ঞপ্তি")).toBe("bn");
    expect(canTranslate("নতুন বিজ্ঞপ্তি", "bn")).toBe(false);
  });
  it("keeps licence, amounts, links, phones, dates and placeholders out of model input", async () => {
    const source =
      "Call +880 1840-050041 about RL No-2205 before 2027-01-01. Pay SAR 2,500 for {count} roles. See https://example.org or info@example.org";
    const translate = vi.fn(async (text: string) => text.toLowerCase());
    const result = await translatePhrase(source, {
      translate,
      destroy: vi.fn(),
    });
    expect(keepsFacts(source, result)).toBe(true);
    expect(translate.mock.calls.flat().join(" ")).not.toMatch(
      /[0-9@]|SAR|count|RL No|https/,
    );
    for (const token of [
      "2205",
      "880",
      "2027",
      "SAR",
      "2,500",
      "count",
      "example.org",
    ])
      expect(keepsFacts(source, source.replace(token, "changed"))).toBe(false);
    await expect(
      translatePhrase("Pay SAR 5", {
        translate: async () => "Pay 400",
        destroy: vi.fn(),
      }),
    ).rejects.toThrow();
  });
  it("adds new content to review and carries saved corrections across views", async () => {
    const sources = await reviewSources("fr");
    expect(sources).toContain("Work abroad,");
    expect(pageFields.filter((f) => f.id.startsWith("business."))).toHaveLength(
      2,
    );
    await correct("fr", "New public notice", "Nouvel avis");
    expect((await dictionaryFor("fr"))["New public notice"]).toBe(
      "Nouvel avis",
    );
  });

  it("titles the English homepage with the whole slogan", () => {
    expect(localizedHead("en", "/en").meta).toContainEqual({
      title: "Work abroad, the verified way. | M Abdullah International",
    });
  });
});
