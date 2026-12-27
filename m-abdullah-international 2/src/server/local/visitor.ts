/** Who is asking, on hosting where the web server in front passes it along. */

import { localHost } from "./host";

/**
 * The visitor's internet address. The web server in front adds the address it
 * sees at the end of this list. Anything before that was typed by the visitor
 * and must not be believed, or one person could pretend to be thousands.
 */
export function visitorAddress(request: Request): string | null {
  const seen = request.headers.get("x-forwarded-for")?.split(",").pop()?.trim();
  if (seen) return seen.replace(/^::ffff:/i, "");
  // The server underneath knows the address of whoever connected to it.
  const { ip } = request as Request & { ip?: string };
  return ip?.replace(/^::ffff:/i, "") || null;
}

/** Null when it is unknown. The browser's own language then decides. */
export function visitorCountry(request: Request): string | null {
  const address = visitorAddress(request);
  try {
    return (address && localHost().country?.(address)) || null;
  } catch {
    return null;
  }
}
