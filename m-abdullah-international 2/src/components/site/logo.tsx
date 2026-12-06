import { Link } from "@tanstack/react-router";

import logo from "@/assets/mabdullah-logo.png.asset.json";

/** Wordmark and mark, light on dark headers, dark on light surfaces. */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="flex min-w-0 items-center gap-3">
      <img
        src={logo.url}
        alt="M Abdullah International logo"
        className="h-11 w-11 shrink-0 rounded-lg"
        width={44}
        height={44}
      />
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
