import { createFileRoute } from "@tanstack/react-router";

import { ChecklistPage } from "./checklist";

/** Arabic twin of /checklist. Same page, translated through the dictionary. */
export const Route = createFileRoute("/ar/checklist")({
  component: ChecklistPage,
});
