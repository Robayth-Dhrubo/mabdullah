import { useLocalPath } from "@/lib/i18n";
import { EmptySection } from "@/components/site/empty-section";
import { useT } from "@/lib/i18n";
import { galleryLoader } from "@/lib/page-loaders";
import { usePageData } from "@/lib/page-data";
import { createFileRoute } from "@tanstack/react-router";
import { useSiteSettings } from "@/lib/use-settings";

import { Flag } from "@/components/site/flag";
import { PageShell } from "@/components/site/page-shell";
import { PictureInLanguage } from "@/components/site/poster";
import { Section } from "@/components/site/section";
export const Route = createFileRoute("/gallery")({
  loader: galleryLoader,
  head: () => ({
    meta: [
      { title: "Photo & Video Gallery | M Abdullah International" },
      {
        name: "description",
        content:
          "Approved photographs and videos of the offices, the training centre, recruitment activity and company events.",
      },
    ],
  }),
  component: GalleryPage,
});

/**
 * Rows of three with one wide photo, at alternating ends. A short last row is
 * widened, so the wall always closes without a gap.
 */
function gallerySpan(index: number, total: number) {
  const row = Math.floor(index / 3);
  const inRow = Math.min(3, total - row * 3);
  const wide =
    inRow === 1
      ? "lg:col-span-4"
      : inRow === 2 || index % 3 === (row % 2 ? 2 : 0)
        ? "lg:col-span-2"
        : "";
  return index === 0 && total % 2 ? "col-span-2 " + wide : wide;
}

export function GalleryPage() {
  const localPath = useLocalPath();
  const t = useT();
  const assets = usePageData<LoaderData>();
  const { destinations } = useSiteSettings();
  // Until the office uploads its own photographs, show the destinations.
  const places = assets.length
    ? []
    : destinations.filter((c) => c.active && !c.isTarget && c.img);
  const groups = Array.from(new Set(assets.map((a) => a.category)));
  return (
    <PageShell
      breadcrumb="Home / Gallery"
      eyebrow="Gallery"
      title={
        places.length ? "Where work takes you." : "Photo and video gallery"
      }
      intro={
        places.length
          ? "Select a photo to explore the country."
          : "Recruitment, training and life at our offices."
      }
    >
      <Section>
        {places.length > 0 && (
          <section>
            <h2 className="sr-only">{t("Destination gallery")}</h2>
            <div className="grid auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[15rem] sm:gap-4 lg:grid-cols-4">
              {places.map((c, i) => (
                <a
                  href={localPath("/countries/" + c.slug)}
                  key={c.slug}
                  className={`group relative isolate flex items-end overflow-hidden rounded-[1.5rem] p-3 sm:p-5 ${gallerySpan(i, places.length)}`}
                >
                  <img
                    src={c.img}
                    alt=""
                    className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute inset-0 -z-10 bg-linear-to-t from-ink/85 via-ink/10 to-transparent" />
                  <span className="flex items-center gap-2 font-display text-[0.9rem] text-white min-[22rem]:text-base sm:gap-2.5 sm:text-xl">
                    <Flag country={c.name} size={24} /> {t(c.name)}
                  </span>
                </a>
              ))}
            </div>
          </section>
        )}
        {!assets.length && !places.length && (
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
                    {a.words && !a.videoUrl ? (
                      <div className="bg-secondary p-4">
                        <PictureInLanguage
                          url={a.url}
                          words={a.words}
                          boxes={a.boxes}
                          alt={t(a.alt)}
                        />
                      </div>
                    ) : (
                      <a
                        href={a.videoUrl || a.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <img
                          src={a.url}
                          alt={t(a.alt)}
                          className="aspect-[4/3] w-full object-cover"
                          loading="lazy"
                        />
                      </a>
                    )}
                    <figcaption className="p-5 text-sm">
                      {t(a.caption || a.alt)}
                      {a.videoUrl && (
                        <a
                          href={a.videoUrl}
                          className="mt-3 block font-semibold text-primary underline"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {t("Watch video")}
                        </a>
                      )}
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
