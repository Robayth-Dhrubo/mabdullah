import { createFileRoute } from "@tanstack/react-router";

import { ChecklistPage } from "./checklist";

/** Bangla twin of /checklist. Same page, translated through the dictionary. */
export const Route = createFileRoute("/bn/checklist")({
  component: ChecklistPage,
});
