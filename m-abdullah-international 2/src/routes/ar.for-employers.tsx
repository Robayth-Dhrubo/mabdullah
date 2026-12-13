import { createFileRoute } from "@tanstack/react-router";

import { EmployersPage } from "./for-employers";

/** Arabic twin of /for-employers. Same page, translated through the dictionary. */
export const Route = createFileRoute("/ar/for-employers")({
  component: EmployersPage,
});
