import { createFileRoute } from "@tanstack/react-router";

import { ContactPage } from "./contact";

/** Bangla twin of /contact. Same page, translated through the dictionary. */
export const Route = createFileRoute("/bn/contact")({
  component: ContactPage,
});
