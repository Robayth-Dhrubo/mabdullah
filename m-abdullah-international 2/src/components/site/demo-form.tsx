import { useFormReady } from "@/lib/use-form-ready";
import { useState } from "react";
import { submitExample, type SubmitResult } from "@/api/public";
import { SiteLink } from "./site-link";
import { useT } from "@/lib/i18n";
export function DemoForm({
  kind,
}: {
  kind: "application" | "candidate" | "employer";
}) {
  const t = useT();
  const ready = useFormReady();
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<SubmitResult>();
  const fields =
    kind === "application"
      ? [
          ["Full name", "Demo Candidate"],
          ["Trade", "Construction"],
          ["Work experience", "Two years"],
          ["Upload your CV", "demo.pdf"],
        ]
      : kind === "candidate"
        ? [
            ["Full name", "Demo Enquiry"],
            ["Message", "Demo only. No reply required."],
          ]
        : [
            ["Company", "Demo Employer"],
            ["Contact", "Demo Coordinator"],
            ["Headcount", "5"],
          ];
  return (
    <div className="space-y-5 pt-3">
      <p className="eyebrow text-primary">{t("Interactive demo")}</p>
      <h2 className="font-display text-2xl font-semibold">
        {t(
          kind === "application"
            ? "Try a sample application"
            : kind === "candidate"
              ? "Try a sample enquiry"
              : "Try a sample request",
        )}
      </h2>
      <p className="text-sm leading-relaxed text-muted-foreground">
        {t(
          "Only fictional details are used. This test saves an example for staff review. No real application or message will be sent.",
        )}
      </p>
      <dl className="divide-y rounded-xl bg-secondary px-5">
        {fields.map(([key, val]) => (
          <div
            className="flex flex-wrap justify-between gap-2 py-4 text-sm"
            key={key}
          >
            <dt className="text-muted-foreground">{t(key!)}</dt>
            <dd className="font-semibold">{t(val!)}</dd>
          </div>
        ))}
      </dl>
      {result?.ok ? (
        <div role="status" className="space-y-3 rounded-xl border p-5">
          <p className="font-semibold text-primary">{t("Demo saved")}</p>
          {result.reference && (
            <>
              <p dir="ltr" className="break-all font-mono">
                {result.reference}
              </p>
              <SiteLink
                to="/status"
                className="inline-block font-semibold underline"
              >
                {t("Check application status")}
              </SiteLink>
            </>
          )}
        </div>
      ) : (
        <>
          <button
            type="button"
            disabled={!ready || busy}
            className="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground disabled:opacity-60"
            onClick={async () => {
              setBusy(true);
              try {
                const response = await submitExample({ data: { kind } });
                if (response.ok && response.reference) {
                  try {
                    sessionStorage.setItem("mai_demo_ref", response.reference);
                  } catch {
                    // The reference stays visible for manual entry when storage is blocked.
                  }
                }
                setResult(response);
              } catch {
                setResult({ ok: false, message: "Please try again later." });
              } finally {
                setBusy(false);
              }
            }}
          >
            {t(busy ? "Sending…" : "Submit demo")}
          </button>
          {result && !result.ok && <p role="alert">{t(result.message)}</p>}
        </>
      )}
    </div>
  );
}
