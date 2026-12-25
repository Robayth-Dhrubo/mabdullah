-- M Abdullah International — production hardening
--
-- Run once in the Supabase SQL editor before accepting real applications, and
-- again after any schema change that adds a table. Safe to run more than once.
-- It changes who may reach the tables. It does not change or delete any data.
--
-- Why: the website reads and writes only through its own server, which uses the
-- service role key. Nothing needs direct table access with the publishable key,
-- yet that key is public by design. Left open, it can read columns the site
-- deliberately withholds, such as an employer's name that was not approved for
-- publication or the note behind a story's consent. A signed-in content editor
-- could also read enquiries, which the dashboard does not allow them to see.

begin;

revoke all on all tables    in schema public from anon, authenticated;
revoke all on all sequences in schema public from anon, authenticated;

-- New tables created by this role start closed as well.
alter default privileges in schema public
  revoke all on tables from anon, authenticated;
alter default privileges in schema public
  revoke all on sequences from anon, authenticated;

-- Second layer, matching the dashboard: enquiries hold names and phone numbers.
drop policy if exists enquiries_staff_read on enquiries;
drop policy if exists enquiries_staff_write on enquiries;
create policy enquiries_staff_read on enquiries
  for select using (can_read_candidates());
create policy enquiries_staff_write on enquiries
  for update using (can_read_candidates())
  with check (can_read_candidates());

-- The CV bucket must never be public.
update storage.buckets set public = false where id = 'cvs';

commit;

-- Check. The first query must return no rows; the second must return false.
select grantee, table_name, privilege_type
from information_schema.role_table_grants
where table_schema = 'public' and grantee in ('anon', 'authenticated');

select public as cv_bucket_is_public from storage.buckets where id = 'cvs';
