-- M Abdullah International: the first real notices
--
-- Taken from what the company itself published on Facebook
-- (mabdullahinternationalbd), Instagram (mabdullahinternational2205) and its
-- previous website, with the day it was published there. They replace the
-- invented notices from launch-content.sql, which are expired, not deleted.
--
-- Run after launch-content.sql. Safe to run twice.

begin;

update notices set expires_at = now()
where created_by is null and updated_by is null and expires_at is null
  and created_at < timestamptz '2026-12-26 00:00:00+00';

insert into notices (kind, title, body, published_at, expires_at)
select v.kind::notice_kind, v.title, v.body, v.published::timestamptz, v.expires::timestamptz
from (values
  ('interview', 'Factory jobs in Vietnam: interviews again soon',
   E'We will soon hold new interviews for manufacturing factory workers in Vietnam.\n\nWho can apply: men aged 21 to 35 with basic English, ready to work hard.\n\nCome to our Purana Paltan office for the details and to apply.',
   '2026-12-25 09:46+06', '2027-02-28 23:59+06'),
  ('candidate_instruction', 'Go abroad only through a licensed agency',
   E'Before you travel for work, make sure the agency has a government licence. Going the legal way protects you and your family.\n\nOur licence is RL No. 2205. Ask any agency for its number and check it before you pay.',
   '2026-12-21 10:50+06', null),
  ('recruitment_update', 'Now recruiting garment and factory workers for Vietnam',
   E'We are recruiting sewing machine operators, factory workers and production staff for Vietnam.\n\nTen more workers received their government clearance for Vietnam under our licence on 8 December 2026.',
   '2026-12-08 20:41+06', '2027-02-28 23:59+06'),
  ('candidate_instruction', 'Papers to bring when you apply',
   E'Bring your passport, your CV, recent photographs and your medical report if you have one. We tell you at the office if the job needs anything else.',
   '2026-04-15 17:00+06', null),
  ('candidate_instruction', 'Beware of fake Malaysia job adverts',
   E'Do not trust social media posts that offer recruitment to Malaysia. Fraudsters use fake offer letters to take passports and money.\n\nDo not hand over your passport or pay anyone. Report the page, and call our office if you are not sure.',
   '2026-10-22 09:27+06', null),
  ('procedure_change', 'Do not buy a ticket before your clearance',
   E'BMET asks workers and agencies not to buy an air ticket or fix a flight date before the emigration clearance is issued.\n\nBMET takes no responsibility for money lost on a ticket bought earlier.',
   '2026-09-25 13:47+06', null)
) as v (kind, title, body, published, expires)
where not exists (select 1 from notices n where n.title = v.title);

commit;
