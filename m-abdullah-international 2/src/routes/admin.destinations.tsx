import { createFileRoute, useRouter } from "@tanstack/react-router";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";

import {
  Editor,
  type EditorValues,
  type FieldSpec,
} from "@/components/admin/editor";
import { toPayload } from "@/components/admin/to-payload";
import { AdminPage, EmptyState, Panel } from "@/components/admin/shell";
import { Flag } from "@/components/site/flag";
import {
  countryHub,
  destinationRegions,
  mapCountryNames,
} from "@/lib/destination-map";
import { slugify } from "@/lib/utils";
import type { Destination, TradeGroup } from "@/lib/domain";
import {
  adminDeleteDestination,
  adminGetDestinations,
  adminGetTradeGroups,
  adminSaveDestination,
  adminSaveTradeGroup,
} from "@/api/admin";

export const Route = createFileRoute("/admin/destinations")({
  loader: async () => ({
    destinations: await adminGetDestinations(),
    trades: await adminGetTradeGroups(),
  }),
  component: DestinationsAdminPage,
});

const destinationFields: FieldSpec[] = [
  {
    kind: "text",
    name: "name",
    label: "Country name",
    required: true,
    suggestions: mapCountryNames,
    hint: "Choose a country from the list to draw its route from Dhaka automatically. For a custom name, use the two-letter country code as the key.",
  },
  {
    kind: "text",
    name: "slug",
    label: "Key",
    required: true,
    hint: "Lowercase and hyphens, matching what the forms submit. Changing it orphans existing applications.",
  },
  {
    kind: "select",
    name: "region",
    label: "Region",
    required: true,
    options: destinationRegions.map((label) => ({ value: label, label })),
  },
  {
    kind: "lines",
    name: "trades",
    label: "Trades recruited for",
    hint: "One per line. Shown on the destination card.",
  },
  {
    kind: "checkbox",
    name: "active",
    label: "We currently recruit for this destination",
  },
  {
    kind: "checkbox",
    name: "isTarget",
    label: "Planning only",
    hint: "Keeps it out of the active list. Never present an ambition as an opening.",
  },
];

const tradeFields: FieldSpec[] = [
  { kind: "text", name: "name", label: "Trade group", required: true },
  { kind: "text", name: "slug", label: "Key", required: true },
  { kind: "lines", name: "roles", label: "Roles", hint: "One per line." },
];

