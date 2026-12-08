/**
 * Tells the office that something arrived.
 *
 * Deliberately minimal: the notification says a submission exists and gives
 * its reference. It never carries the CV or the candidate's details, because
 * email is not a safe place for either.
 */

import { OFFICE_NOTIFY_EMAIL, RESEND_API_KEY } from "./env";

export async function notifyOffice(
  subject: string,
  body: string,
): Promise<void> {
  if (!RESEND_API_KEY || !OFFICE_NOTIFY_EMAIL) return;

  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "M Abdullah International <noreply@mabdint.com>",
        to: OFFICE_NOTIFY_EMAIL,
        subject,
        text: body,
      }),
    });
  } catch {
    // A failed notification must never lose the submission: it is already
    // saved, and the dashboard is the system of record.
  }
}
