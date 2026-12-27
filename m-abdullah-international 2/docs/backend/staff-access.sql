-- M Abdullah International: access for each person instead of fixed roles
--
-- Run once on a database made before 27 December 2026. `schema.sql` already
-- contains all of this for a new one. Safe to run more than once. It adds two
-- columns and replaces the access rules. It deletes no data.
--
-- `permissions` holds entries such as 'jobs:edit' or 'enquiries:view', matching
-- src/lib/access.ts. A `super_admin` has everything and needs no entries.

begin;

-- Everybody who is not an administrator. Used by the website from now on.
alter type staff_role add value if not exists 'staff';

alter table staff add column if not exists job_title text not null default '';
alter table staff add column if not exists permissions text[] not null default '{}';

alter table staff drop constraint if exists staff_permissions_known;
alter table staff add constraint staff_permissions_known check (
  permissions <@ array[
    'applications:view', 'applications:edit', 'cvs:view',
    'enquiries:view', 'enquiries:edit', 'jobs:view', 'jobs:edit',
    'destinations:view', 'destinations:edit', 'notices:view', 'notices:edit',
    'training:view', 'training:edit', 'stories:view', 'stories:edit',
    'media:view', 'media:edit', 'pages:view', 'pages:edit',
    'settings:view', 'settings:edit', 'translations:view', 'translations:edit',
    'staff:view', 'staff:edit', 'audit:view'
  ]
);

-- Anybody still on an old role keeps what that role could open. Saving them in
-- the portal moves them off it, so this never undoes a later choice.
update staff set permissions = case role::text
    when 'recruitment_officer' then array[
      'applications:edit', 'cvs:view', 'enquiries:edit', 'jobs:edit',
      'destinations:edit', 'notices:edit']
    when 'content_editor' then array[
      'notices:edit', 'training:edit', 'stories:edit', 'media:edit',
      'pages:edit', 'settings:edit']
    when 'translation_reviewer' then array['translations:edit']
  end
where permissions = '{}'
  and role::text in ('recruitment_officer', 'content_editor', 'translation_reviewer');

-- The one question every policy asks. It runs with the owner's rights so that
-- a policy can read the staff table without going through its policies.
create or replace function staff_can(area text, change boolean default false)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.staff s
    where s.id = auth.uid()
      and s.active
      and (
        s.role::text = 'super_admin'
        or area || ':edit' = any (s.permissions)
        or (not change and area || ':view' = any (s.permissions))
      )
  )
$$;

drop policy if exists translations_reviewer_write on translations;
create policy translations_reviewer_write on translations
  for all using (staff_can('translations', true))
  with check (staff_can('translations', true));

drop policy if exists applications_restricted_read on applications;
create policy applications_restricted_read on applications
  for select using (staff_can('applications'));
drop policy if exists applications_restricted_write on applications;
create policy applications_restricted_write on applications
  for update using (staff_can('applications', true))
  with check (staff_can('applications', true));

drop policy if exists enquiries_staff_read on enquiries;
create policy enquiries_staff_read on enquiries
  for select using (staff_can('enquiries'));
drop policy if exists enquiries_staff_write on enquiries;
create policy enquiries_staff_write on enquiries
  for update using (staff_can('enquiries', true))
  with check (staff_can('enquiries', true));

drop policy if exists audit_super_admin_read on audit_log;
drop policy if exists audit_staff_read on audit_log;
create policy audit_staff_read on audit_log
  for select using (staff_can('audit'));

drop policy if exists jobs_staff_write on jobs;
create policy jobs_staff_write on jobs
  for all using (staff_can('jobs', true)) with check (staff_can('jobs', true));

drop policy if exists notices_staff_write on notices;
create policy notices_staff_write on notices
  for all using (staff_can('notices', true))
  with check (staff_can('notices', true));

drop policy if exists countries_staff_write on countries;
create policy countries_staff_write on countries
  for all using (staff_can('destinations', true))
  with check (staff_can('destinations', true));

drop policy if exists categories_staff_write on job_categories;
create policy categories_staff_write on job_categories
  for all using (staff_can('destinations', true))
  with check (staff_can('destinations', true));

drop policy if exists courses_staff_write on training_courses;
create policy courses_staff_write on training_courses
  for all using (staff_can('training', true))
  with check (staff_can('training', true));

drop policy if exists stories_staff_write on success_stories;
create policy stories_staff_write on success_stories
  for all using (staff_can('stories', true))
  with check (staff_can('stories', true));

drop policy if exists media_staff_write on media_assets;
create policy media_staff_write on media_assets
  for all using (staff_can('media', true))
  with check (staff_can('media', true));

drop policy if exists settings_staff_write on site_settings;
create policy settings_staff_write on site_settings
  for all using (staff_can('settings', true))
  with check (staff_can('settings', true));

-- Files. After production-hardening.sql these two are gone, and stay gone.
do $$
begin
  if exists (select 1 from pg_policies
             where schemaname = 'storage' and policyname = 'cvs_no_public_read') then
    drop policy cvs_no_public_read on storage.objects;
    create policy cvs_no_public_read on storage.objects
      for select using (bucket_id = 'cvs' and public.staff_can('cvs'));
  end if;
  if exists (select 1 from pg_policies
             where schemaname = 'storage' and policyname = 'staff_upload') then
    drop policy staff_upload on storage.objects;
    create policy staff_upload on storage.objects
      for insert with check (
        (bucket_id = 'posters' and public.staff_can('jobs', true))
        or (bucket_id = 'attachments' and public.staff_can('notices', true))
        or (bucket_id = 'media' and public.staff_can('media', true))
      );
  end if;
end $$;

-- Nothing asks these any more.
drop function if exists can_read_candidates();
drop function if exists is_staff();

commit;
