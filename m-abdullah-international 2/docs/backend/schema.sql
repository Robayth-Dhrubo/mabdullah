-- M Abdullah International — database schema
--
-- APPLY THIS THROUGH LOVABLE, NOT BY HAND. AGENTS.md reserves supabase/migrations/
-- for Lovable, so this file is the source text to hand to it (or to paste into the
-- Supabase SQL editor if you are provisioning directly). The application code in
-- src/server expects exactly these names.
--
-- Three rules this schema enforces, because the brief is explicit about them:
--   1. Candidate data is never publicly readable. Not by the anon key, not ever.
--   2. A success story is invisible until a consent record exists for it.
--   3. A closed or draft circular never appears in the public list.

-- ---------------------------------------------------------------- enums

create type job_status as enum ('draft', 'open', 'closing_soon', 'closed');

create type notice_kind as enum (
  'interview', 'recruitment_update', 'deadline', 'training',
  'office', 'candidate_instruction', 'procedure_change'
);

create type application_stage as enum (
  'received', 'under_review', 'shortlisted', 'interview',
  'selected', 'documentation', 'ready_to_travel', 'closed'
);

create type staff_role as enum (
  'super_admin', 'recruitment_officer', 'content_editor', 'translation_reviewer'
);

create type enquiry_kind as enum ('candidate', 'employer');

create type media_category as enum (
  'office', 'management', 'recruitment', 'training_centre',
  'training_session', 'events', 'success'
);

-- ---------------------------------------------------------------- staff

-- One row per authorised member of staff, keyed to a Supabase auth user.
-- Role decides what the admin dashboard shows and what the server functions allow.
create table staff (
  id          uuid primary key references auth.users (id) on delete cascade,
  full_name   text        not null,
  role        staff_role  not null default 'content_editor',
  active      boolean     not null default true,
  created_at  timestamptz not null default now()
);

-- Helper used by every policy below. security definer so a policy can read the
-- staff table without recursing through the staff table's own policies.
create or replace function current_staff_role()
returns staff_role
language sql
stable
security definer
set search_path = public
as $$
  select role from staff where id = auth.uid() and active
$$;

create or replace function is_staff()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from staff where id = auth.uid() and active)
$$;

-- Only these two roles may ever see a candidate's CV or contact details.
create or replace function can_read_candidates()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select current_staff_role() in ('super_admin', 'recruitment_officer')
$$;

-- ---------------------------------------------------------------- reference data

create table countries (
  id            uuid primary key default gen_random_uuid(),
  name          text    not null unique,
  slug          text    not null unique,
  region        text    not null,
  -- A target market is an ambition, not a destination with vacancies. The public
  -- pages must never present one as active. Seychelles is the current example.
  is_target     boolean not null default false,
  active        boolean not null default true,
  trades        text[]  not null default '{}',
  image_path    text,
  display_order integer not null default 0
);

create table job_categories (
  id            uuid primary key default gen_random_uuid(),
  name          text not null unique,
  slug          text not null unique,
  roles         text[] not null default '{}',
  display_order integer not null default 0
);

-- ---------------------------------------------------------------- jobs

create table jobs (
  id                 uuid primary key default gen_random_uuid(),
  slug               text        not null unique,
  title              text        not null,
  country_id         uuid        not null references countries (id) on delete restrict,
  category_id        uuid        not null references job_categories (id) on delete restrict,
  status             job_status  not null default 'draft',
  vacancies          integer     not null default 0 check (vacancies >= 0),
  summary            text        not null default '',
  -- An employer's name is published only where the employer approved it.
  employer_name      text,
  employer_published boolean     not null default false,
  -- Free text, never a number we invented. Null means "ask the office".
  salary_text        text,
  benefits           text[]      not null default '{}',
  qualifications     text[]      not null default '{}',
  experience         text        not null default '',
  age_range          text,
  hours              text        not null default '',
  contract           text        not null default '',
  documents          text[]      not null default '{}',
  interview_details  text        not null default '',
  deadline           date,
  poster_path        text,
  published_at       timestamptz,
  created_by         uuid references staff (id),
  updated_by         uuid references staff (id),
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);

create index jobs_public_idx on jobs (status, published_at desc)
  where status in ('open', 'closing_soon');
create index jobs_country_idx on jobs (country_id);
create index jobs_category_idx on jobs (category_id);

-- ---------------------------------------------------------------- notices

