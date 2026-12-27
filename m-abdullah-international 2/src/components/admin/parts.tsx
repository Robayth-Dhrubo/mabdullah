import { Eye, Pencil, Plus, Trash2 } from "lucide-react";
import { useState, type ReactNode } from "react";

import { useEditable } from "./access";

/** The moment something arrived, in the office's own time. */
export function When({ at }: { at: string }) {
  return (
    <time dateTime={at} suppressHydrationWarning>
      {new Date(at).toLocaleString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
        timeZone: "Asia/Dhaka",
      })}
    </time>
  );
}

const tones = {
  plain: "bg-secondary text-primary",
  good: "bg-brand/15 text-ink",
  warn: "bg-gold/25 text-ink",
  quiet: "bg-secondary text-muted-foreground",
};

export function Tag({
  tone = "plain",
  children,
}: {
  tone?: keyof typeof tones;
  children: ReactNode;
}) {
  return (
    <span
      className={`inline-block whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

export function NewButton({
  children,
  onClick,
}: {
  children: ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-primary px-5 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
    >
      <Plus aria-hidden className="size-4" /> {children}
    </button>
  );
}

/** One choice out of a few. On a phone the row slides sideways. */
export function Filters<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; label: string; count: number }[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
    >
      {options.map((option) => {
        const on = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={on}
            onClick={() => onChange(option.value)}
            className={`inline-flex h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors ${
              on
                ? "border-primary bg-primary text-primary-foreground"
                : "bg-card text-ink hover:border-primary/40"
            }`}
          >
            {option.label}
            <span
              className={`tabular-nums ${on ? "text-primary-foreground/75" : "text-muted-foreground"}`}
            >
              {option.count}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/** A line in any list of the portal: what it is, its state, and what to do. */
export function Row({
  title,
  detail,
  lead,
  tag,
  children,
}: {
  title: ReactNode;
  detail?: ReactNode;
  lead?: ReactNode;
  tag?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <li className="flex items-center gap-4 py-4 pe-3 ps-5 sm:pe-4 sm:ps-6">
      {lead}
      <div className="min-w-0 flex-1">
        <p className="font-display text-base font-semibold leading-snug text-ink">
          {title}
        </p>
        {detail && (
          <div className="mt-1 text-sm text-muted-foreground">{detail}</div>
        )}
        {tag && <div className="mt-2.5 sm:hidden">{tag}</div>}
      </div>
      {tag && <div className="hidden shrink-0 sm:block">{tag}</div>}
      {children}
    </li>
  );
}

const iconButton =
  "grid size-11 place-items-center rounded-full text-muted-foreground transition-colors disabled:opacity-40";

/**
 * Edit and delete, asked about first and never failing silently. Somebody who
 * may only view gets one button that opens the entry.
 */
export function RowActions({
  name,
  question,
  onEdit,
  onDelete,
  onDeleted,
}: {
  name: string;
  /** What deleting means, in one sentence. */
  question: string;
  onEdit: () => void;
  onDelete: () => Promise<{ ok: boolean; message?: string }>;
  onDeleted: () => void;
}) {
  const editable = useEditable();
  const [busy, setBusy] = useState(false);
  const remove = async () => {
    if (!confirm(question)) return;
    setBusy(true);
    try {
      const result = await onDelete();
      if (result.ok) onDeleted();
      else alert(result.message ?? "That could not be deleted.");
    } catch {
      alert("Could not confirm the deletion. Refresh the page and check.");
    } finally {
      setBusy(false);
    }
  };
  if (!editable)
    return (
      <button
        type="button"
        onClick={onEdit}
        aria-label={`View ${name}`}
        title="View"
        className={
          iconButton + " shrink-0 hover:bg-secondary hover:text-primary"
        }
      >
        <Eye aria-hidden className="size-4" />
      </button>
    );
  return (
    <div className="flex shrink-0 items-center">
      <button
        type="button"
        onClick={onEdit}
        aria-label={`Edit ${name}`}
        title="Edit"
        className={iconButton + " hover:bg-secondary hover:text-primary"}
      >
        <Pencil aria-hidden className="size-4" />
      </button>
      <button
        type="button"
        disabled={busy}
        onClick={() => void remove()}
        aria-label={`Delete ${name}`}
        title="Delete"
        className={
          iconButton + " hover:bg-destructive/10 hover:text-destructive"
        }
      >
        <Trash2 aria-hidden className="size-4" />
      </button>
    </div>
  );
}
