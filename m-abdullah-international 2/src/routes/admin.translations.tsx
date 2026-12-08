import { createFileRoute, useRouter } from "@tanstack/react-router";
import { Languages, RefreshCw } from "lucide-react";
import { useMemo, useState } from "react";

import { AdminPage, EmptyState, Panel } from "@/components/admin/shell";
import { Input } from "@/components/ui/input";
import { localeNames } from "@/lib/i18n";
import {
  getTranslationStatus,
  runTranslation,
  saveCorrection,
} from "@/api/i18n";

export const Route = createFileRoute("/admin/translations")({
  loader: () => getTranslationStatus({ data: { locale: "bn" } }),
  component: TranslationsAdminPage,
});

function TranslationsAdminPage() {
  const status = Route.useLoaderData();
  const router = useRouter();
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [filter, setFilter] = useState("");

  const shown = useMemo(() => {
    const needle = filter.trim().toLowerCase();
    if (!needle) return status.entries.slice(0, 200);
    return status.entries
      .filter(
        (entry) =>
          entry.source.toLowerCase().includes(needle) ||
          entry.translated.toLowerCase().includes(needle),
      )
      .slice(0, 200);
  }, [status.entries, filter]);

  const pending = Math.max(status.total - status.translated, 0);

  return (
    <AdminPage
      title="Translations"
      intro="The Bangla site is translated automatically and corrected here. A correction is never overwritten by a later run — your wording wins."
      action={
        <button
          type="button"
          disabled={busy}
          onClick={() => {
            setBusy(true);
            setMessage(null);
            void runTranslation({ data: { locale: "bn" } })
              .then((result) => {
                setMessage(result.message);
                if (result.ok) void router.invalidate();
              })
              .finally(() => setBusy(false));
          }}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 font-semibold text-primary-foreground disabled:opacity-60"
        >
          <RefreshCw className={`h-4 w-4 ${busy ? "animate-spin" : ""}`} />
          {busy ? "Translating…" : "Translate what's missing"}
        </button>
      }
    >
      <div className="grid gap-4 sm:grid-cols-3">
        <Tile label="Phrases on the site" value={status.total} />
        <Tile label="Translated" value={status.translated} />
        <Tile label="Corrected by a reviewer" value={status.reviewed} />
      </div>

      {!status.serviceConfigured ? (
        <div className="mt-6 rounded-2xl border border-gold/40 bg-gold/10 p-6 text-sm leading-relaxed text-ink">
          <strong className="font-semibold">
            No translation service is configured.
          </strong>{" "}
          Set <code>TRANSLATE_API_KEY</code> to a Google Cloud Translation key
          and the button above will fill the Bangla dictionary. Until then the
          Bangla pages show English, which is honest but not much use to a
          candidate who needs Bangla.
        </div>
      ) : pending > 0 ? (
        <div className="mt-6 rounded-2xl border bg-card p-6 text-sm leading-relaxed text-muted-foreground">
          {pending} {pending === 1 ? "phrase has" : "phrases have"} no Bangla
          yet. Anything missing falls back to English on the page rather than
          showing a blank.
        </div>
      ) : null}

      {message ? (
        <p className="mt-4 text-sm font-medium text-primary">{message}</p>
      ) : null}

      <div className="mt-8">
        <Input
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          placeholder="Search the phrases"
          aria-label="Search translations"
        />
      </div>

      <div className="mt-6">
        {shown.length === 0 ? (
          <EmptyState
            title={filter ? "Nothing matches" : "Nothing translated yet"}
            body={
              filter
                ? "Try a shorter search."
                : "Run the translation above and the phrases appear here for review."
            }
          />
        ) : (
          <Panel>
            <ul className="divide-y">
              {shown.map((entry) => (
                <Row key={entry.source} entry={entry} />
              ))}
            </ul>
          </Panel>
        )}
      </div>

      <p className="mt-6 flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
        <Languages className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={1.5} />
        Salary figures, dates, phone numbers, email addresses and the licence
        number are never sent to the translator. They appear in Bangla pages
        exactly as they do in English, because a mistranslated licence number is
        worse than an untranslated one.
      </p>
    </AdminPage>
  );
}

function Tile({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border bg-card p-6">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-2 font-display text-3xl font-semibold text-ink">
        {value}
      </p>
    </div>
  );
}

function Row({
  entry,
}: {
  entry: { source: string; translated: string; reviewed: boolean };
}) {
  const [value, setValue] = useState(entry.translated);
  const [saved, setSaved] = useState(false);
  const dirty = value !== entry.translated;

  return (
    <li className="grid gap-4 px-6 py-5 lg:grid-cols-2">
      <div>
        <p className="text-xs uppercase tracking-wide text-muted-foreground">
          English
        </p>
        <p className="mt-1 text-sm text-ink">{entry.source}</p>
      </div>
      <div>
        <p className="text-xs uppercase tracking-wide text-muted-foreground">
          {localeNames.bn}
          {entry.reviewed ? " · corrected" : ""}
        </p>
        <div className="mt-1 flex gap-2">
          <Input
            value={value}
            onChange={(event) => {
              setValue(event.target.value);
              setSaved(false);
            }}
            className="font-bangla"
            aria-label={`Bangla for ${entry.source}`}
          />
          {dirty ? (
            <button
              type="button"
              onClick={() => {
                void saveCorrection({
                  data: {
                    locale: "bn",
                    source: entry.source,
                    corrected: value,
                  },
                }).then(() => setSaved(true));
              }}
              className="shrink-0 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground"
            >
              Save
            </button>
          ) : null}
        </div>
        {saved ? <p className="mt-1 text-xs text-primary">Saved.</p> : null}
      </div>
    </li>
  );
}
