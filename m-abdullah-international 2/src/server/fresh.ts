/**
 * Public reads, answered from memory for half a minute.
 *
 * Every page needs the same settings, jobs and translations. Asking the
 * database again for each visitor makes a busy hour slow and a flood of
 * requests an outage. The dashboard never reads through here, and saving there
 * forgets everything, so staff see their own changes at once.
 */

import { hasDatabase } from "./env";

const KEEP_MS = 30_000;
// Addresses and languages are typed by visitors, so the number is limited.
const MOST = 400;

type Kept = { until: number; value: Promise<unknown> };
const kept = new Map<string, Kept>();

export function remembered<T>(
  key: string,
  load: () => Promise<T>,
  on = hasDatabase,
): Promise<T> {
  if (!on) return load();
  const now = Date.now();
  const known = kept.get(key);
  if (known && known.until > now) return known.value as Promise<T>;
  // Kept before it has arrived, so a hundred visitors at once ask only once.
  const value = load();
  const entry = { until: now + KEEP_MS, value };
  kept.delete(key);
  kept.set(key, entry);
  if (kept.size > MOST) kept.delete(kept.keys().next().value!);
  value.catch(() => kept.get(key) === entry && kept.delete(key));
  return value;
}

export function forget() {
  kept.clear();
}
