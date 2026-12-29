import { afterEach, describe, expect, it, vi } from "vitest";

import { contentPolicy } from "@/lib/content-policy";
import { shareable, withSecurityHeaders } from "@/server";
import { forget, remembered } from "@/server/fresh";
import { count } from "@/server/rate-limit";

/** The `rate_limits` table, where every answer takes a moment to arrive. */
function table() {
  const rows = new Map<string, number>();
  const wait = () => new Promise((done) => setTimeout(done, Math.random() * 3));
  const db = {
    from: () => {
      const where: Record<string, unknown> = {};
      const key = () => where["bucket"] + "|" + where["window_start"];
      const filters = <T extends object>(end: T) => {
        const chain = Object.assign(end, {
          eq: (column: string, value: unknown) => {
            where[column] = value;
            return chain;
          },
        });
        return chain;
      };
      return {
        select: () =>
          filters({
            maybeSingle: async () => {
              const hits = rows.get(key());
              await wait();
              return {
                data: hits === undefined ? null : { hits },
                error: null,
              };
            },
          }),
        insert: async (row: { bucket: string; window_start: string }) => {
          await wait();
          const id = row.bucket + "|" + row.window_start;
          if (rows.has(id)) return { error: { code: "23505" } };
          rows.set(id, 1);
          return { error: null };
        },
        update: ({ hits }: { hits: number }) =>
          filters({
            select: async () => {
              await wait();
              if (rows.get(key()) !== where["hits"])
                return { data: [], error: null };
              rows.set(key(), hits);
              return { data: [{ hits }], error: null };
            },
          }),
      };
    },
  };
  return db as unknown as Parameters<typeof count>[0];
}

describe("limits", () => {
  it("lets no more than the limit through when everything arrives at once", async () => {
    const db = table();
    const answers = await Promise.all(
      Array.from({ length: 60 }, () => count(db, "staff-login:a", "now", 10)),
    );
    expect(answers.filter(Boolean).length).toBeLessThanOrEqual(10);
    expect(answers.filter(Boolean).length).toBeGreaterThan(0);
  });

  it("counts one after another exactly, and each visitor alone", async () => {
    const db = table();
    const answers = [];
    for (let i = 0; i < 5; i++) answers.push(await count(db, "a", "now", 3));
    expect(answers).toEqual([true, true, true, false, false]);
    expect(await count(db, "b", "now", 3)).toBe(true);
  });
});

describe("heavy traffic", () => {
  afterEach(() => {
    forget();
    vi.useRealTimers();
  });

  it("asks the database once for a crowd, and again after half a minute", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    const load = vi.fn(async () => "jobs");
    const crowd = Array.from({ length: 500 }, () =>
      remembered("jobs", load, true),
    );
    expect(new Set(await Promise.all(crowd))).toEqual(new Set(["jobs"]));
    expect(load).toHaveBeenCalledTimes(1);
    vi.setSystemTime(Date.now() + 31_000);
    await remembered("jobs", load, true);
    expect(load).toHaveBeenCalledTimes(2);
    forget(); // what saving in the dashboard does
    await remembered("jobs", load, true);
    expect(load).toHaveBeenCalledTimes(3);
  });

  it("does not hold on to a failure", async () => {
    const load = vi
      .fn()
      .mockRejectedValueOnce(new Error("down"))
      .mockResolvedValueOnce("back");
    await expect(remembered("x", load, true)).rejects.toThrow("down");
    expect(await remembered("x", load, true)).toBe("back");
  });

  it("copies only pages that are the same for everybody", () => {
    const page = (path: string, init: ResponseInit = {}, method = "GET") =>
      shareable(
        new Request("https://mabdint.com" + path, { method }),
        path,
        new Response("", {
          headers: { "content-type": "text/html; charset=utf-8" },
          ...init,
        }),
      );
    expect(page("/bn/jobs")).toBe(true);
    expect(page("/zh-Hant")).toBe(true);
    for (const path of ["/", "/jobs", "/admin", "/admin/applications", "/xx/a"])
      expect(page(path), path).toBe(false);
    expect(page("/bn/jobs", {}, "POST")).toBe(false);
    expect(page("/bn/none", { status: 404 })).toBe(false);
    expect(
      page("/bn", {
        headers: { "content-type": "text/html", "set-cookie": "a=b" },
      }),
    ).toBe(false);
  });
});

describe("what a page may do", () => {
  it("runs only its own scripts and sends nothing elsewhere", () => {
    const policy = contentPolicy("abc");
    expect(policy).toContain("script-src 'self' 'nonce-abc';");
    expect(policy).toContain("connect-src 'self';");
    expect(policy).toContain("frame-ancestors 'none'");
    expect(policy.match(/script-src[^;]*/)![0]).not.toMatch(/unsafe|\*|https:/);
  });

  it("sends the protective headers on the live site", () => {
    vi.stubEnv("VERCEL", "1");
    const { headers } = withSecurityHeaders(new Response(""), {
      hostname: "mabdint.com",
      pathname: "/admin",
    });
    for (const name of [
      "content-security-policy",
      "strict-transport-security",
      "x-frame-options",
      "x-content-type-options",
      "cross-origin-opener-policy",
    ])
      expect(headers.get(name), name).toBeTruthy();
    vi.unstubAllEnvs();
  });
});

describe("Supabase keys", () => {
  it("refuses a key with characters no key has", async () => {
    const { sendableKey } = await import("@/server/supabase");
    expect(sendableKey("sb_publishable_3v6Pi7gxl9KSDIQyn-VGjQ_Nd")).toBe(true);
    expect(
      sendableKey("eyJhbGciOiJIUzI1NiJ9.eyJyb2xlIjoiYW5vbiJ9.Et7Yw-E_s0U"),
    ).toBe(true);
    expect(sendableKey("eyJhbGciOi…")).toBe(false);
    expect(sendableKey("sb_publishable_•••••")).toBe(false);
    expect(sendableKey(undefined)).toBe(false);
  });
});
