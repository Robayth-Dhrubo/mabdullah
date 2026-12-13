import { createFileRoute } from "@tanstack/react-router";

import { Index } from "./index";
import { indexLoader } from "@/lib/page-loaders";

/** Arabic twin: the same page and the same data, read through the dictionary. */
export const Route = createFileRoute("/ar/")({
  loader: indexLoader,
  component: Index,
});
