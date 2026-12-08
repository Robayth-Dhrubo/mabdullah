import { createFileRoute } from "@tanstack/react-router";

import { applyLoader } from "@/lib/page-loaders";

import { ApplyPage } from "./apply";

/** Bangla twin of /apply. Same page, translated through the dictionary. */
export const Route = createFileRoute("/bn/apply")({
  loader: applyLoader,
  component: ApplyPage,
});
