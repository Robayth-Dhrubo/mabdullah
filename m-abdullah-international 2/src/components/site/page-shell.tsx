import { useLocalPath, useT } from "@/lib/i18n";
import type { ReactNode } from "react";

import { ActionLink, type Action } from "@/components/site/blocks";
import { photoCredit, type PhotoCredit } from "@/lib/photo-credits";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

/** Photographer and licence, linked to the original and to the terms. */
export function PhotoCreditLine({ credit }: { credit: PhotoCredit }) {
  return (
    <bdi dir="ltr" translate="no">
      <a
        className="hover:underline"
        href={credit.source}
        target="_blank"
        rel="noreferrer noopener"
      >
        © {credit.by}
      </a>
      ,{" "}
      <a
        className="hover:underline"
        href={credit.licenceUrl}
        target="_blank"
        rel="license noreferrer noopener"
      >
        {credit.licence}
      </a>
    </bdi>
  );
}

/** Shared public page introduction and content. */
export function PageShell({
  eyebrow,
  title,
  translateTitle = true,
  intro,
  breadcrumb,
  image,
  imagePosition = "center",
  facts,
  actions = [],
  overlap = false,
  children,
}: {
  eyebrow?: string;
  title: string;
  translateTitle?: boolean;
  intro?: string;
  breadcrumb?: string;
  /** A photograph turns the plain title band into a homepage-style opening. */
  image?: string;
  imagePosition?: string;
  /** Up to four short facts, shown on the lower edge of the photograph. */
  facts?: { label: string; value: ReactNode }[];
  actions?: (Action | null)[];
  /** The first card of the page sits on the band, so its map fades out below. */
  overlap?: boolean;
  children?: ReactNode;
}) {
  const t = useT();
  const localPath = useLocalPath();
  const credit = photoCredit(image);
  const crumbs = breadcrumb?.split(" / ").slice(1) ?? [];
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader />
      {image ? (
        <section className="relative isolate overflow-hidden bg-ink text-white">
          <img
            src={image}
            alt=""
            decoding="async"
            fetchPriority="high"
            style={{ objectPosition: imagePosition }}
            className="absolute inset-y-0 end-0 -z-20 h-full w-full object-cover lg:w-[64%]"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink via-ink/85 to-ink/60 lg:hidden" />
          <div className="absolute inset-0 -z-10 hidden bg-linear-to-r from-ink from-36% via-ink/75 via-58% to-ink/10 lg:block rtl:bg-linear-to-l" />
          {facts && (
            <div className="absolute inset-x-0 bottom-0 -z-10 hidden h-44 bg-linear-to-t from-ink via-ink/70 to-transparent lg:block" />
          )}
          <div className="container-x pb-8 pt-24 sm:pt-28 lg:pb-10 lg:pt-24">
            {eyebrow && <p className="eyebrow text-cyan">{t(eyebrow)}</p>}
            <h1 className="mt-4 max-w-2xl text-balance text-[clamp(2.35rem,5vw,4.25rem)] font-normal leading-[1.04] !text-white">
              {translateTitle ? t(title) : <bdi translate="no">{title}</bdi>}
            </h1>
            {intro && (
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/80">
                {t(intro)}
              </p>
            )}
            {actions.length > 0 && (
              <div className="mt-7 flex flex-wrap gap-3">
                {actions
                  .filter((action) => action !== null)
                  .map((action, i) => (
                    <ActionLink
                      key={action.href}
                      action={action}
                      tone={i ? "outline" : "white"}
                    />
                  ))}
              </div>
            )}
            {facts && facts.length > 0 ? (
              <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/20 pt-6 lg:mt-16 lg:flex lg:gap-x-14">
                {facts.map(({ label, value }) => (
                  <div key={label} className="flex min-w-0 flex-col-reverse">
                    <dt className="mt-1 text-sm text-white/65">{t(label)}</dt>
                    <dd className="font-display text-xl leading-snug lg:text-2xl">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : (
              <div className="pb-4 lg:pb-10" />
            )}
          </div>
          {credit && (
            <p className="absolute bottom-3 end-3 rounded-full bg-ink/60 px-3 py-1 text-xs text-white/85">
              <PhotoCreditLine credit={credit} />
            </p>
          )}
        </section>
      ) : (
        <section className="page-intro relative isolate overflow-hidden bg-ink pb-7 pt-4 sm:pb-10 sm:pt-7 lg:pb-12">
          {overlap && (
            <div className="absolute inset-x-0 bottom-0 -z-1 h-28 bg-linear-to-t from-ink to-transparent" />
          )}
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
      )}
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
