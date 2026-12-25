import { createFileRoute } from "@tanstack/react-router";
import { loadCourse, CourseDetail } from "./training_.$slug";
export const Route = createFileRoute("/bn/training_/$slug")({
  loader: loadCourse,
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.title} | M Abdullah International`
          : "M Abdullah International",
      },
    ],
  }),
  component: CourseDetail,
});
