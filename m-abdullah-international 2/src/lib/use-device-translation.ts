import { useCallback, useEffect, useMemo, useState } from "react";
import type { Locale } from "./language";
import {
  availability,
  canTranslate,
  keepsNumbers,
  sourceLanguage,
  startSession,
  translatePhrase,
  type DeviceSession,
} from "./device-translation";
import { translateRemotely } from "./remote-translation";

type State = "idle" | "working" | "pack" | "retry" | "fallback" | "translated";
type Copy = Record<string, string>;
export type DeviceTranslation = {
  status: State;
  request?: (text: string) => void;
  download?: () => void;
};
const idle: DeviceTranslation = { status: "idle" };

// A page only requests strings passed to its public copy helpers. Never read
// the DOM, user fields, file contents, URLs, reference numbers or staff records.
// Each translation belongs to the exact source.
//
// The site's own translator goes first: it works on every phone and saves the
// result for the next visitor. The browser's built-in one is the understudy.
/** The next request's worth of text: short enough to answer in seconds. */
function take(items: string[]) {
  let size = 0;
  let count = 0;
  while (count < items.length && count < 30 && (!count || size < 3000))
    size += items[count++]!.length;
  return items.splice(0, count);
}

export function useDeviceTranslation(locale: Locale, enabled: boolean) {
  const [copy, setCopy] = useState<Copy>({});
  const [status, setStatus] = useState<State>("idle");
  const queue = useMemo(() => {
    const seen = new Set<string>();
    // Keep only successful public phrases in the current tab. The exact
    // source is the key, so edited copy cannot reuse an obsolete result.
    const cacheKey = "mai.public.v1." + locale;
    let cache = new Map<string, string>();
    function restore() {
      try {
        cache = new Map(JSON.parse(sessionStorage.getItem(cacheKey) ?? "[]"));
      } catch {
        cache = new Map();
      }
    }
    function remember(additions: Copy) {
      for (const [source, result] of Object.entries(additions))
        cache.set(source, result);
      while (cache.size > 1000) cache.delete(cache.keys().next().value!);
      try {
        sessionStorage.setItem(cacheKey, JSON.stringify([...cache]));
      } catch {
        /* Storage is optional. */
      }
    }
    const waiting = new Map<string, string[]>();
    const sessions = new Map<string, DeviceSession>();
    const running = new Set<string>();
    const needsPack = new Set<string>();
    const retry = new Set<string>();
    let active = false,
      failed = false,
      siteTranslator = true;
    function update() {
      if (active)
        setStatus(
          needsPack.size
            ? "pack"
            : retry.size
              ? "retry"
              : running.size
                ? "working"
                : failed
                  ? "fallback"
                  : "translated",
        );
    }
    // Empties the queue through the site, a few requests at a time. Whatever is
    // left when the site cannot translate stays queued for the browser.
    async function askSite(items: string[]) {
      // Let the rest of the page add its sentences before the first request.
      await new Promise((done) => setTimeout(done, 20));
      while (active && siteTranslator && items.length) {
        const groups: string[][] = [];
        while (groups.length < 4 && items.length) groups.push(take(items));
        await Promise.all(
          groups.map(async (group) => {
            const { on, copy } = await translateRemotely(locale, group);
            if (!on) {
              siteTranslator = false;
              items.unshift(...group);
              return;
            }
            remember(copy);
            if (active) setCopy((previous) => ({ ...previous, ...copy }));
          }),
        );
      }
    }
    async function drain(from: string, gesture = false) {
      const items = waiting.get(from);
      if (
        !items?.length ||
        !active ||
        running.has(from) ||
        (!gesture && (needsPack.has(from) || retry.has(from)))
      )
        return;
      running.add(from);
      needsPack.delete(from);
      retry.delete(from);
      update();
      try {
        const cached: Copy = {};
        const uncached: string[] = [];
        for (const source of items) {
          const match = cache.get(source);
          if (typeof match === "string" && match && keepsNumbers(source, match))
            cached[source] = match;
          else uncached.push(source);
        }
        if (Object.keys(cached).length) {
          items.splice(0, items.length, ...uncached);
          setCopy((previous) => ({ ...previous, ...cached }));
          if (!items.length) return;
        }
        if (siteTranslator) {
          await askSite(items);
          if (!active || !items.length) return;
        }
        let session = sessions.get(from);
        if (!session) {
          if (!gesture) {
            const state = await availability(from, locale);
            if (!active) return;
            if (state === "unavailable")
              throw new Error("Unsupported language pair");
            if (state !== "available") {
              needsPack.add(from);
              return;
            }
          }
          try {
            session = await startSession(from, locale);
          } catch {
            // Pack downloads may fail transiently or need a fresh gesture.
            // Preserve the queue. Never download again without a click.
            if (active) retry.add(from);
            return;
          }
          if (!active) {
            session.destroy();
            return;
          }
          sessions.set(from, session);
        }
        let batch: Copy = {};
        while (active && items.length) {
          const source = items.shift()!;
          try {
            batch[source] = await translatePhrase(source, session);
          } catch {
            failed = true;
          }
          if (active && (Object.keys(batch).length >= 12 || !items.length)) {
            const additions = batch;
            remember(additions);
            setCopy((previous) => ({ ...previous, ...additions }));
            batch = {};
          }
        }
      } catch {
        failed = true;
        items.length = 0;
      } finally {
        running.delete(from);
        update();
      }
    }
    return {
      start() {
        active = true;
        if (enabled) restore();
        for (const from of waiting.keys()) void drain(from);
      },
      close() {
        active = false;
        for (const session of sessions.values()) session.destroy();
        sessions.clear();
      },
      request(text: string) {
        if (!enabled || seen.has(text) || !canTranslate(text, locale)) return;
        seen.add(text);
        const from = sourceLanguage(text);
        if (!waiting.has(from)) waiting.set(from, []);
        waiting.get(from)!.push(text);
        if (active) void drain(from);
      },
      download() {
        const from =
          needsPack.values().next().value ?? retry.values().next().value;
        if (from) void drain(from, true);
      },
    };
  }, [enabled, locale]);
  useEffect(() => {
    queue.start();
    return queue.close;
  }, [queue]);
  const device = useMemo<DeviceTranslation>(
    () =>
      enabled
        ? { request: queue.request, download: queue.download, status }
        : idle,
    [queue, enabled, status],
  );
  return { copy, device };
}

// Collect during render and dispatch only after React commits the page. This
// also catches newly displayed notices, menu labels and form validation errors.
export function useMissing(request?: DeviceTranslation["request"]) {
  const pending = useMemo(() => new Set<string>(), []);
  useEffect(() => {
    if (request) pending.forEach(request);
    pending.clear();
  });
  return useCallback(
    (text: string) => {
      if (request) pending.add(text);
    },
    [request, pending],
  );
}
