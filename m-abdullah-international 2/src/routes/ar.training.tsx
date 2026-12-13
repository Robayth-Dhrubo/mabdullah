import { createFileRoute } from "@tanstack/react-router";

import { TrainingPage } from "./training";
import { trainingLoader } from "@/lib/page-loaders";

/** Arabic twin: the same page and the same data, read through the dictionary. */
export const Route = createFileRoute("/ar/training")({
  loader: trainingLoader,
  component: TrainingPage,
});
