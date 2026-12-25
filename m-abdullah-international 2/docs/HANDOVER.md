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

If the first or third is missing, the site shows no jobs or notices and keeps
every form closed.

## Opening online applications

One switch decides it: **Contact details → Applications and enquiries** in the
dashboard, available to a super administrator. It needs written retention terms.
While it is off, published jobs and notices are visible, but the forms are
closed and ask people to phone. Turning it off again pauses intake and keeps
every record.

## Starter content

`docs/backend/launch-content.sql` loaded 12 jobs, 7 notices and 6 courses so the
whole site can be seen working. **They are invented.** The dashboard tags them
Starter, and the code in `src/server/starter.ts` shows them only on a
`vercel.app` address, and only until online applications open. They never show on
`mabdint.com`.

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
8. Enter the approved retention terms, turn on the switch and run the smoke test.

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

## Staff accounts

The dashboard changes roles and suspends people. Creating an account or
resetting a password is done in Supabase:

1. Authentication → Users → Add user, with a strong temporary password.
2. In the SQL editor:

```sql
insert into staff (id, full_name, role)
values ('<the auth user id>', 'Full Name', 'recruitment_officer');
```

Roles are `super_admin`, `recruitment_officer`, `content_editor` and
`translation_reviewer`. Keep two super administrators, so one lost password
cannot lock the company out.

## Candidate data

- Only super administrators and recruitment officers can open applications,
  CVs and enquiries. Opening a CV is recorded, and its link lasts five minutes.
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

English, Bangla and Arabic have the fullest coverage. The menu offers 113 options
in all; the rest rely on the visitor's browser to translate, or on wording staff
approve under Translations. An address such as `/bn/jobs` always wins, then the
visitor's saved choice, then their browser, then their country. Pages in
unreviewed languages stay out of search engines. Have a fluent person read a
language before recruiting in it.

## Known limits

- Creating staff and resetting passwords needs Supabase access.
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
