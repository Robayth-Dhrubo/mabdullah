import { galleryLoader } from "@/lib/page-loaders";
import { usePageData } from "@/lib/page-data";
import { createFileRoute } from "@tanstack/react-router";
import { ImageIcon } from "lucide-react";

import { useLocalized } from "@/lib/i18n";
import { PageShell } from "@/components/site/page-shell";
import { NoteBand, Section, SectionHead } from "@/components/site/section";
import {
  awaitedMedia as rawAwaitedMedia,
  galleryCategories as rawGalleryCategories,
} from "@/lib/media";
import { getGallery } from "@/api/public";
import { slugify } from "@/lib/utils";

export const Route = createFileRoute("/gallery")({
  loader: galleryLoader,
  head: () => ({
    meta: [
      { title: "Photo & Video Gallery — M Abdullah International" },
      {
        name: "description",
        content:
          "Approved photographs and videos of the offices, the training centre, recruitment activity and company events.",
      },
    ],
  }),
  component: GalleryPage,
});

export function GalleryPage() {
  const awaitedMedia = useLocalized(rawAwaitedMedia);
  const galleryCategories = useLocalized(rawGalleryCategories);
  const assets = usePageData<LoaderData>();

  // Group what the office has uploaded under the category headings, matching
  // on the slug of the heading so a renamed label does not orphan photographs.
  const byCategory = new Map<string, typeof assets>();
  for (const asset of assets) {
    const existing = byCategory.get(asset.category) ?? [];
    existing.push(asset);
    byCategory.set(asset.category, existing);
  }

  return (
    <PageShell
      breadcrumb="Home / Gallery"
      eyebrow="Gallery"
      title="The offices, the centre and the work."
      intro="Photographs and videos of our own premises and activity, grouped so you can find what you are looking for."
    >
      <Section>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {galleryCategories.map((category) => {
            const key = slugify(category.name).replace(/-/g, "_");
            const photos = byCategory.get(key) ?? [];
            const cover = photos[0];
            return (
              <article
                key={category.name}
                className="overflow-hidden rounded-2xl border bg-card"
              >
                {cover?.url ? (
                  <img
                    src={cover.url}
                    alt={cover.alt || category.name}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-[4/3] items-center justify-center bg-secondary">
                    <div className="text-center">
                      <ImageIcon
                        className="mx-auto h-7 w-7 text-muted-foreground/60"
                        strokeWidth={1.5}
                      />
                      <p className="mt-2 text-xs text-muted-foreground">
                        Awaiting photographs
                      </p>
                    </div>
                  </div>
                )}
                <div className="p-6">
                  <h2 className="font-display text-lg font-semibold text-ink">
                    {category.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {category.body}
                  </p>
                  {photos.length > 1 ? (
                    <p className="mt-3 text-xs text-muted-foreground">
                      {photos.length} photographs
                    </p>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      <Section tone="surface">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <SectionHead
              eyebrow="Status"
              title="Waiting on the original files."
              intro="The company profile contains some images, but at a resolution meant for print rather than screen. The gallery fills as original high-resolution photographs and approved videos arrive."
            />
            <div className="mt-8">
              <NoteBand>
                Nobody appears in a photograph here without having agreed to it.
                That applies to staff, trainees and candidates alike.
              </NoteBand>
            </div>
          </div>
          <div className="rounded-2xl border bg-card p-8">
            <p className="eyebrow text-muted-foreground">
              Still to be supplied
            </p>
            <ul className="mt-5 space-y-3">
              {awaitedMedia.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-ink"
                >
                  <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
    </PageShell>
  );
}

/** What the loader hands the page, shared by both languages. */
type LoaderData = Awaited<ReturnType<typeof galleryLoader>>;
