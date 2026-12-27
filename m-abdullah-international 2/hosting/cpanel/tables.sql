-- M Abdullah International: the database on the company's own hosting.
--
-- For MariaDB 10.5 or newer. `setup.js` runs this. It only creates what is
-- missing, so running it again changes and deletes nothing.
-- The columns must match src/server/local/tables.ts.

create table if not exists accounts (
  id                   char(36)     not null primary key,
  email                varchar(254) not null unique,
  password_hash        varchar(200) not null,
  must_change_password tinyint(1)   not null default 0,
  created_at           datetime(6)  not null default current_timestamp(6)
) engine=InnoDB default charset=utf8mb4 collate=utf8mb4_bin;

create table if not exists sessions (
  id            char(36)    not null primary key,
  account_id    char(36)    not null,
  access_hash   char(64)    not null unique,
  access_until  datetime(6) not null,
  refresh_hash  char(64)    not null unique,
  refresh_until datetime(6) not null,
  previous_hash char(64)    null,
  renewed_at    datetime(6) null,
  created_at    datetime(6) not null default current_timestamp(6),
  key sessions_previous (previous_hash),
  constraint sessions_account foreign key (account_id)
    references accounts (id) on delete cascade
) engine=InnoDB default charset=utf8mb4 collate=utf8mb4_bin;

create table if not exists staff (
  id          char(36)     not null primary key,
  full_name   varchar(200) character set utf8mb4 collate utf8mb4_unicode_ci not null,
  job_title   varchar(200) not null default '',
  role        enum('super_admin', 'staff') not null default 'staff',
  permissions json         not null default '[]',
  active      tinyint(1)   not null default 1,
  created_at  datetime(6)  not null default current_timestamp(6),
  constraint staff_account foreign key (id)
    references accounts (id) on delete cascade
) engine=InnoDB default charset=utf8mb4 collate=utf8mb4_bin;

create table if not exists countries (
  id            char(36)     not null primary key,
  name          varchar(190) not null unique,
  slug          varchar(190) not null unique,
  region        varchar(190) not null,
  is_target     tinyint(1)   not null default 0,
  active        tinyint(1)   not null default 1,
  trades        json         not null default '[]',
  image_path    text         null,
  display_order int          not null default 0
) engine=InnoDB default charset=utf8mb4 collate=utf8mb4_bin;

create table if not exists job_categories (
  id            char(36)     not null primary key,
  name          varchar(190) not null unique,
  slug          varchar(190) not null unique,
  roles         json         not null default '[]',
  display_order int          not null default 0
) engine=InnoDB default charset=utf8mb4 collate=utf8mb4_bin;

create table if not exists jobs (
  id                 char(36)     not null primary key,
  slug               varchar(190) not null unique,
  title              text         not null,
  country_id         char(36)     not null,
  category_id        char(36)     not null,
  status             enum('draft', 'open', 'closing_soon', 'closed') not null default 'draft',
  vacancies          int          not null default 0 check (vacancies >= 0),
  summary            text         not null default '',
  employer_name      text         null,
  employer_published tinyint(1)   not null default 0,
  salary_text        text         null,
  benefits           json         not null default '[]',
  qualifications     json         not null default '[]',
  experience         text         not null default '',
  age_range          text         null,
  hours              text         not null default '',
  contract           text         not null default '',
  documents          json         not null default '[]',
  interview_details  text         not null default '',
  deadline           date         null,
  poster_path        text         null,
  published_at       datetime(6)  null,
  created_by         char(36)     null,
  updated_by         char(36)     null,
  created_at         datetime(6)  not null default current_timestamp(6),
  updated_at         datetime(6)  not null default current_timestamp(6),
  key jobs_public (status, published_at),
  constraint jobs_country foreign key (country_id) references countries (id),
  constraint jobs_category foreign key (category_id) references job_categories (id),
  constraint jobs_created_by foreign key (created_by) references staff (id),
  constraint jobs_updated_by foreign key (updated_by) references staff (id)
) engine=InnoDB default charset=utf8mb4 collate=utf8mb4_bin;

create table if not exists notices (
  id              char(36)    not null primary key,
  kind            enum('interview', 'recruitment_update', 'deadline', 'training',
                       'office', 'candidate_instruction', 'procedure_change') not null,
  title           text        not null,
  body            mediumtext  not null,
  country_id      char(36)    null,
  job_id          char(36)    null,
  attachment_path text        null,
  published_at    datetime(6) null,
  expires_at      datetime(6) null,
  created_by      char(36)    null,
  updated_by      char(36)    null,
  created_at      datetime(6) not null default current_timestamp(6),
  updated_at      datetime(6) not null default current_timestamp(6),
  key notices_public (published_at),
  constraint notices_country foreign key (country_id) references countries (id) on delete set null,
  constraint notices_job foreign key (job_id) references jobs (id) on delete set null,
  constraint notices_created_by foreign key (created_by) references staff (id),
  constraint notices_updated_by foreign key (updated_by) references staff (id)
) engine=InnoDB default charset=utf8mb4 collate=utf8mb4_bin;

