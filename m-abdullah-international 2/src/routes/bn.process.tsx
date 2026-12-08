import { createFileRoute } from "@tanstack/react-router";

import { ProcessPage } from "./process";

/** Bangla twin of /process. Same page, translated through the dictionary. */
export const Route = createFileRoute("/bn/process")({
  component: ProcessPage,
});
