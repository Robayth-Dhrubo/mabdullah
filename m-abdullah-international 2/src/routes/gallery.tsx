import * as Dialog from "@radix-ui/react-dialog";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { useState } from "react";

import cover from "@/assets/company/saudi-departure.jpg";
import { Band, Head, PageClosing } from "@/components/site/blocks";
import { Flag } from "@/components/site/flag";
import { PageShell } from "@/components/site/page-shell";
import { PictureInLanguage } from "@/components/site/poster";
import { companyPhotos, photoGroups } from "@/lib/company-life";
import type { MediaAsset } from "@/lib/domain";
import { useLocale, useT } from "@/lib/i18n";
import { usePageData } from "@/lib/page-data";
import { galleryLoader } from "@/lib/page-loaders";
import { useSiteSettings } from "@/lib/use-settings";

export const Route = createFileRoute("/gallery")({
  loader: galleryLoader,
  head: () => ({
    meta: [
      { title: "Photo & Video Gallery | M Abdullah International" },
      {
        name: "description",
        content:
          "Departures, workers on site, interviews and the office: real photographs from M Abdullah International.",
      },
    ],
  }),
  component: GalleryPage,
});

const ALL = "All";

type Picture = {
  key: string;
  group: string;
  src: string;
  caption: string;
  when?: string;
  country?: string;
  video?: string;
  size?: { width: number; height: number };
  asset?: MediaAsset;
};

/** What the office uploads comes first, then the photographs in the site. */
function pictures(assets: MediaAsset[]): Picture[] {
  return [
    ...assets.map((asset) => ({
      key: asset.id,
      group: asset.category
        .replaceAll("_", " ")
        .replace(/^./, (letter) => letter.toUpperCase()),
      src: asset.url,
      caption: asset.caption || asset.alt,
      asset,
      ...(asset.videoUrl ? { video: asset.videoUrl } : {}),
    })),
    ...companyPhotos.map(({ photo, width, height, ...rest }) => ({
      ...rest,
      key: photo,
      src: photo,
      size: { width, height },
    })),
  ];
}

