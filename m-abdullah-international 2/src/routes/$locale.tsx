import { useEffect } from "react";
import { localizedHead } from "@/lib/locale-meta";
import { TranslationNotice } from "@/components/site/language-picker";
import { createFileRoute, notFound, Outlet } from "@tanstack/react-router";
import { getDictionary } from "@/api/i18n";
import { LocaleProvider } from "@/lib/i18n";
import { direction, isLocale, saveLanguage } from "@/lib/language";

// The three published editions have dedicated routes. Validate the locale
// before any cache lookup and never index an unreviewed on-device version.
export const Route = createFileRoute("/$locale")({
  beforeLoad: ({ params }) => {
    if (
      !isLocale(params.locale) ||
      params.locale === "ar" ||
      params.locale === "bn"
    )
      throw notFound();
    return { language: params.locale };
  },
  loader: ({ context }) =>
    context.language === "en"
      ? {}
      : getDictionary({ data: { locale: context.language } }),
  head: ({ params, matches, loaderData }) =>
    localizedHead(
      params.locale,
      matches.at(-1)?.pathname ?? "/",
      loaderData,
      true,
    ),
  component: LocaleLayout,
});
function LocaleLayout() {
  const { language } = Route.useRouteContext();
  const dictionary = Route.useLoaderData();
  // English links use unprefixed paths. Keep an explicit /en deep link in
  // English even when the next navigation is a full page load.
  useEffect(() => {
    if (language === "en") saveLanguage("en");
  }, [language]);
  if (language === "en") return <Outlet />;
  return (
    <LocaleProvider key={language} locale={language} dictionary={dictionary}>
      <div dir={direction(language)}>
        <TranslationNotice />
        <Outlet />
      </div>
    </LocaleProvider>
  );
}
