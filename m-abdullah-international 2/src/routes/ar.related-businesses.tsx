import { createFileRoute } from "@tanstack/react-router";

import { RelatedBusinessesPage } from "./related-businesses";

/** Arabic twin of /related-businesses. Same page, translated through the dictionary. */
export const Route = createFileRoute("/ar/related-businesses")({
  component: RelatedBusinessesPage,
});
