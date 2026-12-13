import { createFileRoute, useRouter } from "@tanstack/react-router";
import { Check, Mail, Phone } from "lucide-react";
import { useState } from "react";

import { AdminPage, EmptyState, Panel } from "@/components/admin/shell";
import { adminGetEnquiries, adminSetEnquiryHandled } from "@/api/admin";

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

function EnquiriesAdminPage() {
  const enquiries = Route.useLoaderData();
  const router = useRouter();
  const [filter, setFilter] = useState<"open" | "all">("open");

  const shown = enquiries.filter(
    (enquiry) => filter === "all" || !enquiry.handled,
  );

  return (
    <AdminPage
      title="Enquiries"
      intro="Messages from the contact form and requirements from employers. Mark one as handled once somebody has replied."
    >
      <div className="flex gap-2">
        {(["open", "all"] as const).map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setFilter(option)}
            aria-pressed={filter === option}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
              filter === option
                ? "border-primary bg-primary text-primary-foreground"
                : "bg-card text-ink hover:border-primary/40"
            }`}
          >
            {option === "open" ? "Needs a reply" : "All"}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {shown.length === 0 ? (
          <EmptyState
            title={filter === "open" ? "Nothing waiting" : "No enquiries yet"}
            body="Messages sent through the contact page and employer requirement forms arrive here."
          />
        ) : (
          <Panel>
            <ul className="divide-y">
              {shown.map((enquiry) => (
                <li key={enquiry.id} className="px-6 py-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">
                          {enquiry.kind === "employer"
                            ? "Employer"
                            : "Candidate"}
                        </span>
                        {enquiry.handled ? (
                          <span className="text-xs text-muted-foreground">
                            Handled
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-2 font-display text-base font-semibold text-ink">
                        {enquiry.name}{" "}
                        {Date.now() - Date.parse(enquiry.receivedAt) >=
                          86400000 && (
                          <span className="text-amber-800 text-xs">
                            {" "}
                            · Over 24 hours — review retention
                          </span>
                        )}
                        {enquiry.company ? ` — ${enquiry.company}` : ""}
                      </p>
                      <div className="mt-1 flex flex-wrap gap-4 text-sm text-muted-foreground">
                        {enquiry.phone ? (
                          <a
                            href={`tel:${enquiry.phone.replace(/[^+\d]/g, "")}`}
                            className="inline-flex items-center gap-1.5 hover:text-primary"
                          >
                            <Phone className="h-3.5 w-3.5" /> {enquiry.phone}
                          </a>
                        ) : null}
                        {enquiry.email ? (
                          <a
                            href={`mailto:${enquiry.email}`}
                            className="inline-flex items-center gap-1.5 hover:text-primary"
                          >
                            <Mail className="h-3.5 w-3.5" /> {enquiry.email}
                          </a>
                        ) : null}
                      </div>
                    </div>
                    {!enquiry.handled ? (
                      <button
                        type="button"
                        onClick={() => {
                          void adminSetEnquiryHandled({
                            data: { id: enquiry.id, handled: true },
                          }).then(() => router.invalidate());
                        }}
                        className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold text-ink"
                      >
                        <Check className="h-4 w-4" /> Mark handled
                      </button>
                    ) : null}
                  </div>

                  {enquiry.message ? (
                    <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                      {enquiry.message}
                    </p>
                  ) : null}

                  {Object.keys(enquiry.extra).length > 0 ? (
                    <dl className="mt-4 grid gap-3 sm:grid-cols-2">
                      {Object.entries(enquiry.extra).map(([key, value]) => (
                        <div
                          key={key}
                          className="rounded-xl bg-secondary/60 px-4 py-3"
                        >
                          <dt className="text-xs uppercase tracking-wide text-muted-foreground">
                            {extraLabels[key] ?? key}
                          </dt>
                          <dd className="mt-1 whitespace-pre-line text-sm text-ink">
                            {value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}
                </li>
              ))}
            </ul>
          </Panel>
        )}
      </div>
    </AdminPage>
  );
}
