import { createFileRoute } from "@tanstack/react-router";

import { ServicesPage } from "./services";

/** Arabic twin of /services. Same page, translated through the dictionary. */
export const Route = createFileRoute("/ar/services")({
  component: ServicesPage,
});
