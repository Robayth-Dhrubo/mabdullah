import { createFileRoute } from "@tanstack/react-router";

import { EthicalPage } from "./ethical-recruitment";

/** Bangla twin of /ethical-recruitment. Same page, translated through the dictionary. */
export const Route = createFileRoute("/bn/ethical-recruitment")({
  component: EthicalPage,
});
