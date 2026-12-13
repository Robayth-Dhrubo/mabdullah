import { useLocalPath } from "@/lib/i18n";
import { EmptySection } from "@/components/site/empty-section";
import { useT } from "@/lib/i18n";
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
  const localPath = useLocalPath();
  const t = useT();
  const assets = usePageData<LoaderData>();
  const groups = Array.from(new Set(assets.map((a) => a.category)));
  return (
    <PageShell
      breadcrumb="Home / Gallery"
      eyebrow="Gallery"
      title="Photo and video gallery"
      intro="Explore recruitment, training and life at our offices."
    >
      <Section>
        {!assets.length && (
          <EmptySection
            title="No gallery items yet"
            body="Explore the trades and facilities at our training centre."
            href={localPath("/training")}
            label="Training center"
          />
        )}
        {groups.map((category) => (
          <section key={category} className="mb-12">
            <h2 className="mb-6 text-2xl font-semibold capitalize">
              {t(category.replaceAll("_", " "))}
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {assets
                .filter((a) => a.category === category)
                .map((a) => (
                  <figure
                    key={a.id}
                    className="overflow-hidden rounded-2xl border bg-card"
                  >
                    <a href={a.url} target="_blank" rel="noopener noreferrer">
                      <img
                        src={a.url}
                        alt={t(a.alt)}
                        className="aspect-[4/3] w-full object-cover"
                        loading="lazy"
                      />
                    </a>
                    <figcaption className="p-5 text-sm">
                      {t(a.caption || a.alt)}
                    </figcaption>
                  </figure>
                ))}
            </div>
          </section>
        ))}
      </Section>
    </PageShell>
  );
}
type LoaderData = Awaited<ReturnType<typeof galleryLoader>>;
