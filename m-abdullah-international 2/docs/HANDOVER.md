# Technical handover

For whoever deploys or maintains the site. The company's own guide, covering
launch day, daily use and sign-off, is a separate document.

## How it fits together

| Part                           | Where                          | Notes                                                                                        |
| ------------------------------ | ------------------------------ | -------------------------------------------------------------------------------------------- |
| Website and staff dashboard    | Vercel, built from `main`      | Root directory is `m-abdullah-international 2`. Leave the output directory empty.            |
| Database, sign-in and CV files | Supabase                       | The site talks to it only from the server, with the service role key.                        |
| Checks                         | `.github/workflows/checks.yml` | Types, tests and a production build on every pull request and on `main`. It does not deploy. |

Merging to `main` publishes the site. Every pull request gets its own Vercel
preview address, so look there before merging.

## Settings in Vercel

| Name                                    | Needed | What it is                                                                       |
| --------------------------------------- | ------ | -------------------------------------------------------------------------------- |
| `SUPABASE_URL`                          | Yes    | Project URL                                                                      |
| `SUPABASE_ANON_KEY`                     | Yes    | Publishable key, used only to sign staff in                                      |
| `SUPABASE_SERVICE_ROLE_KEY`             | Yes    | Bypasses every database rule. Production only, never in a public variable        |
| `RESEND_API_KEY`, `OFFICE_NOTIFY_EMAIL` | No     | Emails the office when something arrives. Needs `mabdint.com` verified in Resend |
| `CRON_SECRET`                           | No     | Lets only Vercel start the nightly translation                                   |
| `AI_GATEWAY_API_KEY`                    | No     | Automatic translation outside Vercel. On Vercel leave it out                     |

If the first or third is missing, the site shows no jobs or notices and keeps
every form closed.

## Opening online applications

One switch decides it: **Contact details → Applications and enquiries** in the
dashboard, available to somebody with full access. It needs written retention terms.
While it is off, published jobs and notices are visible, but the forms are
closed and ask people to phone. Turning it off again pauses intake and keeps
every record.

## Starter content

`docs/backend/launch-content.sql` loaded 12 jobs, 7 notices and 6 courses so the
whole site can be seen working. **They are invented.** The dashboard tags them
Starter, and the code in `src/server/starter.ts` shows them only on a
`vercel.app` address, and only until online applications open. They never show on
`mabdint.com`.

The invented notices have been replaced. `docs/backend/company-notices.sql` holds
six real ones, taken from the company's Facebook page, Instagram account and
earlier website. They show on every address, including `mabdint.com`.

A starter entry becomes the office's own as soon as someone saves it in the
dashboard, so correct every detail before pressing Save, and delete the rest.
The pay and employers on those jobs are invented too. Employers are descriptions
such as "Hotel group, Doha", never a company name.

The file also filled in WhatsApp and Facebook from the company's earlier website,
map links, a draft of the retention terms and invented opening hours, for the
company to confirm. The hours stay off `mabdint.com` until someone saves the
contact details.

The `vercel.app` address always asks search engines to stay away. The company's
own domain does not.

## Before going live

1. Merge the release and wait for Vercel to finish.
2. In the Supabase SQL editor, run `docs/backend/production-hardening.sql`.
   The first check it prints must be empty and the second must be `false`.
3. In Supabase Auth, switch off public sign-ups.
4. Confirm a super administrator can sign in. The one-time invitation in
   `src/server/first-staff.ts` expired on 16 December 2026, so if it was never
   used, create the account as described below.
5. Connect the domain, as described below.
6. Delete the old test records from Applications and Enquiries. Their email
   address is `demo@example.invalid`.
7. Replace or delete every entry tagged Starter, and confirm the contact details.
   Get written permission from everyone shown in the photographs in
   `src/lib/company-life.ts`, above all Md Raihan Shihab, who is named. The company
   had already published them; the privacy policy promises permission in writing.
8. Open Translations in the dashboard and check that automatic translation is on.
9. Enter the approved retention terms, turn on the switch and run the smoke test.

### Smoke test

On a phone, on the real domain: open a job, apply with a test CV, note the
reference and look it up on the status page. In the dashboard, open the CV, then
delete the application. Confirm the reference is no longer found. Check that
every job on the site is real, in English, Bangla and Arabic.

Roll back if pages return errors, applications do not reach the dashboard, or
staff cannot sign in.

## Domain

Take a full backup of the WordPress site first. In Vercel, add `mabdint.com` and
`www.mabdint.com` and change only the web records it asks for (`A` or `CNAME`).
Leave `MX` and `TXT` records alone or company email may stop. Set the
`vercel.app` address to redirect to `mabdint.com` so search engines see one site.
Old WordPress addresses are redirected in `src/lib/old-site.ts`.

