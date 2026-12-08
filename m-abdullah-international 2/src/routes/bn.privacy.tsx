import { createFileRoute } from "@tanstack/react-router";

import { PrivacyPage } from "./privacy";

/** Bangla twin of /privacy. Same page, translated through the dictionary. */
export const Route = createFileRoute("/bn/privacy")({
  component: PrivacyPage,
});
