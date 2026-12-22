// @vitest-environment jsdom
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
  urlLanguage,
} from "@/lib/language";
import {
  keepsFacts,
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
    ["BD", "en-US", "bn"],
    ["FR", "en", "fr"],
    ["SA", "en", "ar"],
    ["JP", "en", "ja"],
    ["BR", "es", "pt"],
    ["KE", "sw-KE", "sw"],
    ["CA", "fr-CA, en;q=0.8", "fr"],
    ["CA", "ar", "en"],
    ["NG", "yo-NG", "yo"],
    ["ZA", "af", "af"],
    ["CH", "en, it;q=0.9, fr;q=0.8", "it"],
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
  it("provides native language options and remembers the visitor", () => {
    render(<LanguagePicker />);
    expect(screen.getAllByRole("option")).toHaveLength(allLocales.length);
    saveLanguage("ja");
    expect(
      preferredLanguage(
        new Headers({ cookie: document.cookie, "x-vercel-ip-country": "SA" }),
      ),
    ).toBe("ja");
  });
  it("ships first-screen text for the example markets before any model runs", () => {
    for (const lang of ["fr", "ja", "pt", "sw", "es", "hi", "ur"]) {
      const copy = baseCopy(lang);
      expect(copy["Work abroad,"]).toBeTruthy();
      expect(copy["Job Circulars"]).toBeTruthy();
      expect(copy["Saudi Arabia"]).toBeTruthy();
      for (const [source, value] of Object.entries(copy))
        expect(keepsFacts(source, value), source).toBe(true);
    }
  });
  it("keeps planning markets and unreviewed editions out of the sitemap", async () => {
    expect(isPublicDestination({ active: true, isTarget: true })).toBe(false);
    expect(isPublicDestination({ active: false, isTarget: false })).toBe(false);
    const xml = await buildSitemap("https://site.example");
    expect(xml).toContain("https://site.example/bn/jobs");
    expect(xml).toContain('hreflang="ar"');
    expect(xml).toContain('hreflang="x-default"');
    expect(xml).not.toMatch(/seychelles|\/fr\/jobs|\/admin/);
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
});
