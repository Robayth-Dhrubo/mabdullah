import { createFileRoute } from "@tanstack/react-router";

import { ProcessPage } from "./process";

/** Arabic twin of /process. Same page, translated through the dictionary. */
export const Route = createFileRoute("/ar/process")({
  component: ProcessPage,
});
