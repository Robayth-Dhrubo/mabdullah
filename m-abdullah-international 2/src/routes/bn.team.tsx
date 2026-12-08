import { createFileRoute } from "@tanstack/react-router";

import { TeamPage } from "./team";

/** Bangla twin of /team. Same page, translated through the dictionary. */
export const Route = createFileRoute("/bn/team")({
  component: TeamPage,
});
