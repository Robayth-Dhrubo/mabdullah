import { createFileRoute, Outlet } from "@tanstack/react-router";

import { getDictionary } from "@/api/i18n";
import { LocaleProvider } from "@/lib/i18n";

export const Route = createFileRoute("/ar")({
  // One dictionary for the whole Arabic tree, fetched once and shared by every
  // page under it. A string with no entry falls back to its English, so an
  // incomplete dictionary reads oddly rather than breaking.
  loader: () => getDictionary({ data: { locale: "ar" } }),
  head: () => ({
    meta: [{ httpEquiv: "content-language", content: "ar" }],
  }),
  component: ArabicLayout,
});

function ArabicLayout() {
  const dictionary = Route.useLoaderData();
  return (
    <LocaleProvider locale="ar" dictionary={dictionary}>
      <div dir="rtl" className="font-arabic">
        <Outlet />
      </div>
    </LocaleProvider>
  );
}
