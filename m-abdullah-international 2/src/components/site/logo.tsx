import { useLocale, localePath } from "@/lib/i18n";
import { Link } from "@tanstack/react-router";

import logoUrl from "@/assets/mabdullah-logo.png";

/**
 * Wordmark and mark, light on dark headers, dark on light surfaces.
 *
 * The mark is bundled from src/assets, so it is hashed and served with the
 * rest of the build. It used to be read from src/assets/*.asset.json, which is
 * only a pointer to Lovable's asset host and 404s on any other host — that was
 * the broken logo on Vercel. The unused pointer file is left in place because
 * Lovable maintains it.
 */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      to={localePath("/", useLocale()) as "/"}
      dir="ltr"
      className="flex min-w-0 items-center gap-3"
    >
      <img
        src={logoUrl}
        alt="M Abdullah International logo"
        className="h-11 w-11 shrink-0"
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
