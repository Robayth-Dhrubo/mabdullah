import { createFileRoute } from "@tanstack/react-router";

import { ServicesPage } from "./services";

/** Bangla twin of /services. Same page, translated through the dictionary. */
export const Route = createFileRoute("/bn/services")({
  component: ServicesPage,
});
