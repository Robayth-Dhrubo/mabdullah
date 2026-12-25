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
    const response = await fetch("https://api.resend.com/emails", {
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
    if (!response.ok)
      console.error("Office notification was refused:", response.status);
  } catch (error) {
    // A failed notification must never lose the submission: it is already
    // saved, and the dashboard is the system of record.
    console.error("Office notification failed:", error);
  }
}
