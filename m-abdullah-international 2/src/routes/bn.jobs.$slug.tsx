import { createFileRoute } from "@tanstack/react-router";

import { JobDetailPage } from "./jobs.$slug";
import { jobs_slugLoader } from "@/lib/page-loaders";

/** Bangla twin: the same page and the same data, read through the dictionary. */
export const Route = createFileRoute("/bn/jobs/$slug")({
  loader: jobs_slugLoader,
  component: JobDetailPage,
});
