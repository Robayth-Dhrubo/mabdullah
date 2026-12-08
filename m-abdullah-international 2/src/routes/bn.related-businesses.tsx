import { createFileRoute } from "@tanstack/react-router";

import { RelatedBusinessesPage } from "./related-businesses";

/** Bangla twin of /related-businesses. Same page, translated through the dictionary. */
export const Route = createFileRoute("/bn/related-businesses")({
  component: RelatedBusinessesPage,
});
