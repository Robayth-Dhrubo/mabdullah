import { createFileRoute } from "@tanstack/react-router";

import { AboutPage } from "./about";

/** Arabic twin of /about. Same page, translated through the dictionary. */
export const Route = createFileRoute("/ar/about")({
  component: AboutPage,
});
