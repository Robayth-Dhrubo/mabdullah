import { createFileRoute } from "@tanstack/react-router";

import { TeamPage } from "./team";

/** Arabic twin of /team. Same page, translated through the dictionary. */
export const Route = createFileRoute("/ar/team")({
  component: TeamPage,
});
