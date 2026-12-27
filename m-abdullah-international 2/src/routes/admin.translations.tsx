import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useAllowed } from "@/components/admin/access";
import { AdminPage, EmptyState, Panel } from "@/components/admin/shell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect } from "@/components/ui/native-select";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  allLocales,
  direction,
  isLocale,
  localeNames,
  type Locale,
} from "@/lib/language";
import {
  canTranslate,
  keepsFacts,
  sourceLanguage,
  startSession,
  translatePhrase,
} from "@/lib/device-translation";
import {
  getTranslationStatus,
  getTranslatorState,
  publishTranslations,
  type TranslationStatus,
} from "@/api/i18n";

export const Route = createFileRoute("/admin/translations")({
  validateSearch: (raw: Record<string, unknown>): { locale?: Locale } => ({
    locale: isLocale(raw["locale"]) ? raw["locale"] : "bn",
  }),
  loaderDeps: ({ search }) => ({ locale: search.locale ?? "bn" }),
  loader: ({ deps }) => getTranslationStatus({ data: deps }),
  component: TranslationsAdminPage,
});
function TranslationsAdminPage() {
  const status = Route.useLoaderData();
  const locale = Route.useSearch().locale ?? "bn";
  return <Review key={locale} status={status} locale={locale} />;
}
const size = 20;
const turn =
  "grid size-11 place-items-center rounded-full border bg-card text-ink disabled:opacity-40";

const translatorNotes = {
  checking: "Checking automatic translation.",
  on: "Automatic translation is on. New text is translated when somebody first opens it, and every night. Check job terms, pay and dates in the languages you recruit in. Your corrections always win.",
  card: "Automatic translation is waiting for a payment card in Vercel. Add one under Settings, Billing to unlock the free monthly credit.",
  credit:
    "Automatic translation has used up its credit in Vercel. It starts again next month, or when credit is added under AI Gateway.",
  setup:
    "Automatic translation cannot sign in. In Vercel, open the project, then Settings, Security, and switch on OIDC tokens.",
  off: "Automatic translation is off on this hosting. English, Bangla and Arabic are built in. For the other languages, type the words here or ask the developer to connect a translation service.",
  busy: "Automatic translation is busy. It will carry on by itself.",
} as const;

function TranslatorNotice() {
  const [state, setState] = useState<keyof typeof translatorNotes>("checking");
  useEffect(() => {
    let open = true;
    getTranslatorState().then(
      (next) => open && setState(next),
      () => open && setState("busy"),
    );
    return () => {
      open = false;
    };
  }, []);
  const waiting = state === "card" || state === "credit" || state === "setup";
  return (
    <p
      role="status"
      className={`mb-6 rounded-2xl px-5 py-4 text-sm leading-relaxed ${waiting ? "bg-gold/20" : "bg-secondary"}`}
    >
      {translatorNotes[state]}
    </p>
  );
}

