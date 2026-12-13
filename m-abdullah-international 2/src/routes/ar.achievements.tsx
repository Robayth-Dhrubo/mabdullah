import { createFileRoute } from "@tanstack/react-router";

import { AchievementsPage } from "./achievements";

/** Arabic twin of /achievements. Same page, translated through the dictionary. */
export const Route = createFileRoute("/ar/achievements")({
  component: AchievementsPage,
});
