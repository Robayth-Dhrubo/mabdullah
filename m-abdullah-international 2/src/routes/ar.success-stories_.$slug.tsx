import { createFileRoute } from "@tanstack/react-router";
import { loadStory, StoryDetail } from "./success-stories_.$slug";
export const Route = createFileRoute("/ar/success-stories_/$slug")({
  loader: loadStory,
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.name} | M Abdullah International`
          : "M Abdullah International",
      },
    ],
  }),
  component: StoryDetail,
});
