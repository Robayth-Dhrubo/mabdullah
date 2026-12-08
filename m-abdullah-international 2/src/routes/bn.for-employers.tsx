import { createFileRoute } from "@tanstack/react-router";

import { EmployersPage } from "./for-employers";

/** Bangla twin of /for-employers. Same page, translated through the dictionary. */
export const Route = createFileRoute("/bn/for-employers")({
  component: EmployersPage,
});
