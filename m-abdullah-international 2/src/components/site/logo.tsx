import { useLocale, useT, localePath } from "@/lib/i18n";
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
  const t = useT();
  return (
    <Link
      to={localePath("/", useLocale()) as "/"}
      dir="ltr"
      className={`@container block w-[22rem] min-w-0 max-w-full ${light ? "text-ink-foreground drop-shadow-sm" : "text-ink"}`}
    >
      <span className="grid grid-cols-[auto_1fr] items-center gap-x-2.5 gap-y-1 @min-[21.75rem]:gap-y-0">
        <img
          src={logoUrl}
          alt=""
          className="size-10 @min-[21.75rem]:row-span-2 @min-[21.75rem]:size-11"
          width={44}
          height={44}
        />
        <span
          lang="en"
          translate="no"
          className="font-display text-lg font-semibold leading-tight @min-[21.75rem]:text-xl"
        >
          M Abdullah{" "}
          <span className="@max-[21.75rem]:block @max-[21.75rem]:font-sans @max-[21.75rem]:text-[0.6875rem] @max-[21.75rem]:font-bold @max-[21.75rem]:uppercase @max-[21.75rem]:tracking-[0.16em]">
            International
          </span>
        </span>
        <span className="col-span-2 font-sans text-xs font-semibold leading-snug @min-[18rem]:text-[0.8125rem] @min-[21.75rem]:col-span-1">
          <bdi>{t("Govt. Approved Recruiting Agent")}</bdi>{" "}
          <bdi dir="ltr" translate="no" className="whitespace-nowrap">
            (RL No-2205)
          </bdi>
        </span>
      </span>
    </Link>
  );
}
