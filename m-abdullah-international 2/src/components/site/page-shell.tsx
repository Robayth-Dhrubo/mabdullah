import { useT } from "@/lib/i18n";
import type { ReactNode } from "react";

import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

/**
 * Standard page frame: header, a dark page-header band carrying the title,
 * then the page body and the footer.
 *
 * The Figma designs put a photograph behind this band on most pages. The
 * photographs are placeholders until the company supplies real ones, so the
 * band is a flat colour for now.
 */
export function PageShell({
  eyebrow,
  title,
  translateTitle = true,
  intro,
  breadcrumb,
  children,
}: {
  eyebrow?: string;
  title: string;
  translateTitle?: boolean;
  intro?: string;
  breadcrumb?: string;
  children?: ReactNode;
}) {
  const t = useT();
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <section className="bg-ink pb-7 pt-4 sm:pb-10 sm:pt-7 lg:pb-12">
        <div className="container-x space-y-3">
          {breadcrumb &&
            breadcrumb.split(" / ").at(-1)?.toLowerCase() !==
              eyebrow?.toLowerCase() && (
              <p className="hidden text-sm text-ink-foreground/85 sm:block">
                {t(breadcrumb)}
              </p>
            )}
          {eyebrow && <p className="eyebrow text-cyan">{t(eyebrow)}</p>}
          <h1 className="max-w-3xl text-balance font-display text-3xl font-semibold leading-tight text-ink-foreground sm:text-4xl lg:text-5xl">
            {translateTitle ? t(title) : <bdi translate="no">{title}</bdi>}
          </h1>
          {intro && (
            <p className="max-w-2xl text-base leading-relaxed text-ink-foreground/90">
              {t(intro)}
            </p>
          )}
        </div>
      </section>
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}

/**
 * Body for a page whose design exists in Figma but whose build has not started.
 * Keeps the navigation honest: every menu link resolves to a real page.
 */
export function NotBuiltYet({ figmaFrame }: { figmaFrame: string }) {
  return (
    <div className="container-x py-20">
      <div className="max-w-2xl rounded-2xl border bg-card p-8">
        <p className="eyebrow text-muted-foreground">
          In the design, not yet built
        </p>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          This page is designed in Figma as{" "}
          <span className="font-medium text-ink">{figmaFrame}</span> and is
          waiting on its build slice. The route exists so the navigation works
          end to end.
        </p>
      </div>
    </div>
  );
}
