import { createFileRoute } from "@tanstack/react-router";

import { StatusPage } from "./status";

/** Arabic twin of /status. Same page, translated through the dictionary. */
export const Route = createFileRoute("/ar/status")({
  component: StatusPage,
});
