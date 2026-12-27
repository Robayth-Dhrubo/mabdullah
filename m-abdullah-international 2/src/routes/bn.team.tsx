import { createFileRoute } from "@tanstack/react-router";

import { teamLoader } from "@/lib/page-loaders";
import { TeamPage } from "./team";

/** Bangla twin of /team. Same page, translated through the dictionary. */
export const Route = createFileRoute("/bn/team")({
  loader: teamLoader,
  component: TeamPage,
});
