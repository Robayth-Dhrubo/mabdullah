import { createFileRoute, useRouter } from "@tanstack/react-router";
import { Eye, Pencil, Plus } from "lucide-react";
import { useState } from "react";

import { useAllowed } from "@/components/admin/access";
import {
  Editor,
  type EditorValues,
  type FieldSpec,
} from "@/components/admin/editor";
import { NewButton, Row, RowActions, Tag } from "@/components/admin/parts";
import { toPayload } from "@/components/admin/to-payload";
import { AdminPage, EmptyState, Panel } from "@/components/admin/shell";
import { Flag } from "@/components/site/flag";
import { regionOrder } from "@/lib/countries";
import { countryHub, mapCountryNames } from "@/lib/destination-map";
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
    options: regionOrder.map((label) => ({ value: label, label })),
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
  const editable = useAllowed("destinations", "edit");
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
      area="destinations"
      intro="The countries and trades that job circulars and application forms choose from."
      action={
        <NewButton onClick={() => setEditing("new")}>New destination</NewButton>
      }
    >
      {destinations.length === 0 ? (
        <EmptyState
          title="No destinations"
          body="Add the countries you recruit for, one at a time."
        />
      ) : (
        <Panel>
          <ul className="divide-y">
            {destinations.map((destination) => (
              <Row
                key={destination.id}
                lead={
                  <Flag
                    country={destination.name}
                    size={28}
                    className="shrink-0 !ring-border"
                  />
                }
                title={destination.name}
                detail={
                  <>
                    {destination.region} · {destination.trades.length} trades
                    {destination.active &&
                      !destination.isTarget &&
                      !countryHub(destination.name, destination.slug) && (
                        <span className="block text-amber-800">
                          No map location found. Check the country name.
                        </span>
                      )}
                  </>
                }
                tag={
                  destination.isTarget ? (
                    <Tag tone="warn">Planning only</Tag>
                  ) : destination.active ? (
                    <Tag tone="good">Active</Tag>
                  ) : (
                    <Tag tone="quiet">Paused</Tag>
                  )
                }
              >
                <RowActions
                  name={destination.name}
                  question={`Remove ${destination.name}? Circulars already pointing at it keep working, but no new one can choose it.`}
                  onEdit={() => setEditing(destination)}
                  onDelete={() =>
                    adminDeleteDestination({ data: { id: destination.id } })
                  }
                  onDeleted={() => void router.invalidate()}
                />
              </Row>
            ))}
          </ul>
        </Panel>
      )}

      <div className="mt-12 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-xl font-semibold text-ink">
          Trade groups
        </h2>
        {editable && (
          <button
            type="button"
            onClick={() => setEditingTrade("new")}
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full border bg-card px-4 text-sm font-semibold text-ink hover:border-primary/40"
          >
            <Plus className="h-4 w-4" /> New trade group
          </button>
        )}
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
                aria-label={`${editable ? "Edit" : "View"} ${trade.name}`}
                className="-me-2.5 -mt-2.5 grid size-11 shrink-0 place-items-center rounded-full text-muted-foreground hover:bg-secondary hover:text-primary"
              >
                {editable ? (
                  <Pencil aria-hidden className="size-4" />
                ) : (
                  <Eye aria-hidden className="size-4" />
                )}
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
              ? { region: "Middle East", active: true, isTarget: false }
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
              .catch(() =>
                setError("That could not be saved. Please try again."),
              )
              .finally(() => setBusy(false));
          }}
          onClose={() => {
            setEditing(null);
            setError(null);
            setFieldErrors({});
          }}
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
              .catch(() =>
                setError("That could not be saved. Please try again."),
              )
              .finally(() => setBusy(false));
          }}
          onClose={() => {
            setEditingTrade(null);
            setError(null);
            setFieldErrors({});
          }}
        />
      ) : null}
    </AdminPage>
  );
}
