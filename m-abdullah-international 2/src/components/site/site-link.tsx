import { useLocale, localePath } from "@/lib/i18n";
import { Link, useRouterState } from "@tanstack/react-router";
import type { ReactNode } from "react";

/** The page being read, without its language. */
export function useCurrentPath(): string {
  const path = useRouterState({ select: (state) => state.location.pathname });
  return localePath(path, "en").replace(/(?<=.)\/$/, "");
}

/** Whether a link leads to this page, or to the list this page belongs to. */
export const leadsHere = (to: string | null, path: string) =>
  to !== null && (path === to || path.startsWith(to + "/"));

/**
 * A navigation link driven by data rather than a literal route.
 *
 * The router types `to` against the generated route tree, which a value read
 * from `site-nav.ts` cannot satisfy, so the path is cast to one known literal.
 * Routing still resolves the real value at runtime. A link whose `to` is null
 * is a page that is designed but not built yet, and renders as plain text.
 */
export function SiteLink({
  to,
  className,
  children,
}: {
  to: string | null;
  className?: string;
  children: ReactNode;
}) {
  const locale = useLocale();
  const path = useCurrentPath();
  if (!to) {
    return (
      <span
        className={className}
        aria-disabled="true"
        title="Not published yet"
      >
        {children}
      </span>
    );
  }

  return (
    <Link
      to={localePath(to, locale) as "/"}
      // The router compares addresses, and English pages have two of them.
      aria-current={leadsHere(to, path) ? "page" : undefined}
      className={className}
    >
      {children}
    </Link>
  );
}
