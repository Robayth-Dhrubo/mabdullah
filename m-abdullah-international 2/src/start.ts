import {
  createStart,
  createCsrfMiddleware,
  createMiddleware,
} from "@tanstack/react-start";

import { contentPolicy } from "./lib/content-policy";
import { renderErrorPage } from "./lib/error-page";

const errorMiddleware = createMiddleware().server(async ({ next }) => {
  try {
    return await next();
  } catch (error) {
    if (error != null && typeof error === "object" && "statusCode" in error) {
      throw error;
    }
    console.error(error);
    return new Response(renderErrorPage(), {
      status: 500,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
});

// A new number for every response. The router puts it on the page's own scripts.
const scriptPolicy = createMiddleware().server(async ({ next }) => {
  const nonce = crypto.randomUUID().replaceAll("-", "");
  const result = await next({ context: { nonce } });
  // The Lovable editor adds scripts of its own to its preview.
  if (process.env["VERCEL"] || process.env["SITE_ADDRESS"])
    result.response.headers.set(
      "Content-Security-Policy",
      contentPolicy(nonce),
    );
  return result;
});

// Start installs this automatically when src/start.ts is absent; defining the
// file opts out, so re-add it explicitly to keep server functions protected
// from cross-site requests.
const csrfMiddleware = createCsrfMiddleware({
  filter: (ctx) => ctx.handlerType === "serverFn",
  // For browsers too old to say where a request comes from. On the company's
  // own hosting the web server in front speaks https and this one does not, so
  // the address in the request is not the one in the browser.
  origin: (origin, ctx) =>
    origin === (process.env["SITE_ADDRESS"] || new URL(ctx.request.url).origin),
});

// requestMiddleware runs on every request; functionMiddleware only on server functions, where
// client sendContext is unvalidated input. Append to these arrays, never replace them.
// Enabling Lovable Cloud adds functionMiddleware: [attachSupabaseAuth], the bearer token that
// requireSupabaseAuth server functions need. Add it by hand only if Lovable Cloud or a
// user-managed Supabase project is connected, no middleware here sets Authorization, and the
// project did not intentionally replace it.
export const startInstance = createStart(() => ({
  requestMiddleware: [errorMiddleware, scriptPolicy, csrfMiddleware],
}));
