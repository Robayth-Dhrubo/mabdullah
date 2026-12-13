import { createFileRoute } from "@tanstack/react-router";

import { JobDetailPage } from "./jobs.$slug";
import { jobs_slugLoader } from "@/lib/page-loaders";

/** Arabic twin: the same page and the same data, read through the dictionary. */
export const Route = createFileRoute("/ar/jobs/$slug")({
  loader: jobs_slugLoader,
  component: JobDetailPage,
});
