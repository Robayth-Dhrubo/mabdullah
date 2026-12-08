import { createFileRoute } from "@tanstack/react-router";

import { AboutPage } from "./about";

/** Bangla twin of /about. Same page, translated through the dictionary. */
export const Route = createFileRoute("/bn/about")({
  component: AboutPage,
});
