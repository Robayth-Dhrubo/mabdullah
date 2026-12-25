import { isPublicEntry, localePath, preferredLanguage } from "./lib/language";
import { oldSiteRedirect } from "./lib/old-site";
import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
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
 * Headers for every page the server renders. Framing is refused only on the
 * deployed site, because the Lovable editor previews the app inside a frame.
 */
export function withSecurityHeaders(
  response: Response,
  { hostname, pathname }: Pick<URL, "hostname" | "pathname">,
) {
  const { headers } = response;
  // Search engines should list the company's own domain, not the address
  // Vercel hands out alongside it.
  if (hostname.endsWith(".vercel.app"))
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
  if (process.env["VERCEL"]) {
    headers.set("X-Frame-Options", "DENY");
    headers.set(
      "Content-Security-Policy",
      "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'",
    );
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
        const lang = preferredLanguage(request.headers);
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
        return new Response(await buildSitemap(url.origin), {
          headers: {
            "content-type": "application/xml; charset=utf-8",
            "cache-control": "public, max-age=3600",
          },
        });
      }
      if (url.pathname === "/robots.txt") {
        return new Response(buildRobots(url.origin), {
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
