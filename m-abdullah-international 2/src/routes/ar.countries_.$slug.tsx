import { createFileRoute } from "@tanstack/react-router";
import { loadCountry } from "@/lib/page-loaders";
import { CountryDetail } from "./countries_.$slug";
export const Route = createFileRoute("/ar/countries_/$slug")({
  loader: loadCountry,
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.country.name} — M Abdullah International`
          : "M Abdullah International",
      },
    ],
  }),
  component: CountryDetail,
});