## Our Team

Open **Website → Our Team** in the staff portal. The **Page text** permission
covers both editors. View lets you inspect profiles. Change lets you add, edit,
publish, hide and remove them. Staff and access also links to the directory.
A profile has no sign-in rights. Changing a profile, job title or manager leaves
all staff accounts and permissions alone.

- The **Organization tree** opens first. Select a card to see or edit the
  profile. Search by name, role or department to open the path to a member.
  The circle under a manager folds or opens that branch. Use **Directory**
  to see publication status, check assignments in a list or remove a profile.
- Choose **Add team member** or use the person-plus button beside a manager.
  Enter a name and job title. Only enter work contacts and photos approved for
  public use. Saved photos have public links in the media bucket.
- Md Mahbub Alam is at the top and everybody else reports to him. A new member
  starts below him too. Choose **No manager** only for somebody who should stand
  beside him. Edit **Reports to** at any time to move a person and
  their direct and indirect reports. The editor excludes circular assignments.
- Turn on **Show on Our Team** to publish. Publish managers before their
  reports. Reassign direct reports before deleting a manager. Hidden profiles
  stay off the public page. Check **View Our Team** after saving.

One JSON document in the existing `site_settings` table, keyed by `team`,
stores the directory separately from contact settings. On first edit, the
server copies the existing website profiles into that document. Each save
checks the previous revision and logs the affected profile ID. An empty saved
directory stays empty. Keep the production hardening described above in place
so the publishable key cannot read site settings directly.

## Staff accounts

Everything is done in the dashboard under Staff and access:

- **Add staff** creates the sign-in and shows a temporary password once. Nothing
  is emailed. The person has to choose their own password before anything opens.
- Access belongs to the person, not to a job title. Every section is None, View
  or Change, and candidate CVs have their own switch. The sections are listed in
  `src/lib/access.ts`.
- **Full access** opens everything, including sections added later. Only this
  opens or closes the online forms and sets how long records are kept.
- Somebody without full access who may change staff can only give access they
  have themselves, and cannot touch people who have more.
- **New temporary password** is for somebody who forgot theirs. **Suspend** works
  at once.

Keep two people on full access, so one lost password cannot lock the company
out. If that happens anyway, set a password in Supabase under Authentication,
Users.

A database made before 27 December 2026 needs `docs/backend/staff-access.sql`
once, before this version of the website is published.

## Security

What the site does by itself:

- Every dashboard action checks the person's access on the server. Sign-in allows
  10 tries in 15 minutes from one address and 30 for one account. Signing out
  ends the session on the server too.
- The public forms, status lookup and translation have limits per visitor that
  hold when many requests arrive together (`src/server/rate-limit.ts`).
- Uploads are checked by content, not by name. CVs are private, open through a
  link that lasts five minutes, and every opening is recorded.
- A page runs only its own scripts (`src/lib/content-policy.ts`), cannot be
  framed, and is always served over HTTPS. A new outside service such as
  analytics or a map has to be added to that file or it will not load.
- Public reads come from memory for 30 seconds and Vercel keeps a copy of each
  language page for a minute. A change made by staff can therefore take up to
  two minutes to reach every visitor.
- `docs/backend/production-hardening.sql` closes the database and the file
  storage to everything except the site's own server.

What only the account owner can switch on:

- Vercel, Firewall: turn on Bot Protection, and add one rate limit rule for the
  whole site, for example 300 requests a minute from one address. Under attack,
  switch on Attack Mode there.
- Vercel, Settings, Environment Variables: a long random `CRON_SECRET`, so only
  Vercel can start the nightly translation.
- Supabase, Authentication: switch off public sign-ups and ask for passwords of
  at least 12 characters. On the Pro plan, also refuse leaked passwords.
- Two-step sign-in on the Vercel, Supabase, GitHub, domain and email accounts.
- A private GitHub repository, and a paid Supabase plan for daily backups.

## Daily staff work

- **Today** links to the waiting applications, unanswered enquiries and upcoming
  closing dates that this account can see. The agenda uses Dhaka time. Use its
  date field to look beyond the next seven days.
- **Applications** has Inbox and Pipeline views. Search by name or reference,
  or filter by circular, stage and destination. A phone shows the list and the
  selected application separately. Use Inbox or Pipeline to go back.
- **Job circulars → Pipeline** opens that job's applicants. Open a record, choose
  the stage, check the change and save. Applicants can see their stage on the
  tracking page. Use **Edit contact details** for a correction confirmed by the
  candidate. Saving also checks the record version to avoid lost updates.
