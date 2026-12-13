import { createFileRoute } from "@tanstack/react-router";

import { PrivacyPage } from "./privacy";

/** Arabic twin of /privacy. Same page, translated through the dictionary. */
export const Route = createFileRoute("/ar/privacy")({
  component: PrivacyPage,
});
