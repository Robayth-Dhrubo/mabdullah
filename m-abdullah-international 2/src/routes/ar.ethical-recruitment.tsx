import { createFileRoute } from "@tanstack/react-router";

import { EthicalPage } from "./ethical-recruitment";

/** Arabic twin of /ethical-recruitment. Same page, translated through the dictionary. */
export const Route = createFileRoute("/ar/ethical-recruitment")({
  component: EthicalPage,
});
