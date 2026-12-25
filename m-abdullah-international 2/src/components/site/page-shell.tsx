import { useLocalPath, useT } from "@/lib/i18n";
import type { ReactNode } from "react";

import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

/** Shared public page introduction and content. */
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
  const localPath = useLocalPath();
  const crumbs = breadcrumb?.split(" / ").slice(1) ?? [];
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      <section className="page-intro relative isolate overflow-hidden bg-ink pb-7 pt-4 sm:pb-10 sm:pt-7 lg:pb-12">
        <div className="container-x space-y-3">
          {crumbs.length > 0 &&
            crumbs.at(-1)?.toLowerCase() !== eyebrow?.toLowerCase() && (
              <p className="hidden text-sm text-ink-foreground/85 sm:block">
                <a
                  href={localPath("/")}
                  className="hover:underline hover:text-cyan"
                >
                  {t("Home")}
                </a>
                {crumbs.map((label, index) => (
                  <span key={label}>
                    <span aria-hidden className="mx-2 text-cyan/70">
                      /
                    </span>
                    {index < crumbs.length - 1 && label === "About" ? (
                      <a
                        href={localPath("/about")}
                        className="hover:underline hover:text-cyan"
                      >
                        {t(label)}
                      </a>
                    ) : (
                      t(label)
                    )}
                  </span>
                ))}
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
