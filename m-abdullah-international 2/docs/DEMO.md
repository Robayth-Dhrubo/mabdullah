# M Abdullah International · Client review and handover

## Give the reviewer the public link

Share [the public website](https://mabdullah-m-abdullah-international.vercel.app/). The demonstration works without an account. Keep administrator invitations, passwords and dashboard access private.

1. Open the home page on a phone. Switch between English, [বাংলা](https://mabdullah-m-abdullah-international.vercel.app/bn) and [العربية](https://mabdullah-m-abdullah-international.vercel.app/ar). Check the Arabic navigation reads right to left.
2. Open a sample job and select **Try the application demo**. The website supplies a fictional candidate and a sample PDF. No personal information is needed.
3. Select **Submit demo**, note the reference and open **Check application status**. The reference should appear in the same tab. If browser storage is blocked, enter it manually. Select **Check status** and look for **Received**.
4. Try the sample enquiry on **Contact** and the sample request for five workers on **Request manpower**. These save examples for staff to review. They do not send an email.
5. Review the notices, countries, training, gallery, privacy notice and office details. Send corrections with the page address and selected language. Example jobs and notices are fictional. Do not travel or make a payment based on them.

## Walk through the staff dashboard

The first administrator opens the private invitation, uses the invited address and sets a unique password of at least 12 characters. Then open [Staff sign-in](https://mabdullah-m-abdullah-international.vercel.app/admin/login). The invitation expires and only works before the first staff account is created. If account creation needs recovery, the authorized Supabase owner should check Auth and the matching staff record before attempting to create another account.

| Who | Task | Check |
| --- | --- | --- |
| Recruitment officer | Open Applications and select Demo Candidate. Download the sample CV, update the stage and add an internal note. | Look up the same reference publicly. Only the stage and public job information should appear. The private download link expires in five minutes. |
| Recruitment officer | Open Enquiries. Review the example candidate and employer entries. | The employer request lists five workers. Marking an item handled keeps the record. |
| Recruitment officer | Confirm the destination and trade. Create a job as a draft, verify dates, terms and any HTTPS attachment, then publish an approved circular or close it. | The closing date includes the whole day in Dhaka. The public demo always uses the example job and notice catalogue. |
| Content editor | Edit page text and prepare a dated notice. Review training, gallery captions, contact links and stories. | Published page edits can appear during the demo. Only publish assets with permission. Record consent for testimonials. |
| Translation reviewer | Choose a language in Translations, filter missing phrases, draft locally, review and publish. | Recheck the corresponding public page, especially dates, pay, licence details and privacy wording. Revised copy can fall back to the source until translated. |
| Super administrator | Check Staff and roles, Audit history and Contact details. | Limit access to the staff who need it. Verify other roles cannot open candidate files. Sign out and check that a dashboard link returns to sign-in. |

The Supabase owner provisions additional staff in Auth and links their user ID to the staff table. The super administrator can then change roles and suspend access. Do not share one sign-in across the team.

## Before accepting real applications

- Keep public forms in demo mode until the company signs off. Review office contacts, opening hours, WhatsApp, maps, licence details, jobs, notices, images, translations, consent and the retention wording. Leave unconfirmed items unpublished.
- Confirm the staff sign-in, private sample download and role restrictions on the deployed site. Test live-mode forms with fictional fixtures in an isolated environment. Check file validation, status lookup, receipt and the staff workflow.
- Agree who checks the dashboard and removes data. A 24-hour reminder flags records for staff review. There is no scheduled deletion. If retention terms change, align the privacy text, reminder and consent version before collection.
- The owner removes the examples manually when ready. In Supabase, filter applications and enquiries by the exact address `demo@example.invalid`. Confirm each fictional name and reference. Use each application's `cv_path` to locate its matching file in the private `cvs` bucket. Remove only the confirmed sample objects and rows. Never clear a whole table or bucket. Recheck after switching modes in case a new example arrived during review. The built-in sample job and notice catalogue switches off automatically.
- In **Contact details → Applications and enquiries**, enter the approved retention terms, enable public forms and save. This changes the public website immediately. Check all three languages in a fresh browser and verify the approved catalogue. To pause real intake, uncheck the option and save. This restores the sample catalogue and demo forms and leaves existing records intact.

## Hosting and recovery

This guide covers the Vercel deployment. Older backend setup notes describe the initial schema. Do not re-run the seed or schema on an existing project.

- **GitHub and Vercel.** The production branch is `main`. The app directory is `m-abdullah-international 2`. Run `npm test`, `npx tsc --noEmit` and `VERCEL=1 npm run build` from that directory before publishing. Verify the Vercel build and the public URL after every release.
- **Production configuration.** The server reads `SUPABASE_URL`, `SUPABASE_ANON_KEY` and `SUPABASE_SERVICE_ROLE_KEY`. Keep the privileged key in the production environment only. Replace exposed secrets, verify the replacement works and revoke the affected keys. Never place credentials in a public variable, GitHub or an invitation to the client.
- **Optional services.** Office alerts require `RESEND_API_KEY`, `OFFICE_NOTIFY_EMAIL` and a verified sender. Verify delivery separately. Staff should monitor the dashboard directly. Public translation runs in supported browsers. There is no billable translation request in this release.
- **Ownership.** Confirm company owners, recovery contacts and billing dates for GitHub, Vercel, Supabase, any domain and any enabled email or translation service. Record who will handle availability, access revocation and retention requests.
- **Recovery.** Confirm database backups and a separate protected backup of storage objects under the company's retention rules. Rehearse restoration in an isolated project, checking staff access, private storage permissions and file references. If a code release fails, restore the last verified Vercel deployment and check the public pages and sign-in. A code rollback leaves database and storage changes in place. For data loss, pause intake and have the authorized database owner reconcile the restored data and files before reopening.

## Worldwide language acceptance

Visitors can use all public pages without an account. An explicit language URL wins, followed by the visitor’s saved selection. On an unprefixed link the site then uses the highest-ranked supported browser language regardless of country. Only when there is no match does it use Vercel’s country hint. The fallback table covers all 249 ISO 3166-1 codes plus XK. Unknown locations still use browser preferences, then English. These settings have no effect on advertised recruitment destinations.

| Try | Expected result |
| --- | --- |
| Without a saved choice or supported browser preference, open a job or application link in Bangladesh, Saudi Arabia, Japan, France or Brazil | The address starts with /bn, /ar, /ja, /fr or /pt. The same circular, query and fragment remain available. |
| Visit from any country with Bangla first and English second in the browser | An unprefixed /jobs link opens /bn/jobs, even outside Bangladesh. A /fr/jobs link opens in French. |
| Visit from Canada with French first, then explicitly choose English | French opens first. A new unprefixed visit in the same browser stays in English. A direct /ar/jobs link still opens in Arabic. |
| Open /dv/jobs, /ur/jobs and /ja/contact on a phone | Direction, headings and selectors follow the chosen language. Inspect long labels, links and input fields. |
| Test a public course or job revision in an isolated environment | New text replaces the previous version. A device with an installed language pair translates missing phrases on display. A browser that requires a language pack offers a download. An unsupported browser keeps the original text visible. |
| Review a draft in the staff dashboard | Check source text, job titles, dates, fees, pay, contacts, numbers, consent wording and licence. Publishing a reviewed page of up to 20 entries stores it for other devices. A modified source requires a new review. |
| Close a sample circular or mark a destination as planning only in an isolated environment | No open vacancy is advertised from a separate home list. Unpublished destinations are absent from routes and directory listings. |

The menu lists 113 language and script options. Every option has a local homepage heading, main navigation, demo label, sample job heading and application tracking link before any browser download. English, Bangla and Arabic have the broadest coverage. Other languages can display original text until a device translates it or staff publish a reviewed translation. Country names use the available locale data. Have a fluent reviewer check each priority language, including the initial labels, before recruiting in that language. Unreviewed language paths stay out of the sitemap. Published originals, form values and staff access are independent of the display language.

The browser's built-in Translator handles public text locally when available. It may require a user-initiated language-pack download. A successful phrase is reused within the tab for the same language and source. Staff-approved corrections in Supabase take priority across devices. Staff can draft in their own supported browser, edit and approve. Use the original files for poster artwork, scanned documents and video, with separate localized assets if supplied.

There is no translation API subscription, extra translation setup fee or per-character charge in this implementation. Hosting and review effort remain separate. Reliable coverage on unsupported devices requires approved dictionaries or an independent translation service. The proposed provider for a later server workflow is Google Cloud Translation Basic with a public-content-only queue, revision keys, retries, an enforced budget and designated reviewers. Billing is off. Confirm the current [provider pricing](https://cloud.google.com/translate/pricing) and get explicit approval before implementation. No secret belongs in the repository.
