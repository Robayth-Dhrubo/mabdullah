import { createFileRoute } from "@tanstack/react-router";

import { StoriesPage } from "./success-stories";
import { success_storiesLoader } from "@/lib/page-loaders";

/** Bangla twin: the same page and the same data, read through the dictionary. */
export const Route = createFileRoute("/bn/success-stories")({
  loader: success_storiesLoader,
  component: StoriesPage,
});
