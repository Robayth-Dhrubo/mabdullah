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
      lang="en"
      translate="no"
      className={`@container block w-[20rem] min-w-0 max-w-full ${light ? "text-ink-foreground drop-shadow-sm" : "text-ink"}`}
    >
      <span className="grid grid-cols-[auto_1fr] items-center gap-x-2.5 gap-y-1 @min-[19.75rem]:gap-y-0">
        <img
          src={logoUrl}
          alt=""
          className="size-10 @min-[19.75rem]:row-span-2 @min-[19.75rem]:size-11"
          width={44}
          height={44}
        />
        <span className="font-display text-lg font-semibold leading-tight @min-[19.75rem]:text-xl">
          M Abdullah{" "}
          <span className="@max-[19.75rem]:block @max-[19.75rem]:font-sans @max-[19.75rem]:text-[0.6rem] @max-[19.75rem]:font-bold @max-[19.75rem]:uppercase @max-[19.75rem]:tracking-[0.22em]">
            International
          </span>
        </span>
        <span className="col-span-2 font-sans text-[10px] font-semibold leading-tight @max-[16rem]:tracking-[-0.015em] @min-[16rem]:text-[11px] @min-[19.75rem]:col-span-1">
          Govt. Approved Recruiting Agent{" "}
          <span className="whitespace-nowrap">(RL No-2205)</span>
        </span>
      </span>
    </Link>
  );
}
