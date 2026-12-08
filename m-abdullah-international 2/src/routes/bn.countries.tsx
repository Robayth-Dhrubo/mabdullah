import { createFileRoute } from "@tanstack/react-router";

import { CountriesPage } from "./countries";

/** Bangla twin of /countries. Same page, translated through the dictionary. */
export const Route = createFileRoute("/bn/countries")({
  component: CountriesPage,
});
