/**
 * The nightly run, set in `vercel.json` for 2 am in Dhaka: read new pictures,
 * then translate whatever is missing in every language.
 *
 * Vercel sends CRON_SECRET along when that setting exists, and then nobody else
 * can start it. Without it the address is open but harmless: it takes no input,
 * every sentence is translated once and saved, and it runs at most a few times
 * an hour whoever calls it.
 */

import {
  gatewayToken,
  translateEverything,
  TranslatorOff,
} from "./auto-translate";
import { CRON_SECRET, hasDatabase } from "./env";
import { readNewPictures } from "./pictures";
import { clearOldLimits, rateLimit, TooManyRequests } from "./rate-limit";

const LIMIT_MS = 240_000;

export async function runNightlyTranslation(request: Request) {
  const answer = (status: number, body: object) =>
    Response.json(body, {
      status,
      headers: { "cache-control": "no-store", "x-robots-tag": "noindex" },
    });
  if (
    CRON_SECRET &&
    request.headers.get("authorization") !== `Bearer ${CRON_SECRET}`
  )
    return answer(401, { ok: false });
  if (!hasDatabase) return answer(503, { ok: false });
  const deadline = Date.now() + LIMIT_MS;
  const token = gatewayToken(request.headers);
  try {
    await rateLimit("nightly", 6, 60, "everyone");
    await clearOldLimits();
    await readNewPictures(token, deadline);
    return answer(200, {
      ok: true,
      saved: await translateEverything(token, deadline),
    });
  } catch (error) {
    if (error instanceof TooManyRequests) return answer(429, { ok: false });
    console.error("The nightly translation stopped:", error);
    // "card", "credit" or "setup": what somebody has to fix in Vercel.
    const reason = error instanceof TranslatorOff ? error.state : "busy";
    return answer(503, { ok: false, reason });
  }
}
