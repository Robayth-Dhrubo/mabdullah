import { createFileRoute } from "@tanstack/react-router";

import { GalleryPage } from "./gallery";
import { galleryLoader } from "@/lib/page-loaders";

/** Arabic twin: the same page and the same data, read through the dictionary. */
export const Route = createFileRoute("/ar/gallery")({
  loader: galleryLoader,
  component: GalleryPage,
});
