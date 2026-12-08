import { createFileRoute } from "@tanstack/react-router";

import { NoticesPage } from "./notices";
import { noticesLoader } from "@/lib/page-loaders";

/** Bangla twin: the same page and the same data, read through the dictionary. */
export const Route = createFileRoute("/bn/notices")({
  loader: noticesLoader,
  component: NoticesPage,
});
