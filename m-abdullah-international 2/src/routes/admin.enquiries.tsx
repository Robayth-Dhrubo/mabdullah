import { createFileRoute, useRouter } from "@tanstack/react-router";
import { Check, Mail, Phone, Trash2 } from "lucide-react";
import { useState } from "react";

import { useAllowed } from "@/components/admin/access";
import { Filters, Tag, When } from "@/components/admin/parts";
import { AdminPage, EmptyState, Panel } from "@/components/admin/shell";
import { dueForReview } from "@/lib/publication";
import { useSiteSettings } from "@/lib/use-settings";
import {
  adminDeleteEnquiry,
  adminGetEnquiries,
  adminSetEnquiryHandled,
} from "@/api/admin";

export const Route = createFileRoute("/admin/enquiries")({
  loader: () => adminGetEnquiries({ data: {} }),
  component: EnquiriesAdminPage,
});

const extraLabels: Record<string, string> = {
  headcount: "Headcount",
  timeline: "Needed by",
  roles: "Roles and skills",
  terms: "Salary and terms",
};

const contact =
  "inline-flex h-11 max-w-full items-center gap-2 rounded-full border bg-card px-4 text-sm font-semibold text-ink transition-colors hover:border-primary/40 hover:text-primary";

function EnquiriesAdminPage() {
  const enquiries = Route.useLoaderData();
  const router = useRouter();
  const [filter, setFilter] = useState<"open" | "all">("open");
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const { retentionDays } = useSiteSettings();
  const editable = useAllowed("enquiries", "edit");

  const handled = (id: string, next: boolean) => {
    setMessage(null);
    setBusy(id);
    void adminSetEnquiryHandled({ data: { id, handled: next } })
      .then((result) => {
        if (result.ok) void router.invalidate();
        else setMessage(result.message);
      })
      .catch(() => setMessage("That could not be saved. Please try again."))
      .finally(() => setBusy(null));
  };

  const remove = (id: string, name: string) => {
    if (!confirm(`Delete the enquiry from ${name}? This cannot be undone.`))
      return;
    setMessage(null);
    void adminDeleteEnquiry({ data: { id } })
      .then((result) => {
        if (result.ok) void router.invalidate();
        else setMessage(result.message);
      })
      .catch(() =>
        setMessage("Could not confirm the deletion. Refresh and check."),
      );
  };

  const shown = enquiries.filter(
    (enquiry) =>
      (filter === "all" || !enquiry.handled) &&
      [
        enquiry.name,
        enquiry.company,
        enquiry.message,
        enquiry.phone,
        enquiry.email,
        enquiry.country,
        enquiry.category,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );

  return (
    <AdminPage
      title="Enquiries"
      area="enquiries"
      intro="Contact messages and employer requirements. Mark each one as handled after you reply."
    >
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Name, company or message"
        aria-label="Search enquiries"
        className="mb-4 h-11 w-full max-w-lg rounded-lg border bg-card px-3 md:text-sm"
      />
      <Filters
        label="Show enquiries"
        value={filter}
        onChange={setFilter}
        options={[
          {
            value: "open",
            label: "Needs a reply",
            count: enquiries.filter((enquiry) => !enquiry.handled).length,
          },
          { value: "all", label: "All", count: enquiries.length },
        ]}
      />

      {message ? (
        <p role="alert" className="mt-4 text-sm text-destructive">
          {message}
        </p>
      ) : null}

      <div className="mt-6">
        {shown.length === 0 ? (
          <EmptyState
            title={
              query
                ? "No matching enquiries"
                : filter === "open"
                  ? "Nothing waiting"
                  : "No enquiries yet"
            }
            body="Contact messages and employer requirements arrive here."
          />
        ) : (
          <Panel>
            <ul className="divide-y">
              {shown.map((enquiry) => (
                <li key={enquiry.id} className="px-5 py-5 sm:px-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <Tag>
                      {enquiry.kind === "employer" ? "Employer" : "Candidate"}
                    </Tag>
                    {enquiry.handled && <Tag tone="quiet">Handled</Tag>}
                    {dueForReview(enquiry.receivedAt, retentionDays) && (
                      <Tag tone="warn">
                        Review period passed. Keep or delete
                      </Tag>
                    )}
                    <span className="text-xs text-muted-foreground sm:ms-auto">
                      <When at={enquiry.receivedAt} />
                    </span>
                  </div>
                  <p className="mt-3 font-display text-lg font-semibold leading-snug text-ink">
                    {enquiry.company || enquiry.name}
                  </p>
                  {enquiry.company && (
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {enquiry.name}
                    </p>
                  )}

                  {enquiry.message ? (
                    <p className="mt-3 max-w-2xl whitespace-pre-line text-sm leading-relaxed text-ink">
                      {enquiry.message}
                    </p>
                  ) : null}

                  {Object.keys(enquiry.extra).length > 0 ? (
                    <dl className="mt-4 grid gap-x-6 gap-y-4 rounded-2xl bg-surface p-5 sm:grid-cols-2">
                      {Object.entries(enquiry.extra).map(([key, value]) => (
                        <div key={key}>
                          <dt className="text-xs text-muted-foreground">
                            {extraLabels[key] ?? key}
                          </dt>
                          <dd className="mt-0.5 whitespace-pre-line break-words text-sm text-ink">
                            {value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    {enquiry.phone ? (
                      <a
                        href={`tel:${enquiry.phone.replace(/[^+\d]/g, "")}`}
                        className={contact}
                      >
                        <Phone aria-hidden className="size-4 shrink-0" />
                        <span className="truncate">{enquiry.phone}</span>
                      </a>
                    ) : null}
                    {enquiry.email ? (
                      <a href={`mailto:${enquiry.email}`} className={contact}>
                        <Mail aria-hidden className="size-4 shrink-0" />
                        <span className="truncate">{enquiry.email}</span>
                      </a>
                    ) : null}
                    {editable && (
                      <span className="flex items-center gap-2 sm:ms-auto">
                        <button
                          type="button"
                          disabled={busy === enquiry.id}
                          onClick={() => handled(enquiry.id, !enquiry.handled)}
                          className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                        >
                          {enquiry.handled ? (
                            "Reopen"
                          ) : (
                            <>
                              <Check aria-hidden className="size-4" /> Mark
                              handled
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => remove(enquiry.id, enquiry.name)}
                          aria-label={`Delete the enquiry from ${enquiry.name}`}
                          title="Delete"
                          className="grid size-11 place-items-center rounded-full text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                        >
                          <Trash2 aria-hidden className="size-4" />
                        </button>
                      </span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
        )}
      </div>
    </AdminPage>
  );
}
