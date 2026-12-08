import { createFileRoute } from "@tanstack/react-router";

import { StatusPage } from "./status";

/** Bangla twin of /status. Same page, translated through the dictionary. */
export const Route = createFileRoute("/bn/status")({
  component: StatusPage,
});