function DestinationsAdminPage() {
  const { destinations, trades } = Route.useLoaderData();
  const router = useRouter();
  const [editing, setEditing] = useState<Destination | "new" | null>(null);
  const [editingTrade, setEditingTrade] = useState<TradeGroup | "new" | null>(
    null,
  );
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  const done = (result: {
    ok: boolean;
    message?: string;
    fieldErrors?: Record<string, string>;
  }) => {
    if (result.ok) {
      setEditing(null);
      setEditingTrade(null);
      void router.invalidate();
    } else {
      setError(result.message ?? "That could not be saved.");
      setFieldErrors(result.fieldErrors ?? {});
    }
  };

  return (
    <AdminPage
      title="Destinations and trades"
      intro="The countries and trade groups the job circulars and application forms choose from."
      action={
        <button
          type="button"
          onClick={() => setEditing("new")}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 font-semibold text-primary-foreground"
        >
          <Plus className="h-4 w-4" /> New destination
        </button>
      }
    >
      {destinations.length === 0 ? (
        <EmptyState
          title="No destinations"
          body="Run docs/backend/seed.sql to load the countries from the company profile, or add them here one at a time."
        />
      ) : (
        <Panel>
          <ul className="divide-y">
            {destinations.map((destination) => (
              <li
                key={destination.id}
                className="flex flex-wrap items-center justify-between gap-4 px-6 py-4"
              >
                <div className="flex items-center gap-4">
                  <Flag
                    country={destination.name}
                    size={26}
                    className="!ring-border"
                  />
                  <div>
                    <p className="font-display text-base font-semibold text-ink">
                      {destination.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {destination.region} · {destination.trades.length} trades
                    </p>
                    {destination.active &&
                      !destination.isTarget &&
                      !countryHub(destination.name, destination.slug) && (
                        <p className="text-sm text-amber-800">
                          No map location found. Check the country name.
                        </p>
                      )}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {destination.isTarget ? (
                    <span className="rounded-full bg-gold/20 px-3 py-1 text-xs font-semibold text-ink">
                      Planning only
                    </span>
                  ) : destination.active ? (
                    <span className="rounded-full bg-brand/15 px-3 py-1 text-xs font-semibold text-ink">
                      Active
                    </span>
                  ) : (
                    <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-muted-foreground">
                      Paused
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => setEditing(destination)}
                    aria-label={`Edit ${destination.name}`}
                    className="rounded-full p-2 text-muted-foreground hover:bg-secondary"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (
                        !confirm(
                          `Remove ${destination.name}? Circulars already pointing at it keep working, but no new one can choose it.`,
                        )
                      )
                        return;
                      void adminDeleteDestination({
                        data: { id: destination.id },
                      }).then(() => router.invalidate());
                    }}
                    aria-label={`Delete ${destination.name}`}
                    className="rounded-full p-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      )}

      <div className="mt-12 flex items-center justify-between">
        <h2 className="font-display text-xl font-semibold text-ink">
          Trade groups
        </h2>
        <button
          type="button"
          onClick={() => setEditingTrade("new")}
          className="inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-semibold text-ink"
        >
          <Plus className="h-4 w-4" /> New trade group
        </button>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {trades.map((trade) => (
          <article key={trade.id} className="rounded-2xl border bg-card p-6">
            <div className="flex items-start justify-between gap-3">
              <p className="font-display text-base font-semibold text-ink">
                {trade.name}
              </p>
              <button
                type="button"
                onClick={() => setEditingTrade(trade)}
                aria-label={`Edit ${trade.name}`}
                className="rounded-full p-1.5 text-muted-foreground hover:bg-secondary"
              >
                <Pencil className="h-3.5 w-3.5" />
              </button>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              {trade.roles.slice(0, 4).join(", ")}
              {trade.roles.length > 4 ? "…" : ""}
            </p>
          </article>
        ))}
      </div>

      {editing ? (
        <Editor
          title={editing === "new" ? "New destination" : "Edit destination"}
          fields={
            editing !== "new"
              ? destinationFields
              : destinationFields.map((field) =>
                  field.name === "slug"
                    ? {
                        ...field,
                        required: false,
                        hint: "Leave blank to create a key from the country name, or enter a unique lowercase key.",
                      }
                    : field,
                )
          }
          initial={
            editing === "new"
              ? { region: "Gulf", active: true, isTarget: false }
              : {
                  name: editing.name,
                  slug: editing.slug,
                  region: editing.region,
                  trades: editing.trades,
                  active: editing.active,
                  isTarget: editing.isTarget,
                }
          }
          error={error}
          fieldErrors={fieldErrors}
          busy={busy}
          onSubmit={(values: EditorValues) => {
            const name = String(values["name"] ?? "").trim();
            const slug =
              String(values["slug"] ?? "").trim() ||
              (editing === "new" ? slugify(name) : "");
            if (
              values["active"] &&
              !values["isTarget"] &&
              !countryHub(name, slug)
            ) {
              setFieldErrors({
                name: "Choose a recognized country or supply its ISO code as the key to show an active route.",
              });
              setError(null);
              return;
            }
            setBusy(true);
            setError(null);
            void adminSaveDestination({
              data: {
                ...(editing !== "new" ? { id: editing.id } : {}),
                values: {
                  ...toPayload(values, ["trades"]),
                  slug,
                  active: values["active"] === true,
                  isTarget: values["isTarget"] === true,
                },
              },
            })
              .then(done)
              .finally(() => setBusy(false));
          }}
          onClose={() => setEditing(null)}
        />
      ) : null}

      {editingTrade ? (
        <Editor
          title={
            editingTrade === "new" ? "New trade group" : "Edit trade group"
          }
          fields={tradeFields}
          initial={
            editingTrade === "new"
              ? {}
              : {
                  name: editingTrade.name,
                  slug: editingTrade.slug,
                  roles: editingTrade.roles,
                }
          }
          error={error}
          fieldErrors={fieldErrors}
          busy={busy}
          onSubmit={(values: EditorValues) => {
            setBusy(true);
            setError(null);
            void adminSaveTradeGroup({
              data: {
                ...(editingTrade !== "new" ? { id: editingTrade.id } : {}),
                values: toPayload(values, ["roles"]),
              },
            })
              .then(done)
              .finally(() => setBusy(false));
          }}
          onClose={() => setEditingTrade(null)}
        />
      ) : null}
    </AdminPage>
  );
}
