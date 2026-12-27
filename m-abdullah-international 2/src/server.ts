import {
  isLocale,
  isPublicEntry,
  localePath,
  preferredLanguage,
} from "./lib/language";
import { oldSiteRedirect } from "./lib/old-site";
import "./lib/error-capture";

import { contentPolicy } from "./lib/content-policy";
import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { serveFile } from "./server/local/files";
import { isLocal, localHost } from "./server/local/host";
import { visitorCountry } from "./server/local/visitor";
import { buildRobots, buildSitemap } from "./server/sitemap";

type ServerEntry = {
  fetch: (
    request: Request,
    env: unknown,
    ctx: unknown,
  ) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(
  response: Response,
): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(
    consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`),
  );
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as {
      unhandled?: unknown;
      message?: unknown;
    };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

/**
 * A page whose address names its language is the same for everybody, so
 * Vercel's network may answer with a copy for a minute. A post that goes round
 * Facebook then costs one request a minute instead of thousands, and if the
 * database is down the copy stays up. Everything else depends on who is asking.
 */
export function shareable(request: Request, path: string, response: Response) {
  return (
    request.method === "GET" &&
    response.status === 200 &&
    /^\/[a-z]{2,3}(?:-[A-Za-z]{2,4})?(?:\/|$)/.test(path) &&
    isLocale(path.split("/")[1]) &&
    !response.headers.has("set-cookie") &&
    (response.headers.get("content-type") ?? "").startsWith("text/html")
  );
}

/**
 * Headers for every page the server renders. Framing is refused only on the
 * deployed site, because the Lovable editor previews the app inside a frame.
 */
export function withSecurityHeaders(
  response: Response,
  { hostname, pathname }: Pick<URL, "hostname" | "pathname">,
) {
  const { headers } = response;
  // Search engines should list the company's own domain, not the address
  // Vercel hands out alongside it, nor the one the site is being tried out at.
  if (hostname.endsWith(".vercel.app") || /^(new|test)\./.test(hostname))
    headers.set("X-Robots-Tag", "noindex, nofollow");
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set(
    "Referrer-Policy",
    pathname.startsWith("/admin")
      ? "no-referrer"
      : "strict-origin-when-cross-origin",
  );
  headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=(), payment=()",
  );
  if (process.env["VERCEL"] || isLocal) {
    headers.set("X-Frame-Options", "DENY");
    if (!headers.has("Content-Security-Policy"))
      headers.set("Content-Security-Policy", contentPolicy());
    headers.set("Strict-Transport-Security", "max-age=63072000");
    headers.set("Cross-Origin-Opener-Policy", "same-origin");
  }
  return response;
}

// Hosting compresses every response at the edge. Never compress a body (gzip, brotli,
// CompressionStream) or set content-encoding here or in a server route: the body gets encoded
// twice and renders garbled.
export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      // Crawler files are served here rather than as static assets: the sitemap
      // has to list the live job circulars, which only the database knows.
      const url = new URL(request.url);
      if (isLocal && url.pathname.startsWith("/files/"))
        return await serveFile(request);
      const address = isLocal ? localHost().address : url.origin;
      const moved = oldSiteRedirect(url.pathname);
      if (moved)
        return new Response(null, {
          status: 301,
          headers: { location: moved },
        });
      if (
        isPublicEntry(url.pathname) &&
        (request.method === "GET" || request.method === "HEAD")
      ) {
        const lang = preferredLanguage(
          request.headers,
          isLocal ? visitorCountry(request) : undefined,
        );
        if (lang !== "en")
          return new Response(null, {
            status: 302,
            headers: {
              location: localePath(url.pathname + url.search, lang),
              "cache-control": "private, no-store",
              Vary: "Cookie, Accept-Language, X-Vercel-IP-Country",
            },
          });
      }
      if (url.pathname === "/tasks/translate") {
        const { runNightlyTranslation } = await import("./server/nightly");
        return runNightlyTranslation(request);
      }
      if (url.pathname === "/sitemap.xml") {
        return new Response(await buildSitemap(address), {
          headers: {
            "content-type": "application/xml; charset=utf-8",
            "cache-control": "public, max-age=3600",
          },
        });
      }
      if (url.pathname === "/robots.txt") {
        return new Response(buildRobots(address), {
          headers: {
            "content-type": "text/plain; charset=utf-8",
            "cache-control": "public, max-age=86400",
          },
        });
      }

      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      const result = await normalizeCatastrophicSsrResponse(response);
      if (
        isPublicEntry(url.pathname) ||
        url.pathname.startsWith("/admin") ||
        url.pathname.startsWith("/_serverFn/")
      )
        result.headers.set("cache-control", "private, no-store");
      else if (shareable(request, url.pathname, result))
        result.headers.set(
          "cache-control",
          "public, max-age=0, s-maxage=60, stale-while-revalidate=60, stale-if-error=3600",
        );
      if (isPublicEntry(url.pathname))
        result.headers.append(
          "Vary",
          "Cookie, Accept-Language, X-Vercel-IP-Country",
        );
      return withSecurityHeaders(result, url);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
