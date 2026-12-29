import * as Dialog from "@radix-ui/react-dialog";
import { useRouterState } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { useDeferredValue, useMemo, useState } from "react";

import flags from "@/assets/flags-of-the-world.webp";
import { useLocale, useT } from "@/lib/i18n";
import {
  allLocales,
  completeLocales,
  direction,
  localeNames,
  localePath,
  type Locale,
  saveLanguage,
} from "@/lib/language";
import { placeCodes, places, plain } from "@/lib/places";

/** Pictures of the flags, all in one file: MIT, flag-icons by P. Lipiridis. */
function PlaceFlag({ code }: { code: string }) {
  const at = placeCodes.indexOf(code);
  return (
    <span
      aria-hidden
      className="mt-0.5 h-[1.3125rem] w-7 shrink-0 rounded-[4px] ring-1 ring-white/20"
      style={{
        backgroundImage: `url(${flags})`,
        backgroundSize: "28rem 21rem",
        backgroundPosition: `${-(at % 16) * 1.75}rem ${-Math.floor(at / 16) * 1.3125}rem`,
      }}
    />
  );
}

/**
 * Every country, each with the languages this site can be read in there. A
 * visitor finds it by the name of the country or of the language, in their own
 * words, in English or as people there write it.
 */
export default function LanguageList() {
  const locale = useLocale();
  const t = useT();
  const path = useRouterState({
    select: (state) => state.location.pathname + state.location.searchStr,
  });
  const [typed, setTyped] = useState("");
  const wanted = plain(useDeferredValue(typed).trim());
  const all = useMemo(() => places(locale), [locale]);
  const shown = wanted
    ? all.filter(({ search }) => search.includes(wanted))
    : all;
  const home = all.find(({ code }) => code === "BD");
  const language = (code: Locale, large = false) => (
    <button
      key={code}
      type="button"
      lang={code}
      dir={direction(code)}
      aria-current={code === locale ? "true" : undefined}
      onClick={() => {
        saveLanguage(code);
        location.assign(localePath(path, code) + location.hash);
      }}
      className={
        large
          ? "min-h-11 shrink-0 rounded-full border border-ink/20 px-4 font-semibold text-ink hover:border-primary hover:text-primary aria-[current]:border-primary aria-[current]:bg-primary aria-[current]:text-primary-foreground"
          : "min-h-8 text-start text-primary underline-offset-4 hover:underline aria-[current]:font-bold aria-[current]:text-ink"
      }
    >
      {localeNames[code]}
    </button>
  );
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-50 bg-black/65 animate-in fade-in motion-reduce:!animate-none" />
      <Dialog.Content
        dir={direction(locale)}
        aria-describedby={undefined}
        className={`${locale === "bn" ? "font-bangla" : locale === "ar" ? "font-arabic" : ""} fixed inset-0 z-50 m-auto flex h-dvh w-full flex-col overflow-hidden bg-card text-foreground outline-none animate-in fade-in motion-reduce:!animate-none sm:h-[min(46rem,88dvh)] sm:w-[min(68rem,calc(100%-3rem))] sm:rounded-[1.75rem] sm:border`}
      >
        <div className="border-b p-5 sm:p-7">
          <div className="flex items-center justify-between gap-4">
            <Dialog.Title className="text-3xl sm:text-4xl">
              {t("Language")}
            </Dialog.Title>
            <Dialog.Close
              aria-label={t("Close")}
              className="grid size-11 shrink-0 place-items-center rounded-full bg-ink/10 text-ink hover:bg-ink/20"
            >
              <X aria-hidden className="size-5" />
            </Dialog.Close>
          </div>
          <label className="relative mt-5 block">
            <span className="sr-only">{t("Language")}</span>
            <Search
              aria-hidden
              className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              value={typed}
              onChange={(event) => setTyped(event.currentTarget.value)}
              // An example says what to type in every language there is.
              placeholder={(home?.name ?? "Bangladesh") + ", বাংলা…"}
              className="h-12 w-full rounded-full border border-input bg-background ps-12 pe-4 text-base text-ink placeholder:text-muted-foreground"
            />
          </label>
          {/* The languages in which every page can be read. */}
          <div className="-mx-5 mt-3 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
            {completeLocales.map((code) => language(code, true))}
          </div>
        </div>
        <ul className="grid min-h-0 flex-1 content-start gap-x-8 overflow-y-auto overscroll-contain p-5 sm:grid-cols-2 sm:p-7 lg:grid-cols-3">
          {shown.map(({ code, name, languages }) => (
            <li key={code} className="flex gap-3.5 border-b py-3">
              <PlaceFlag code={code} />
              <div className="min-w-0">
                <p className="font-semibold leading-snug text-ink">{name}</p>
                <div className="flex flex-wrap gap-x-4">
                  {languages.map((spoken) => language(spoken))}
                </div>
              </div>
            </li>
          ))}
          {!shown.length &&
            allLocales
              .filter((code) => plain(localeNames[code]).includes(wanted))
              .map((code) => language(code))}
        </ul>
        <p role="status" className="sr-only">
          {shown.length}
        </p>
      </Dialog.Content>
    </Dialog.Portal>
  );
}
