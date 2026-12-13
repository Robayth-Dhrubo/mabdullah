import { createFileRoute } from "@tanstack/react-router";

import { applyLoader } from "@/lib/page-loaders";

import { ApplyPage } from "./apply";

/** Arabic twin of /apply. Same page, translated through the dictionary. */
export const Route = createFileRoute("/ar/apply")({
  loader: applyLoader,
  component: ApplyPage,
});