- **Schedule a follow-up** records one private staff reminder per application.
  It appears on Today. Remove it after the task, or set the next appointment.
  Staff contact the candidate separately. The reminder is encoded as a final
  line in the existing private notes column by `src/lib/recruitment.ts`. Keep
  this line intact if importing records. Public tracking excludes that column.
- **Enquiries → All** includes handled messages. Reopen a message to return
  it to the unanswered list.
- **Manage website** leads to the editors available to this account. In **Page
  text**, find a paragraph, process step or FAQ by wording. Publishing updates
  English. Check the corresponding translation afterwards. **Contact details**
  updates the public office lines, emails and addresses in the contact settings.
  The first phone number is the hotline. These settings do not change the staff
  login or the recipient of internal notification emails.

## Candidate data

- Only people who were given Applications, Candidate CVs or Enquiries can open
  them. Opening a CV is recorded, and its link lasts five minutes.
- Deleting an application removes the CV first and then the record. If the file
  cannot be removed the record stays, so the deletion can be retried.
- Nothing is deleted on a schedule. Records older than the review period are
  flagged for staff.
- Each submission stores a consent version such as `2026-12-25-84cf8bae`. The
  suffix identifies the retention wording on screen at the time, and the audit
  log keeps that wording. If the privacy notice itself changes, update
  `NOTICE_VERSION` in `src/lib/domain.ts`.

## Recovery

- **A bad release:** in Vercel, promote the previous deployment. This does not
  touch the database.
- **Lost or damaged data:** turn intake off, restore a Supabase backup, then
  check sign-in and one CV before turning it back on. Database backups do not
  contain the CV files themselves, so back up the `cvs` bucket separately.
- **An exposed key:** create a new one in Supabase, update Vercel, redeploy, and
  only then revoke the old one.

Practise one restore in a separate project before relying on it.

## Languages

The language button opens a list of all 195 countries, and 49 territories, with
the languages of each: 119 in all. Visitors find theirs by typing a country or a
language in any script. An address such as `/bn/jobs` always wins, then the language a visitor picked before. Everybody
else gets the main language of the country they are in, whatever their phone is
set to: Hindi in India, Japanese in Japan. The list of countries is in
`src/lib/language.ts`. The browser's language is used only when the country is
unknown. The company's written requirements asked for the phone's language first
and the country as a hint; the developer chose location first in December 2026.

Ten languages are written into the site: English, Bangla, Arabic, Hindi,
Japanese, Italian, Portuguese, Spanish, German and French. The last seven were
translated by computer and are in `src/server/translations`; a test checks that
each has every sentence and the same numbers. Together they cover a language of
141 of the 195 countries. The other languages have the menus and the first
screen. Everything else, including new jobs and notices, is translated automatically the first time somebody needs it and
saved, so each sentence is paid for once. A job at 2 am Dhaka time
(`vercel.json`) fills in the rest. A translation that changes a number, a
currency, a phone number or an address is asked for once more and then thrown
away. A correction saved under Translations always wins. Names, email and postal
addresses stay as they are. A translated job links to its English original.

The words in an uploaded poster, notice attachment or gallery photo are read the
same way, and their translation is laid over the picture line by line in the
picture's own colours. The file itself is never changed: opening the picture
shows the original. PDFs, and pictures too small to read, get the words listed
underneath. Staff should compare the words with the picture before saving,
because a misread salary is worse than none.

**To switch it on,** add a payment card in Vercel under Settings, Billing. That
unlocks Vercel's AI Gateway and its free monthly credit (5 dollars in December
2026). There is no key to manage. The Translations page in the dashboard says
whether it is working and what is missing. `/tasks/translate` answers with the
same reason: `card`, `credit`, `setup` or `busy`. Until then, and whenever the credit
runs out, saved translations still show and the rest appears in the original
language.

Only published website text and pictures are sent for translation, never a form,
a CV or anything about a candidate. Pages in unreviewed languages stay out of
search engines. Have a fluent person read a language before recruiting in it.

## Known limits

- Posters and attachments can be up to 4 MB. Resize larger photos first.
- Uploaded files are checked for type and structure, not scanned for viruses.
- One package warning remains in what the site uses: Zod 3 can use too much memory on very large
  lists. The public forms accept no lists, and the fix is a major upgrade.
- There is no alerting. Errors are in Vercel's logs.

## Local development

```sh
bun install
bun run dev
```

Without Supabase settings the development server runs on example data kept in
memory. Before
publishing, run `bunx tsc --noEmit`, `bun run test` and `VERCEL=1 bun run build`.
