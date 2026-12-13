import { createFileRoute } from "@tanstack/react-router";

import { ContactPage } from "./contact";

/** Arabic twin of /contact. Same page, translated through the dictionary. */
export const Route = createFileRoute("/ar/contact")({
  component: ContactPage,
});
