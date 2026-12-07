import { createFileRoute } from "@tanstack/react-router";
import { ImageIcon } from "lucide-react";

import { PageShell } from "@/components/site/page-shell";
import { NoteBand, Section, SectionHead } from "@/components/site/section";
import { awaitedMedia, galleryCategories } from "@/lib/media";

export const Route = createFileRoute("/gallery")({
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

function GalleryPage() {
  return (
    <PageShell
      breadcrumb="Home / Gallery"
      eyebrow="Gallery"
      title="The offices, the centre and the work."
      intro="Photographs and videos of our own premises and activity, grouped so you can find what you are looking for."
    >
      <Section>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {galleryCategories.map((category) => (
            <article
              key={category.name}
              className="overflow-hidden rounded-2xl border bg-card"
            >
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
              <div className="p-6">
                <h2 className="font-display text-lg font-semibold text-ink">
                  {category.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {category.body}
                </p>
              </div>
            </article>
          ))}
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
