import { createFileRoute } from "@tanstack/react-router";

import { StoriesPage } from "./success-stories";
import { success_storiesLoader } from "@/lib/page-loaders";

/** Arabic twin: the same page and the same data, read through the dictionary. */
export const Route = createFileRoute("/ar/success-stories")({
  loader: success_storiesLoader,
  component: StoriesPage,
});
