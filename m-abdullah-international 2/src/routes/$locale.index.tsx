import { createFileRoute } from "@tanstack/react-router";

import { Index } from "./index";
import { indexLoader } from "@/lib/page-loaders";

export const Route = createFileRoute("/$locale/")({
  loader: indexLoader,
  component: Index,
});