export function GalleryPage() {
  const t = useT();
  const number = new Intl.NumberFormat(useLocale());
  const { facebook, instagram } = useSiteSettings();
  const all = pictures(usePageData<LoaderData>());
  const [group, setGroup] = useState(ALL);
  const [open, setOpen] = useState<number | null>(null);

  const groups = [
    ...new Set([
      ...all.filter((item) => item.asset).map((item) => item.group),
      ...photoGroups,
    ]),
  ];
  const shown = all.filter((item) => group === ALL || item.group === group);
  // Posters with words are translated in place, so they never open larger.
  const large = shown.filter((item) => !item.asset?.words || item.video);
  const current = open === null ? undefined : large[open];
  const step = (by: number) =>
    setOpen((index) =>
      index === null ? null : (index + by + large.length) % large.length,
    );

  return (
    <PageShell
      eyebrow="Gallery"
      title="Real people,"
      accent="real departures."
      intro="Our workers, our office and the days they left, in photographs and video."
      image={cover}
      imagePosition="50% 12%"
    >
      <Band>
        <div className="flex flex-wrap gap-2">
          {[ALL, ...groups].map((option) => {
            const count =
              option === ALL
                ? all.length
                : all.filter((item) => item.group === option).length;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setGroup(option)}
                aria-pressed={group === option}
                className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-5 text-sm font-semibold transition-colors ${
                  group === option
                    ? "border-ink bg-ink text-background"
                    : "bg-card text-ink hover:border-primary/40"
                }`}
              >
                {t(option)}
                <span
                  className={
                    group === option
                      ? "text-background/70"
                      : "text-muted-foreground"
                  }
                >
                  {number.format(count)}
                </span>
              </button>
            );
          })}
        </div>

        <ul className="mt-8 gap-6 sm:columns-2 lg:columns-3">
          {shown.map((item) => (
            <li key={item.key} className="mb-8 break-inside-avoid">
              {item.asset?.words && !item.video ? (
                <div className="rounded-[1.5rem] bg-secondary p-4">
                  <PictureInLanguage
                    url={item.src}
                    words={item.asset.words}
                    boxes={item.asset.boxes}
                    alt={t(item.asset.alt)}
                  />
                  <p className="mt-4 font-semibold text-ink">
                    {t(item.caption)}
                  </p>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setOpen(large.indexOf(item))}
                  className="group block w-full rounded-[1.5rem] text-start"
                >
                  <span className="relative block overflow-hidden rounded-[1.5rem]">
                    <img
                      src={item.src}
                      alt=""
                      {...item.size}
                      loading="lazy"
                      decoding="async"
                      className="h-auto min-h-56 w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                    />
                    {item.video && (
                      <span className="absolute end-4 top-4 grid size-12 place-items-center rounded-full bg-white text-deep">
                        <Play aria-hidden className="size-5 fill-current" />
                      </span>
                    )}
                  </span>
                  <span className="flex items-start gap-3 px-1 pt-3.5">
                    {item.country && (
                      <Flag
                        country={item.country}
                        size={24}
                        className="!ring-border mt-1"
                      />
                    )}
                    <span className="min-w-0">
                      <span className="block font-display text-lg leading-snug text-ink group-hover:text-primary">
                        {t(item.caption)}
                      </span>
                      {item.when && (
                        <span className="mt-0.5 block text-sm text-muted-foreground">
                          {t(item.when)}
                        </span>
                      )}
                    </span>
                  </span>
                </button>
              )}
            </li>
          ))}
        </ul>
      </Band>

      <Dialog.Root
        open={!!current}
        onOpenChange={(isOpen) => !isOpen && setOpen(null)}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-deep/95" />
          <Dialog.Content
            aria-describedby={undefined}
            onKeyDown={(event) => {
              const rtl = document.documentElement.dir === "rtl" ? -1 : 1;
              if (event.key === "ArrowRight") step(rtl);
              if (event.key === "ArrowLeft") step(-rtl);
            }}
            className="fixed inset-0 z-50 flex flex-col p-4 text-white outline-none sm:p-8"
          >
            <Dialog.Close
              aria-label={t("Close")}
              className="ms-auto grid size-12 shrink-0 place-items-center rounded-full bg-white/10 hover:bg-white/20"
            >
              <X aria-hidden className="size-5" />
            </Dialog.Close>
            {current && (
              <>
                <div className="relative my-4 min-h-0 flex-1">
                  <img
                    src={current.src}
                    alt=""
                    className="absolute inset-0 h-full w-full object-contain"
                  />
                </div>
                <div className="mx-auto flex w-full max-w-4xl flex-wrap items-center gap-4">
                  <div className="min-w-0 flex-1 basis-60">
                    <Dialog.Title className="font-display text-xl font-normal leading-snug !text-white sm:text-2xl">
                      {t(current.caption)}
                    </Dialog.Title>
                    <p className="mt-1 text-white/65">
                      {current.when && t(current.when)}
                    </p>
                  </div>
                  {current.video && (
                    <a
                      href={current.video}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 font-semibold text-deep"
                    >
                      <Play aria-hidden className="size-4 fill-current" />
                      {t("Watch video")}
                    </a>
                  )}
                  {large.length > 1 && (
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => step(-1)}
                        aria-label={t("Previous photo")}
                        className="grid size-12 place-items-center rounded-full bg-white/10 hover:bg-white/20"
                      >
                        <ChevronLeft
                          aria-hidden
                          className="size-5 rtl:-scale-x-100"
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => step(1)}
                        aria-label={t("Next photo")}
                        className="grid size-12 place-items-center rounded-full bg-white/10 hover:bg-white/20"
                      >
                        <ChevronRight
                          aria-hidden
                          className="size-5 rtl:-scale-x-100"
                        />
                      </button>
                    </div>
                  )}
                </div>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      {(facebook || instagram) && (
        <Band tone="ink">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <Head
              light
              eyebrow="More on social media"
              small
              title="Follow the next departure."
            />
            <div className="flex flex-wrap gap-3">
              {[
                ["Facebook", facebook],
                ["Instagram", instagram],
              ].map(
                ([name, href], i) =>
                  href && (
                    <a
                      key={name}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      translate="no"
                      className={`inline-flex min-h-12 items-center gap-2.5 rounded-full px-6 font-semibold ${i ? "border border-white/30 hover:border-white" : "bg-white text-deep hover:bg-white/90"}`}
                    >
                      {name} <ArrowUpRight aria-hidden className="size-4" />
                    </a>
                  ),
              )}
            </div>
          </div>
        </Band>
      )}

      <PageClosing
        title="Your photo"
        accent="could be next."
        actions={[
          { label: "Browse job circulars", href: "/jobs" },
          { label: "Submit your CV", href: "/apply" },
        ]}
      />
    </PageShell>
  );
}

type LoaderData = Awaited<ReturnType<typeof galleryLoader>>;
