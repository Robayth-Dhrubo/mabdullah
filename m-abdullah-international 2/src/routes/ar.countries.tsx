import { createFileRoute } from "@tanstack/react-router";

import { CountriesPage } from "./countries";

/** Arabic twin of /countries. Same page, translated through the dictionary. */
export const Route = createFileRoute("/ar/countries")({
  component: CountriesPage,
});
