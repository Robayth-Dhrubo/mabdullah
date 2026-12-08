import { createFileRoute } from "@tanstack/react-router";

import { Index } from "./index";
import { indexLoader } from "@/lib/page-loaders";

/** Bangla twin: the same page and the same data, read through the dictionary. */
export const Route = createFileRoute("/bn/")({
  loader: indexLoader,
  component: Index,
});