-- Private. Only the staff portal reads these two.
create table if not exists applications (
  id              char(36)    not null primary key,
  reference       varchar(60) not null unique,
  full_name       text        not null,
  phone           text        not null,
  whatsapp        text        null,
  email           text        null,
  present_address text        not null,
  country_id      char(36)    null,
  category_id     char(36)    null,
  job_id          char(36)    null,
  education       text        not null default '',
  experience      text        not null default '',
  languages       text        null,
  passport_status text        not null default '',
  cv_path         text        null,
  cv_size         int         null,
  cv_mime         text        null,
  consent_version text        not null,
  consented_at    datetime(6) not null default current_timestamp(6),
  stage           enum('received', 'under_review', 'shortlisted', 'interview',
                       'selected', 'documentation', 'ready_to_travel', 'closed')
                  not null default 'received',
  internal_notes  mediumtext  null,
  created_at      datetime(6) not null default current_timestamp(6),
  updated_at      datetime(6) not null default current_timestamp(6),
  key applications_stage (stage, created_at),
  constraint applications_country foreign key (country_id) references countries (id) on delete set null,
  constraint applications_category foreign key (category_id) references job_categories (id) on delete set null,
  constraint applications_job foreign key (job_id) references jobs (id) on delete set null
) engine=InnoDB default charset=utf8mb4 collate=utf8mb4_bin;

create table if not exists enquiries (
  id          char(36)    not null primary key,
  kind        enum('candidate', 'employer') not null,
  name        text        not null,
  email       text        null,
  phone       text        null,
  company     text        null,
  position    text        null,
  country_id  char(36)    null,
  category_id char(36)    null,
  message     mediumtext  not null,
  payload     json        not null default '{}',
  handled     tinyint(1)  not null default 0,
  handled_by  char(36)    null,
  created_at  datetime(6) not null default current_timestamp(6),
  key enquiries_open (handled, created_at),
  constraint enquiries_country foreign key (country_id) references countries (id) on delete set null,
  constraint enquiries_category foreign key (category_id) references job_categories (id) on delete set null,
  constraint enquiries_handled_by foreign key (handled_by) references staff (id)
) engine=InnoDB default charset=utf8mb4 collate=utf8mb4_bin;

create table if not exists training_courses (
  id            char(36)     not null primary key,
  slug          varchar(190) not null unique,
  title         text         not null,
  description   text         not null default '',
  skills        json         not null default '[]',
  eligibility   text         null,
  duration      text         null,
  location      text         null,
  schedule      text         null,
  next_intake   text         null,
  fees_text     text         null,
  certificate   text         null,
  registration  text         null,
  published     tinyint(1)   not null default 0,
  display_order int          not null default 0,
  updated_by    char(36)     null,
  created_at    datetime(6)  not null default current_timestamp(6),
  updated_at    datetime(6)  not null default current_timestamp(6),
  constraint courses_updated_by foreign key (updated_by) references staff (id)
) engine=InnoDB default charset=utf8mb4 collate=utf8mb4_bin;

create table if not exists success_stories (
  id               char(36)    not null primary key,
  display_name     text        not null,
  country_id       char(36)    null,
  occupation       text        not null default '',
  story            mediumtext  not null,
  media_path       text        null,
  consent_recorded tinyint(1)  not null default 0,
  consent_note     text        null,
  published        tinyint(1)  not null default 0,
  display_order    int         not null default 0,
  updated_by       char(36)    null,
  created_at       datetime(6) not null default current_timestamp(6),
  updated_at       datetime(6) not null default current_timestamp(6),
  constraint stories_country foreign key (country_id) references countries (id) on delete set null,
  constraint stories_updated_by foreign key (updated_by) references staff (id),
  constraint stories_need_consent check (published = 0 or consent_recorded = 1)
) engine=InnoDB default charset=utf8mb4 collate=utf8mb4_bin;

create table if not exists media_assets (
  id          char(36)    not null primary key,
  category    enum('office', 'management', 'recruitment', 'training_centre',
                   'training_session', 'events', 'success') not null,
  file_path   text        not null,
  video_url   text        null,
  alt_text    text        not null default '',
  caption     text        null,
  provenance  text        null,
  published   tinyint(1)  not null default 0,
  uploaded_by char(36)    null,
  created_at  datetime(6) not null default current_timestamp(6),
  constraint media_uploaded_by foreign key (uploaded_by) references staff (id)
) engine=InnoDB default charset=utf8mb4 collate=utf8mb4_bin;

create table if not exists site_settings (
  `key`      varchar(100) not null primary key,
  value      json         not null,
  updated_by char(36)     null,
  updated_at datetime(6)  not null default current_timestamp(6),
  constraint settings_updated_by foreign key (updated_by) references staff (id)
) engine=InnoDB default charset=utf8mb4 collate=utf8mb4_bin;

-- A whole paragraph is too long for a unique index, so its SHA-256 stands in.
create table if not exists translations (
  id          bigint unsigned not null auto_increment primary key,
  locale      varchar(20)  not null,
  source      mediumtext   not null,
  source_hash char(64)     not null,
  translated  mediumtext   not null,
  corrected   mediumtext   null,
  updated_at  datetime(6)  not null default current_timestamp(6),
  unique key translations_once (locale, source_hash)
) engine=InnoDB default charset=utf8mb4 collate=utf8mb4_bin;

create table if not exists audit_log (
  id         bigint unsigned not null auto_increment primary key,
  actor      char(36)     null,
  action     varchar(100) not null,
  entity     varchar(100) not null,
  entity_id  text         null,
  detail     json         not null default '{}',
  created_at datetime(6)  not null default current_timestamp(6),
  key audit_recent (created_at),
  constraint audit_actor foreign key (actor) references staff (id)
) engine=InnoDB default charset=utf8mb4 collate=utf8mb4_bin;

create table if not exists rate_limits (
  bucket       varchar(120) not null,
  window_start datetime(6)  not null,
  hits         int          not null default 1,
  primary key (bucket, window_start)
) engine=InnoDB default charset=utf8mb4 collate=utf8mb4_bin;
