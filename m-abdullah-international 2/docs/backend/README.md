# Backend

How the database side is built, and how to set up a **new** Supabase project.
The live project already exists: do not run `schema.sql` or `seed.sql` on it
again. For launch, settings and recovery see [the handover](../HANDOVER.md).

Without Supabase credentials the app runs on an in-memory store. In development
it holds example jobs and notices; in production it holds none. Nothing is
saved, and the dashboard says so on every page.

## 1. Create the database

Hand `docs/backend/schema.sql` to Lovable ("apply this schema"), or paste it
into the Supabase SQL editor if you are provisioning directly. It creates the
tables, the enums, the row-level security policies and the four storage
buckets. Then run `docs/backend/production-hardening.sql`, which closes direct
table access for the publishable key. To see a new site with content in it, run
`docs/backend/launch-content.sql` and then `docs/backend/company-notices.sql`. The jobs in the first are invented: see
"Starter content" in the handover. The notices in the second are real.

Three rules are enforced in the database itself, not only in the app:

- Candidate records and CVs are readable by two roles only. There is no anon
  read policy on `applications` at all.
- A success story cannot be published unless a consent record exists. It is a
  check constraint, so a mis-click in the dashboard cannot put someone's face
  online.
- Draft circulars have no publication date and are invisible to the public
  policy.

## 2. Set the secrets

In Vercel (or Lovable Secrets for the Lovable preview), never in the repo:

| Name                        | What it is                                                                |
| --------------------------- | ------------------------------------------------------------------------- |
| `SUPABASE_URL`              | Project URL                                                               |
| `SUPABASE_ANON_KEY`         | Public key, used to verify a signed-in member of staff                    |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only. Bypasses row-level security — never expose it to the browser |
| `OFFICE_NOTIFY_EMAIL`       | Optional. Where "a new application arrived" goes                          |
| `RESEND_API_KEY`            | Optional. Needed only if you want those emails                            |
| `DEV_ADMIN_PASSWORD`        | Local development only. Leave unset everywhere else                       |

With `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` present the app switches to
the real database by itself. There is no other flag to flip.

The notification email deliberately carries no personal details and no CV —
only that a submission arrived and its reference number. Email is not a safe
place for either.

## 3. Seed the reference data

The destinations and trade groups in `src/lib/countries.ts` and
`src/lib/services.ts` need matching rows in `countries` and `job_categories`,
with `slug` set to the slugified name (`united-arab-emirates`,
`machinery-operators`). The forms submit slugs, so a missing row means a
submission saves with no destination attached rather than failing.

## 4. Create the first administrator

1. Create the user in Supabase Auth (Authentication → Users → Add user).
2. Insert a matching row:

```sql
insert into staff (id, full_name, role)
values ('<the auth user id>', 'Full Name', 'super_admin');
```

Add other staff the same way with their own role. Staff and roles in the
dashboard then changes a role or suspends someone; it does not create accounts.

## Roles

| Role                 | Can reach                                                                          |
| -------------------- | ---------------------------------------------------------------------------------- |
| Super administrator  | Everything, including staff accounts and the audit log                             |
| Recruitment officer  | Applications and CVs, job circulars, notices                                       |
| Content editor       | Pages, notices, training, stories, gallery, contact details. **No candidate data** |
| Translation reviewer | Translations only                                                                  |

Permissions live in one place — `rolePermissions` in `src/lib/domain.ts` — and
both the dashboard navigation and every server function read from it. Hiding a
link is not the control; `requireStaff(permission)` at the top of each server
function is.

## How the code is arranged

```
src/lib/domain.ts        types shared by pages, forms and server
src/lib/schemas.ts       Zod schemas, used by the browser form AND the server
src/server/repository.ts the interface between the app and its store
src/server/repository-memory.ts    development store, seeded from sample content
src/server/repository-supabase.ts  the real one
src/server/auth.ts       sign-in, sessions, role guards
src/server/rate-limit.ts spam protection for the public forms
src/api/public.ts        server functions the public pages call
src/api/admin.ts         server functions behind the dashboard
```

Server functions live in `src/api/` rather than `src/server/` because the
framework blocks client files from importing anything under `**/server/**`.
The real server-only code stays in `src/server/` and is reachable only from
inside a handler.

To swap Supabase for something else, implement `Repository` and change the one
line in `src/server/db.ts`. Nothing else should need to move.
