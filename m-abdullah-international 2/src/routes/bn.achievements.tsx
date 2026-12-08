import { createFileRoute } from "@tanstack/react-router";

import { AchievementsPage } from "./achievements";

/** Bangla twin of /achievements. Same page, translated through the dictionary. */
export const Route = createFileRoute("/bn/achievements")({
  component: AchievementsPage,
});
