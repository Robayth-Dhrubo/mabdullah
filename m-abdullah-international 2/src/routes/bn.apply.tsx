import { createFileRoute } from "@tanstack/react-router";

import { ApplyPage } from "./apply";

/** Bangla twin of /apply. Same page, translated through the dictionary. */
export const Route = createFileRoute("/bn/apply")({
  component: ApplyPage,
});
