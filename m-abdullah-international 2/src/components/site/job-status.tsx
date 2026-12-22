import { useT as useTranslate } from "@/lib/i18n";
import type { JobStatus } from "@/lib/jobs";
import { statusLabel } from "@/lib/jobs";

const tone: Record<JobStatus, string> = {
  // A draft is never rendered publicly; the dashboard list still needs a chip.
  draft: "bg-muted text-muted-foreground",
  open: "bg-brand/15 text-ink",
  "closing-soon": "bg-gold/20 text-ink",
  closed: "bg-muted text-muted-foreground",
};

const dot: Record<JobStatus, string> = {
  draft: "bg-muted-foreground/40",
  open: "bg-brand",
  "closing-soon": "bg-gold",
  closed: "bg-muted-foreground/60",
};

/** Open / Closing soon / Closed, shown the same way everywhere. */
export function JobStatusBadge({
  status,
  sample = false,
}: {
  status: JobStatus;
  sample?: boolean;
}) {
  const tr = useTranslate();
  if (sample)
    return (
      <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-ink">
        {tr("Sample")}
        {status === "closed" ? " · " + tr(statusLabel[status]) : ""}
      </span>
    );
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${tone[status]}`}
    >
      <span className={`h-2 w-2 rounded-full ${dot[status]}`} />
      {tr(statusLabel[status])}
    </span>
  );
}
