import { Link } from "@tanstack/react-router";
import { useState } from "react";

import logo from "@/assets/mabdullah-logo.png.asset.json";

/**
 * Wordmark and mark, light on dark headers, dark on light surfaces.
 *
 * The mark's bytes are not in this repository — src/assets/*.asset.json is a
 * pointer to Lovable's own asset host, and that path 404s anywhere else, which
 * is why the logo broke on Vercel. Until the real file is committed, a failed
 * load falls back to a drawn monogram rather than a broken-image icon.
 *
 * To fix it permanently: export the PNG from Lovable, save it as
 * src/assets/mabdullah-logo.png, and replace the import above with
 * `import logoUrl from "@/assets/mabdullah-logo.png";`.
 */
export function Logo({ light = false }: { light?: boolean }) {
  const [failed, setFailed] = useState(false);

  return (
    <Link to="/" className="flex min-w-0 items-center gap-3">
      {failed || !logo.url ? (
        <Monogram light={light} />
      ) : (
        <img
          src={logo.url}
          alt="M Abdullah International logo"
          className="h-11 w-11 shrink-0 rounded-lg"
          width={44}
          height={44}
          onError={() => setFailed(true)}
        />
      )}
      <span className="min-w-0 leading-tight">
        <span
          className={`block truncate font-display text-lg font-semibold ${
            light ? "text-ink-foreground" : "text-ink"
          }`}
        >
          M Abdullah
        </span>
        <span
          className={`eyebrow block !text-[0.6rem] ${
            light ? "text-ink-foreground/70" : "text-muted-foreground"
          }`}
        >
          International
        </span>
      </span>
    </Link>
  );
}

/** Drawn, not loaded, so it cannot 404. */
function Monogram({ light }: { light: boolean }) {
  return (
    <span
      aria-hidden
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg font-display text-base font-semibold ${
        light ? "bg-ink-foreground/15 text-ink-foreground" : "bg-primary text-primary-foreground"
      }`}
    >
      MA
    </span>
  );
}
