import { createFileRoute } from "@tanstack/react-router";

import { JobsPage } from "./jobs.index";
import { jobs_indexLoader } from "@/lib/page-loaders";

/** Bangla twin: the same page and the same data, read through the dictionary. */
export const Route = createFileRoute("/bn/jobs/")({
  loader: jobs_indexLoader,
  component: JobsPage,
});
