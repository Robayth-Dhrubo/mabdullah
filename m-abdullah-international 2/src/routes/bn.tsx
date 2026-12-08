import { createFileRoute, Outlet } from "@tanstack/react-router";

import { getDictionary } from "@/api/i18n";
import { LocaleProvider } from "@/lib/i18n";

export const Route = createFileRoute("/bn")({
  // One dictionary for the whole Bangla tree, fetched once and shared by every
  // page under it. A string with no entry falls back to its English, so an
  // incomplete dictionary reads oddly rather than breaking.
  loader: () => getDictionary({ data: { locale: "bn" } }),
  head: () => ({
    meta: [{ httpEquiv: "content-language", content: "bn" }],
  }),
  component: BanglaLayout,
});

function BanglaLayout() {
  const dictionary = Route.useLoaderData();
  return (
    <LocaleProvider locale="bn" dictionary={dictionary}>
      <div className="font-bangla">
        <Outlet />
      </div>
    </LocaleProvider>
  );
}