create table notices (
  id              uuid primary key default gen_random_uuid(),
  kind            notice_kind not null,
  title           text        not null,
  body            text        not null,
  country_id      uuid references countries (id) on delete set null,
  job_id          uuid references jobs (id) on delete set null,
  attachment_path text,
  published_at    timestamptz,
  expires_at      timestamptz,
  created_by      uuid references staff (id),
  updated_by      uuid references staff (id),
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create index notices_public_idx on notices (published_at desc);

-- ---------------------------------------------------------------- applications

-- Private candidate data. Nothing in this table is ever exposed to the anon key.
create table applications (
  id               uuid primary key default gen_random_uuid(),
  -- What the candidate quotes on the phone and types into the status page.
  reference        text        not null unique,
  full_name        text        not null,
  phone            text        not null,
  whatsapp         text,
  email            text,
  present_address  text        not null,
  country_id       uuid references countries (id) on delete set null,
  category_id      uuid references job_categories (id) on delete set null,
  job_id           uuid references jobs (id) on delete set null,
  education        text        not null default '',
  experience       text        not null default '',
  languages        text,
  -- Status only. We do not collect the passport document itself.
  passport_status  text        not null default '',
  cv_path          text,
  cv_size          integer,
  cv_mime          text,
  -- Which version of the privacy notice they agreed to, and when.
  consent_version  text        not null,
  consented_at     timestamptz not null default now(),
  stage            application_stage not null default 'received',
  internal_notes   text,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

create index applications_stage_idx on applications (stage, created_at desc);
create index applications_job_idx on applications (job_id);

-- ---------------------------------------------------------------- enquiries

create table enquiries (
  id          uuid primary key default gen_random_uuid(),
  kind        enquiry_kind not null,
  name        text not null,
  email       text,
  phone       text,
  company     text,
  position    text,
  country_id  uuid references countries (id) on delete set null,
  category_id uuid references job_categories (id) on delete set null,
  message     text not null,
  -- Employer requirements carry extra fields; they live here rather than in
  -- a dozen mostly-null columns.
  payload     jsonb not null default '{}'::jsonb,
  handled     boolean not null default false,
  handled_by  uuid references staff (id),
  created_at  timestamptz not null default now()
);

create index enquiries_open_idx on enquiries (handled, created_at desc);

-- ---------------------------------------------------------------- content

create table training_courses (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique,
  title         text not null,
  description   text not null default '',
  skills        text[] not null default '{}',
  eligibility   text,
  duration      text,
  location      text,
  schedule      text,
  next_intake   text,
  -- Published only where the company approved a figure. Null means not approved.
  fees_text     text,
  certificate   text,
  registration  text,
  published     boolean not null default false,
  display_order integer not null default 0,
  updated_by    uuid references staff (id),
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create table success_stories (
  id               uuid primary key default gen_random_uuid(),
  display_name     text not null,
  country_id       uuid references countries (id) on delete set null,
  occupation       text not null default '',
  story            text not null,
  media_path       text,
  -- A story cannot be published without this. The policy below enforces it,
  -- so a mis-click in the dashboard still cannot put someone's face online.
  consent_recorded boolean not null default false,
  consent_note     text,
  published        boolean not null default false,
  display_order    integer not null default 0,
  updated_by       uuid references staff (id),
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now(),
  constraint published_requires_consent
    check (not published or consent_recorded)
);

create table media_assets (
  id          uuid primary key default gen_random_uuid(),
  category    media_category not null,
  file_path   text not null,
  video_url   text,
  alt_text    text not null default '',
  caption     text,
  provenance  text,
  published   boolean not null default false,
  uploaded_by uuid references staff (id),
  created_at  timestamptz not null default now()
);

-- Contact details, opening hours, social links and anything else the office
-- edits without a deploy. One row per key, value shaped by the app.
create table site_settings (
  key        text primary key,
  value      jsonb not null,
  updated_by uuid references staff (id),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------- translations

-- Automatic translations, cached so a page never waits on a translation API,
-- and correctable so a reviewer's wording beats the machine permanently.
-- `corrected` is never overwritten by a re-run.
create table translations (
  locale     text not null,
  source     text not null,
  translated text not null,
  corrected  text,
  updated_at timestamptz not null default now(),
  primary key (locale, source)
);

create index translations_locale_idx on translations (locale);

-- ---------------------------------------------------------------- audit

create table audit_log (
  id         bigserial primary key,
  actor      uuid references staff (id),
  action     text not null,
  entity     text not null,
  entity_id  text,
  detail     jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index audit_recent_idx on audit_log (created_at desc);

-- Spam protection for the public forms, keyed by a hash of the submitter's IP.
create table rate_limits (
  bucket       text not null,
  window_start timestamptz not null,
  hits         integer not null default 1,
  primary key (bucket, window_start)
);

-- ---------------------------------------------------------------- updated_at

create or replace function touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger jobs_touch before update on jobs
  for each row execute function touch_updated_at();
create trigger notices_touch before update on notices
  for each row execute function touch_updated_at();
create trigger applications_touch before update on applications
  for each row execute function touch_updated_at();
create trigger training_courses_touch before update on training_courses
  for each row execute function touch_updated_at();
create trigger success_stories_touch before update on success_stories
  for each row execute function touch_updated_at();

-- ---------------------------------------------------------------- row level security

alter table staff            enable row level security;
alter table countries        enable row level security;
alter table job_categories   enable row level security;
alter table jobs             enable row level security;
alter table notices          enable row level security;
alter table applications     enable row level security;
alter table enquiries        enable row level security;
alter table training_courses enable row level security;
alter table success_stories  enable row level security;
alter table media_assets     enable row level security;
alter table site_settings    enable row level security;
alter table audit_log        enable row level security;
alter table rate_limits      enable row level security;
alter table translations     enable row level security;

-- Public reads. Anything not covered here is invisible to the anon key.

create policy countries_public_read on countries
  for select using (true);

create policy categories_public_read on job_categories
  for select using (true);

-- Draft and closed circulars stay out of the public list. Closed ones are
-- reachable by direct link for the archive, which is why 'closed' is allowed
-- here but filtered in the query, not hidden from it.
create policy jobs_public_read on jobs
  for select using (status <> 'draft' and published_at is not null);

create policy notices_public_read on notices
  for select using (
    published_at is not null
    and published_at <= now()
    and (expires_at is null or expires_at > now())
  );

create policy courses_public_read on training_courses
  for select using (published);

create policy stories_public_read on success_stories
  for select using (published and consent_recorded);

create policy media_public_read on media_assets
  for select using (published);

create policy settings_public_read on site_settings
  for select using (true);

-- Translations are public content: they are the words on the page.
create policy translations_public_read on translations
  for select using (true);

create policy translations_reviewer_write on translations
  for all using (current_staff_role() in ('super_admin', 'translation_reviewer'))
  with check (current_staff_role() in ('super_admin', 'translation_reviewer'));

-- Staff reads. Candidate data is the exception: two roles only.

create policy staff_read_self on staff
  for select using (id = auth.uid() or current_staff_role() = 'super_admin');

create policy staff_manage on staff
  for all using (current_staff_role() = 'super_admin')
  with check (current_staff_role() = 'super_admin');

create policy applications_restricted_read on applications
  for select using (can_read_candidates());

create policy applications_restricted_write on applications
  for update using (can_read_candidates())
  with check (can_read_candidates());

create policy enquiries_staff_read on enquiries
  for select using (is_staff());

create policy enquiries_staff_write on enquiries
  for update using (is_staff()) with check (is_staff());

create policy audit_super_admin_read on audit_log
  for select using (current_staff_role() = 'super_admin');

-- Content editing. Recruitment officers own jobs and notices; content editors
-- own the rest. Super admins own everything.

create policy jobs_staff_write on jobs
  for all using (current_staff_role() in ('super_admin', 'recruitment_officer'))
  with check (current_staff_role() in ('super_admin', 'recruitment_officer'));

create policy notices_staff_write on notices
  for all using (current_staff_role() in ('super_admin', 'recruitment_officer'))
  with check (current_staff_role() in ('super_admin', 'recruitment_officer'));

create policy countries_staff_write on countries
  for all using (current_staff_role() in ('super_admin', 'recruitment_officer'))
  with check (current_staff_role() in ('super_admin', 'recruitment_officer'));

create policy categories_staff_write on job_categories
  for all using (current_staff_role() in ('super_admin', 'recruitment_officer'))
  with check (current_staff_role() in ('super_admin', 'recruitment_officer'));

create policy courses_staff_write on training_courses
  for all using (current_staff_role() in ('super_admin', 'content_editor'))
  with check (current_staff_role() in ('super_admin', 'content_editor'));

create policy stories_staff_write on success_stories
  for all using (current_staff_role() in ('super_admin', 'content_editor'))
  with check (current_staff_role() in ('super_admin', 'content_editor'));

create policy media_staff_write on media_assets
  for all using (current_staff_role() in ('super_admin', 'content_editor'))
  with check (current_staff_role() in ('super_admin', 'content_editor'));

create policy settings_staff_write on site_settings
  for all using (current_staff_role() in ('super_admin', 'content_editor'))
  with check (current_staff_role() in ('super_admin', 'content_editor'));

-- Note on inserts: the public forms do not insert directly. They call a server
-- function that uses the service role key, which bypasses RLS. That is why there
-- is no anon insert policy on applications or enquiries — an anonymous client
-- cannot write to this database at all.

-- ---------------------------------------------------------------- storage

-- Run these after creating the buckets in the Supabase dashboard.
--   cvs         private  — candidate CVs, downloadable only by the two roles above
--   posters     public   — approved job posters
--   media       public   — gallery photographs and video posters
--   attachments public   — notice attachments

insert into storage.buckets (id, name, public)
values
  ('cvs', 'cvs', false),
  ('posters', 'posters', true),
  ('media', 'media', true),
  ('attachments', 'attachments', true)
on conflict (id) do nothing;

create policy cvs_no_public_read on storage.objects
  for select using (bucket_id = 'cvs' and can_read_candidates());

create policy public_buckets_read on storage.objects
  for select using (bucket_id in ('posters', 'media', 'attachments'));

create policy staff_upload on storage.objects
  for insert with check (bucket_id in ('posters', 'media', 'attachments') and is_staff());
