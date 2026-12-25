import { createFileRoute } from "@tanstack/react-router";
import { loadNotice, NoticeDetail } from "./notices_.$slug";
export const Route = createFileRoute("/ar/notices_/$slug")({
  loader: loadNotice,
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.item.title} | M Abdullah International`
          : "M Abdullah International",
      },
    ],
  }),
  component: NoticeDetail,
});