function Review({
  status,
  locale,
}: {
  status: TranslationStatus;
  locale: Locale;
}) {
  const router = useRouter();
  const editable = useAllowed("translations", "edit");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [filter, setFilter] = useState("");
  const [missing, setMissing] = useState(false);
  const [page, setPage] = useState(0);
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const shown = useMemo(() => {
    const query = filter.trim().toLowerCase();
    return status.entries.filter(
      (e) =>
        (!missing || !e.translated) &&
        (!query ||
          e.source.toLowerCase().includes(query) ||
          e.translated.toLowerCase().includes(query)),
    );
  }, [filter, status, missing]);
  const current = Math.max(
    0,
    Math.min(page, Math.ceil(shown.length / size) - 1),
  );
  const rows = shown.slice(current * size, current * size + size);
  const changes = rows
    .filter(
      (e) =>
        Object.hasOwn(drafts, e.source) && drafts[e.source] !== e.translated,
    )
    .map((e) => ({ source: e.source, corrected: drafts[e.source]!.trim() }));
  const valid =
    changes.length > 0 &&
    changes.every((e) => e.corrected && keepsFacts(e.source, e.corrected));
  const pending = rows.filter(
    (e) =>
      !e.translated &&
      !Object.hasOwn(drafts, e.source) &&
      canTranslate(e.source, locale),
  );
  const from = sourceLanguage(pending[0]?.source ?? "");
  const go = (next: number) => {
    setPage(next);
    window.scrollTo({ top: 0 });
  };
  async function generate() {
    setBusy(true);
    setMessage(
      "Preparing drafts on this device. The browser may need a language pack.",
    );
    try {
      const session = await startSession(from, locale);
      let completed = 0;
      try {
        for (const { source } of pending) {
          if (sourceLanguage(source) !== from) continue;
          try {
            const draft = await translatePhrase(source, session);
            setDrafts((previous) => ({ ...previous, [source]: draft }));
            completed++;
          } catch {
            /* A failed phrase remains available for a manual edit. */
          }
        }
      } finally {
        session.destroy();
      }
      setMessage(
        completed +
          " draft(s) ready. Review the wording and protected values before publishing.",
      );
    } catch {
      setMessage(
        "This browser could not translate that language pair. Use a supported browser or enter a correction below.",
      );
    } finally {
      setBusy(false);
    }
  }
  async function publish() {
    if (!valid || busy) return;
    setBusy(true);
    try {
      const result = await publishTranslations({
        data: { locale, entries: changes },
      });
      setMessage(result.message);
      if (result.ok) {
        setDrafts((previous) => {
          const next = { ...previous };
          for (const change of changes) delete next[change.source];
          return next;
        });
        await router.invalidate();
      }
    } catch {
      setMessage(
        "Publication could not be confirmed. Refresh before retrying.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <AdminPage
      title="Translations"
      area="translations"
      intro="Check the wording visitors see in each language. Your corrections always win over the automatic translation."
    >
      <TranslatorNotice />
      <Panel>
        <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
          <div>
            <Label htmlFor="translation-language">Language</Label>
            <div className="mt-2">
              <NativeSelect
                id="translation-language"
                value={locale}
                disabled={busy}
                onChange={(e) => {
                  if (
                    Object.keys(drafts).length &&
                    !window.confirm(
                      "Discard unpublished drafts and switch languages?",
                    )
                  )
                    return;
                  location.assign(
                    "/admin/translations?locale=" + e.target.value,
                  );
                }}
              >
                {allLocales.map((lang) => (
                  <option key={lang} value={lang}>
                    {localeNames[lang]}
                  </option>
                ))}
              </NativeSelect>
            </div>
          </div>
          <div>
            <Label htmlFor="translation-search">Find a phrase</Label>
            <Input
              id="translation-search"
              type="search"
              className="mt-2 bg-card"
              value={filter}
              disabled={busy}
              onChange={(event) => {
                setFilter(event.target.value);
                setPage(0);
              }}
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 sm:col-span-2">
            <p className="text-sm text-muted-foreground">
              {status.translated} of {status.total} phrases translated,{" "}
              {status.reviewed} checked by staff
            </p>
            <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm font-medium">
              <input
                type="checkbox"
                className="size-5 shrink-0 accent-primary"
                checked={missing}
                disabled={busy}
                onChange={(e) => {
                  setMissing(e.target.checked);
                  setPage(0);
                }}
              />
              Only show missing ({status.total - status.translated})
            </label>
          </div>
        </div>
      </Panel>
      <fieldset disabled={busy} className="mt-6 min-w-0">
        {!shown.length ? (
          <EmptyState
            title={
              missing && !filter ? "Nothing is missing" : "No matching phrases"
            }
            body={message || "Change the language or the search to see more."}
          />
        ) : (
          <Panel>
            <ul className="divide-y">
              {rows.map((entry) => {
                const edited = Object.hasOwn(drafts, entry.source);
                const value = edited ? drafts[entry.source]! : entry.translated;
                return (
                  <li
                    key={entry.source}
                    className="grid gap-3 p-5 lg:grid-cols-2"
                  >
                    <div>
                      <p className="text-xs text-muted-foreground">
                        {localeNames[sourceLanguage(entry.source)]}
                      </p>
                      <p
                        className="mt-2 whitespace-pre-line text-sm"
                        dir="auto"
                      >
                        {entry.source}
                      </p>
                    </div>
                    <label className="text-sm">
                      <span className="text-xs text-muted-foreground">
                        {localeNames[locale]} ·{" "}
                        {edited
                          ? "Draft"
                          : entry.reviewed
                            ? "Checked by staff"
                            : entry.translated
                              ? "Translated"
                              : "Missing"}
                      </span>
                      <textarea
                        dir={direction(locale)}
                        lang={locale}
                        rows={entry.source.length > 80 ? 5 : 3}
                        maxLength={12000}
                        readOnly={!editable}
                        className="mt-2 block w-full rounded-md border border-input bg-card p-3 text-base shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:text-sm"
                        value={value}
                        onChange={(event) => {
                          const next = event.target.value;
                          setDrafts((prev) => ({
                            ...prev,
                            [entry.source]: next,
                          }));
                        }}
                      />
                      {edited &&
                        (!value.trim() || !keepsFacts(entry.source, value)) && (
                          <span className="text-destructive">
                            Keep the original numbers, codes, contact details
                            and placeholders.
                          </span>
                        )}
                      {edited && (
                        <button
                          className="me-3 mt-1 min-h-11 font-semibold text-primary underline-offset-4 hover:underline"
                          type="button"
                          onClick={() =>
                            setDrafts((prev) => {
                              const next = { ...prev };
                              delete next[entry.source];
                              return next;
                            })
                          }
                        >
                          Undo
                        </button>
                      )}
                    </label>
                  </li>
                );
              })}
            </ul>
          </Panel>
        )}
        {shown.length > 0 && (
          <div className="sticky bottom-0 z-10 -mx-5 mt-4 flex flex-wrap items-center justify-between gap-3 border-t bg-surface px-5 py-3 text-sm sm:mx-0 sm:px-0">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={current === 0}
                aria-label="Previous phrases"
                className={turn}
                onClick={() => go(current - 1)}
              >
                <ChevronLeft aria-hidden className="size-4" />
              </button>
              <span className="px-1 tabular-nums">
                {current + 1} of {Math.ceil(shown.length / size)}
              </span>
              <button
                type="button"
                disabled={(current + 1) * size >= shown.length}
                aria-label="Next phrases"
                className={turn}
                onClick={() => go(current + 1)}
              >
                <ChevronRight aria-hidden className="size-4" />
              </button>
            </div>
            {editable && (
              <div className="flex flex-wrap items-center gap-2">
                {pending.length > 0 && (
                  <button
                    type="button"
                    className="h-11 rounded-full border bg-card px-5 font-semibold disabled:opacity-40"
                    onClick={() => void generate()}
                  >
                    Suggest missing text
                  </button>
                )}
                <button
                  type="button"
                  disabled={!valid}
                  className="h-11 rounded-full bg-primary px-5 font-semibold text-primary-foreground disabled:opacity-40"
                  onClick={() => void publish()}
                >
                  {changes.length > 0
                    ? `Publish ${changes.length} ${changes.length === 1 ? "change" : "changes"}`
                    : "No changes yet"}
                </button>
              </div>
            )}
            <p role="status" className="w-full empty:hidden">
              {message}
            </p>
          </div>
        )}
      </fieldset>
    </AdminPage>
  );
}
