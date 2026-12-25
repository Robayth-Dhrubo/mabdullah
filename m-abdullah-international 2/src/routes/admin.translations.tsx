import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { AdminPage, EmptyState, Panel } from "@/components/admin/shell";
import { Input } from "@/components/ui/input";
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

const translatorNotes = {
  checking: "Checking automatic translation.",
  on: "Automatic translation is on. New text is translated when somebody first opens it, and every night. Check job terms, pay and dates in the languages you recruit in. Your corrections always win.",
  card: "Automatic translation is waiting for a payment card in Vercel. Add one under Settings, Billing to unlock the free monthly credit.",
  credit:
    "Automatic translation has used up its credit in Vercel. It starts again next month, or when credit is added under AI Gateway.",
  setup:
    "Automatic translation cannot sign in. In Vercel, open the project, then Settings, Security, and switch on OIDC tokens.",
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
      className={`mb-6 rounded-xl p-4 text-sm ${waiting ? "bg-gold/25" : "bg-secondary"}`}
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
      intro="Review public website text. A saved translation is available on every device and takes priority over automatic translation."
    >
      <label className="mb-6 block font-semibold">
        Translation language
        <select
          className="ms-3 rounded-lg border p-2"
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
            location.assign("/admin/translations?locale=" + e.target.value);
          }}
        >
          {allLocales.map((lang) => (
            <option key={lang} value={lang}>
              {localeNames[lang]}
            </option>
          ))}
        </select>
      </label>
      <p className="mb-5 text-sm">
        {status.total} phrases · {status.translated} available ·{" "}
        {status.reviewed} reviewed · {status.total - status.translated} missing
      </p>
      <TranslatorNotice />
      <fieldset disabled={busy} className="space-y-4">
        <Input
          value={filter}
          onChange={(event) => {
            setFilter(event.target.value);
            setPage(0);
          }}
          placeholder="Search the phrases"
          aria-label="Search translations"
        />
        <label className="flex gap-2">
          <input
            type="checkbox"
            checked={missing}
            onChange={(e) => {
              setMissing(e.target.checked);
              setPage(0);
            }}
          />
          Missing translations only
        </label>
        <div className="sticky top-0 z-10 flex flex-wrap items-center gap-3 border-y bg-background py-3 text-sm">
          <button
            type="button"
            disabled={current === 0}
            className="p-2 disabled:opacity-40"
            onClick={() => setPage(current - 1)}
          >
            Previous
          </button>
          {current + 1} / {Math.max(1, Math.ceil(shown.length / size))}
          <button
            type="button"
            disabled={(current + 1) * size >= shown.length}
            className="p-2 disabled:opacity-40"
            onClick={() => setPage(current + 1)}
          >
            Next
          </button>
          <button
            type="button"
            disabled={!pending.length}
            className="rounded-full border p-3 font-semibold disabled:opacity-40"
            onClick={() => void generate()}
          >
            Draft missing text
          </button>
          <button
            type="button"
            disabled={!valid}
            className="rounded-full bg-primary p-3 font-semibold text-primary-foreground disabled:opacity-40"
            onClick={() => void publish()}
          >
            Approve and publish ({changes.length})
          </button>
          <p role="status" className="w-full">
            {message}
          </p>
        </div>
        {!shown.length ? (
          <EmptyState
            title="No matching phrases"
            body="Change the language or filter to see other phrases."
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
                      <p className="text-xs font-medium uppercase text-muted-foreground">
                        Source · {localeNames[sourceLanguage(entry.source)]}
                      </p>
                      <p
                        className="mt-2 whitespace-pre-line text-sm"
                        dir="auto"
                      >
                        {entry.source}
                      </p>
                    </div>
                    <label className="text-sm">
                      {localeNames[locale]} ·{" "}
                      {edited
                        ? "Draft"
                        : entry.reviewed
                          ? "Reviewed"
                          : entry.translated
                            ? "Available"
                            : "Missing"}
                      <textarea
                        dir={direction(locale)}
                        lang={locale}
                        rows={entry.source.length > 80 ? 5 : 3}
                        maxLength={12000}
                        className="mt-2 block w-full rounded-lg border p-2"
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
                          className="ms-2 underline"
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
      </fieldset>
    </AdminPage>
  );
}
