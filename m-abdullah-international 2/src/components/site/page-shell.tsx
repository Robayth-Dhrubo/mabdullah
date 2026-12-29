import { useLocalPath, useT } from "@/lib/i18n";
import type { ReactNode } from "react";

import { ActionLink, type Action } from "@/components/site/blocks";
import { Glow } from "@/components/site/glow";
import { Headline } from "@/components/site/headline";
import { Lattice } from "@/components/site/lattice";
import { ScrollCue } from "@/components/site/scroll-cue";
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
  accent,
  translateTitle = true,
  intro,
  breadcrumb,
  image,
  imageAlt = "",
  imagePosition = "center",
  whole,
  visual,
  facts,
  actions = [],
  overlap = false,
  opening,
  children,
}: {
  eyebrow?: string;
  title: string;
  /** The rest of the headline, on a line of its own in the logo's colours. */
  accent?: string;
  translateTitle?: boolean;
  intro?: string;
  breadcrumb?: string;
  /** A photograph beside the words, seen through the diamonds of the logo. */
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  /** The photograph in one piece, in this shape, instead of the diamonds. */
  whole?: string;
  /** Something else beside the words, instead of one photograph. */
  visual?: ReactNode;
  /** Up to four short facts, shown on the lower edge of the opening. */
  facts?: { label: string; value: ReactNode }[];
  actions?: (Action | null)[];
  /** The first card of the page sits on the opening. */
  overlap?: boolean;
  /** Something of the page's own, below the words of the opening. */
  opening?: ReactNode;
  children?: ReactNode;
}) {
  const t = useT();
  const localPath = useLocalPath();
  const credit = photoCredit(image);
  const crumbs = breadcrumb?.split(" / ").slice(1) ?? [];
  const buttons = actions.filter((action) => action !== null);
  const beside = Boolean(image || visual);
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader variant="overlay" />
      <section className="relative isolate overflow-hidden bg-background supports-[overflow:clip]:overflow-clip">
        <Glow from={beside ? "below" : "corners"} />
        <div
          className={`container-x ${
            beside
              ? "grid items-center gap-x-12 gap-y-10 pb-8 pt-36 sm:pt-40 lg:grid-cols-[1.08fr_1fr] lg:pt-44"
              : `flex flex-col items-center pt-40 text-center sm:pt-48 ${children ? "pb-8" : "pb-16 sm:pb-24"}`
          }`}
        >
          <div
            className={
              beside ? "min-w-0" : "flex max-w-4xl flex-col items-center"
            }
          >
            {crumbs.length > 0 &&
              crumbs.at(-1)?.toLowerCase() !== eyebrow?.toLowerCase() && (
                <p className="mb-4 text-sm text-muted-foreground">
                  <a href={localPath("/")} className="hover:underline">
                    {t("Home")}
                  </a>
                  {crumbs.map((label, index) => (
                    <span key={label}>
                      <span aria-hidden className="mx-2">
                        /
                      </span>
                      {index < crumbs.length - 1 && label === "About" ? (
                        <a
                          href={localPath("/about")}
                          className="hover:underline"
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
            {eyebrow && <p className="eyebrow text-primary">{t(eyebrow)}</p>}
            <h1
              className={`mt-5 text-balance leading-[1.04] ${
                beside
                  ? "max-w-2xl text-[clamp(2.6rem,5.3vw,5rem)]"
                  : "text-[clamp(2.6rem,6vw,5.25rem)]"
              }`}
            >
              {translateTitle ? (
                <Headline title={title} accent={accent} />
              ) : (
                <bdi translate="no">{title}</bdi>
              )}
            </h1>
            {intro && (
              <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-foreground/85 sm:text-xl">
                {t(intro)}
              </p>
            )}
            {buttons.length > 0 && (
              <div
                className={`mt-9 flex flex-wrap gap-3 ${beside ? "" : "justify-center"}`}
              >
                {buttons.map((action, i) => (
                  <ActionLink
                    key={action.href}
                    action={action}
                    tone={i ? "line" : "pill"}
                  />
                ))}
              </div>
            )}
          </div>
          {visual}
          {image && whole && (
            <img
              src={image}
              alt={imageAlt && t(imageAlt)}
              fetchPriority="high"
              className={`w-full rounded-[2rem] object-cover ${whole}`}
              style={{ objectPosition: imagePosition }}
            />
          )}
          {image && !whole && (
            <Lattice
              className="mx-auto w-full max-w-[38rem]"
              src={image}
              alt={imageAlt}
              position={imagePosition}
            />
          )}
          {facts && facts.length > 0 && (
            <dl
              className={`grid grid-cols-2 gap-x-6 gap-y-6 sm:flex sm:flex-wrap sm:gap-x-14 ${beside ? "lg:col-span-2 lg:mt-2" : "mt-12 justify-center text-center"}`}
            >
              {facts.map(({ label, value }) => (
                <div key={label} className="flex min-w-0 flex-col-reverse">
                  <dt className="mt-1 text-[0.9375rem] text-ink/80">
                    {t(label)}
                  </dt>
                  <dd className="font-display text-2xl font-medium leading-snug text-ink">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          )}
          {opening}
        </div>
        {children && (
          <ScrollCue
            className={`${overlap ? "mb-28 sm:mb-32" : ""} ${opening ? "scroll-cue-solid" : ""}`}
          />
        )}
        {credit && (
          <p className="container-x pb-4 text-end text-xs text-ink/75">
            <PhotoCreditLine credit={credit} />
          </p>
        )}
      </section>
      <main id="next" className="flex-1">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
