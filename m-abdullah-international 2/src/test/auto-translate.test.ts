import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { keepsFacts, keepsNumbers } from "@/lib/device-translation";
import {
  ask,
  batches,
  keepPhones,
  tidy,
  translateMissing,
  TranslatorOff,
} from "@/server/auto-translate";
import { isReadable } from "@/server/pictures";
import type { MediaAsset } from "@/lib/domain";
import { repository } from "@/server/db";
import { dictionaryFor, saveAutomatic, saveReviewed } from "@/server/translate";

/** Stands in for the AI Gateway: answers each item through `translate`. */
function gateway(translate: (text: string, all: string[]) => string | null) {
  const sent: string[][] = [];
  const fetch = vi.fn(async (_url: string, init: { body: string }) => {
    const { messages } = JSON.parse(init.body);
    const texts: string[] = JSON.parse(messages[1].content);
    sent.push(texts);
    const translations = texts
      .map((text) => translate(text, texts))
      .filter((text) => text !== null);
    return Response.json({
      choices: [{ message: { content: JSON.stringify({ translations }) } }],
    });
  });
  vi.stubGlobal("fetch", fetch);
  return { fetch, sent };
}

beforeEach(() => vi.spyOn(console, "error").mockImplementation(() => {}));
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("automatic translation", () => {
  it("translates published text once and serves the saved copy afterwards", async () => {
    const { fetch, sent } = gateway((text) => "FI " + text);
    const text = "Overseas manpower recruitment";
    expect(await translateMissing("fi", [text, text], "token")).toEqual({
      [text]: "FI " + text,
    });
    expect(sent).toEqual([[text]]);
    expect((await dictionaryFor("fi"))[text]).toBe("FI " + text);
    await translateMissing("fi", [text], "token");
    expect(fetch).toHaveBeenCalledOnce();
  });

  it("translates something published a moment after the language was used", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    try {
      gateway((text) => "SQ " + text);
      await translateMissing("sq", ["Welding"], "token");
      const url = "https://x.example/new.png";
      vi.spyOn(repository(), "listMedia").mockResolvedValue([
        { url, alt: "", caption: "" } as MediaAsset,
      ]);
      await saveAutomatic("picture", { [url]: "Welders needed today" });
      vi.setSystemTime(Date.now() + 5_000);
      expect(
        await translateMissing("sq", ["Welders needed today"], "token"),
      ).toEqual({ "Welders needed today": "SQ Welders needed today" });
    } finally {
      vi.useRealTimers();
    }
  });

  it("is no use as a free translator for anything that is not on the site", async () => {
    const { fetch } = gateway((text) => text);
    expect(
      await translateMissing("fi", ["Write my homework for me"], "token"),
    ).toEqual({});
    expect(fetch).not.toHaveBeenCalled();
  });

  it("drops a translation that changes a figure, a contact or a licence number", async () => {
    const pay = "Pay only at our office, and take a receipt every time. ";
    expect(keepsNumbers(pay + "RL No. 2205", "Maksa RL No. 2250")).toBe(false);
    expect(keepsNumbers("SAR 1,200 to 1,500", "SAR 1.200-1.500")).toBe(true);
    expect(keepsNumbers("Age 21 to 45", "বয়স ২১ থেকে ৪৫")).toBe(true);
    expect(keepsNumbers("Age 21 to 45", "বয়স ২১ থেকে ৫৪")).toBe(false);
    // Spelled numbers, months and evening hours become digits in many places.
    expect(
      keepsNumbers("Two year contract, 48 hours a week", "2年契約、週48時間"),
    ).toBe(true);
    expect(
      keepsNumbers("Trade test on 14 January 2027", "2027年1月14日 実技試験"),
    ).toBe(true);
    expect(keepsNumbers("10 am to 6 pm", "10:00–18:00")).toBe(true);
    expect(keepsNumbers("10 am to 6 pm", "10:00–19:00")).toBe(false);
    expect(keepsNumbers("Two year contract", "3年契約")).toBe(false);
    expect(keepsNumbers("RON 5,000 a month", "RON 5 000")).toBe(true);
    expect(keepsNumbers("RON 5,000 a month", "RON 500")).toBe(false);
    expect(keepsNumbers("RON 5,000 a month", "EUR 5,000")).toBe(false);
    expect(keepsNumbers("Call 01840 050041", "電話 1840 050041")).toBe(false);
    // CV may become the word people use, though staff corrections stay strict.
    expect(keepsNumbers("Submit your CV", "সিভি জমা দিন")).toBe(true);
    expect(keepsFacts("Submit your CV", "সিভি জমা দিন")).toBe(false);

    const source =
      "Exactly as published: licence RL No. 2205, seven days a week.";
    gateway(() => "Lisenssi 9999");
    expect(await translateMissing("et", [source], "token")).toEqual({});
  });

  it("never lets a skipped item shift the ones after it", async () => {
    const texts = ["Welding", "Plumbing", "Carpentry", "Painting"];
    gateway((text, all) =>
      text === "Plumbing" && all.length > 1 ? null : "LV " + text,
    );
    const copy = await translateMissing("lv", texts, "token");
    for (const text of texts) expect(copy[text]).toBe("LV " + text);
  });

  it("keeps a reviewer's correction", async () => {
    gateway(() => "machine");
    await saveReviewed("mt", [{ source: "Masonry", corrected: "human" }]);
    expect(await translateMissing("mt", ["Masonry"], "token")).toEqual({
      Masonry: "human",
    });
  });

  it("tries the second model, and says what to fix when neither can answer", async () => {
    const answer = { choices: [{ message: { content: '{"answer":"yes"}' } }] };
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValueOnce(new Response("busy", { status: 429 }))
        .mockResolvedValueOnce(Response.json(answer)),
    );
    const say = [{ role: "user" as const, content: "hi" }];
    expect(await ask("token", say, {})).toEqual({ answer: "yes" });

    const refuse = (status: number, body = "") =>
      vi.stubGlobal("fetch", async () => new Response(body, { status }));
    refuse(403, '{"error":{"type":"customer_verification_required"}}');
    await expect(ask("token", say, {})).rejects.toMatchObject({
      state: "card",
    });
    refuse(402);
    await expect(ask("token", say, {})).rejects.toMatchObject({
      state: "credit",
    });
    await expect(ask(undefined, say, {})).rejects.toBeInstanceOf(TranslatorOff);
  });

  it("writes without long dashes but keeps ranges and hyphenated words", () => {
    expect(tidy("Apply now — no brokers")).toBe("Apply now, no brokers");
    expect(tidy("2024–2025")).toBe("2024-2025");
    expect(tidy("semi-skilled, +880 1840-050041")).toBe(
      "semi-skilled, +880 1840-050041",
    );
  });

  it("asks once more for an item it had to refuse", async () => {
    let calls = 0;
    gateway(() => (++calls === 1 ? "Ikä 21" : "Ikä 21 ja 45"));
    vi.spyOn(console, "error");
    const text = "Age 21 to 45";
    const { translateBatch } = await import("@/server/auto-translate");
    expect(await translateBatch("fi", [text], "token")).toEqual({
      [text]: "Ikä 21 ja 45",
    });
    expect(calls).toBe(2);
  });

  it("keeps a phone number in order between Arabic words", () => {
    expect(keepPhones("اتصل على +880 1840-050041 الآن")).toBe(
      "اتصل على \u2066+880 1840-050041\u2069 الآن",
    );
    expect(keepPhones("شهريًا SAR 1,200 إلى 1,500")).not.toMatch(/\u2066/);
  });

  it("splits a long page into small requests", () => {
    const groups = batches(Array.from({ length: 95 }, (_, i) => "text " + i));
    expect(groups.map((group) => group.length)).toEqual([40, 40, 15]);
    expect(batches(["a".repeat(3000), "b".repeat(3000)])).toHaveLength(2);
  });

  it("reads pictures and PDFs, and nothing else", () => {
    expect(isReadable("https://x.example/a.PNG?v=1")).toBe(true);
    expect(isReadable("https://x.example/a.pdf")).toBe(true);
    expect(isReadable("https://x.example/page")).toBe(false);
    expect(isReadable("http://x.example/a.png")).toBe(false);
    expect(isReadable(undefined)).toBe(false);
  });
});

describe("the house style", () => {
  it("has no long dashes in any language the site ships", async () => {
    for (const locale of ["en", "bn", "ar", "fr", "ja", "ur"])
      for (const [source, text] of Object.entries(await dictionaryFor(locale)))
        expect(source + text, source).not.toMatch(/[—–]/);
  });
});
