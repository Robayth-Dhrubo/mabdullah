-- M Abdullah International — reference data
--
-- Run this after schema.sql. The forms submit slugs, so without these rows a
-- submission saves with no destination or trade attached instead of failing
-- loudly. The slugs here are exactly what src/lib/countries.ts and
-- src/lib/services.ts generate.
--
-- Safe to run twice: existing rows are updated, not duplicated.

insert into countries (name, slug, region, is_target, trades, display_order)
values
  ('Saudi Arabia', 'saudi-arabia', 'Gulf', false, array['Construction', 'Drivers', 'Cleaning', 'Hospitality']::text[], 0),
  ('United Arab Emirates', 'united-arab-emirates', 'Gulf', false, array['Construction', 'Drivers', 'Maintenance', 'Hospitality']::text[], 1),
  ('Qatar', 'qatar', 'Gulf', false, array['Hospitality', 'Construction', 'Facility services']::text[], 2),
  ('Kuwait', 'kuwait', 'Gulf', false, array['Machinery operators', 'Construction', 'Cleaning']::text[], 3),
  ('Oman', 'oman', 'Gulf', false, array['Healthcare support', 'Construction', 'Agriculture']::text[], 4),
  ('Bahrain', 'bahrain', 'Gulf', false, array['Construction', 'Electricians', 'Plumbers']::text[], 5),
  ('Jordan', 'jordan', 'Middle East', false, array['Manufacturing', 'Garments', 'Agriculture']::text[], 6),
  ('Libya', 'libya', 'North Africa', false, array['Construction', 'Welding', 'Masonry']::text[], 7),
  ('Italy', 'italy', 'Europe', false, array['Agriculture', 'Hospitality', 'Logistics']::text[], 8),
  ('Romania', 'romania', 'Europe', false, array['Construction', 'Manufacturing', 'Welding']::text[], 9),
  ('Serbia', 'serbia', 'Europe', false, array['Construction', 'Manufacturing']::text[], 10),
  ('Lithuania', 'lithuania', 'Europe', false, array['Logistics', 'Manufacturing', 'Drivers']::text[], 11),
  ('Albania', 'albania', 'Europe', false, array['Construction', 'Hospitality']::text[], 12),
  ('Kyrgyzstan', 'kyrgyzstan', 'Central Asia', false, array['Construction', 'Garments']::text[], 13),
  ('Malaysia', 'malaysia', 'Southeast Asia', false, array['Manufacturing', 'Plantation', 'Construction']::text[], 14),
  ('Seychelles', 'seychelles', 'Target market', true, '{}'::text[], 15)
on conflict (slug) do update set
  name          = excluded.name,
  region        = excluded.region,
  is_target     = excluded.is_target,
  trades        = excluded.trades,
  display_order = excluded.display_order;

insert into job_categories (name, slug, roles, display_order)
values
  ('Construction', 'construction', array['Masons', 'Carpenters', 'Electricians', 'Painters', 'Welders', 'Plumbers']::text[], 0),
  ('Machinery operators', 'machinery-operators', array['Excavator operators', 'Bulldozer operators', 'Crane operators', 'Backhoe operators', 'Loader operators']::text[], 1),
  ('Transport and cleaning', 'transport-and-cleaning', array['Light and heavy vehicle drivers', 'Truck and bus drivers', 'Delivery and trailer drivers', 'Indoor', 'outdoor and industrial cleaners']::text[], 2),
  ('Hospitality', 'hospitality', array['Cooks', 'Pastry chefs', 'Waiters', 'Housekeepers', 'Laundry workers']::text[], 3),
  ('Healthcare support', 'healthcare-support', array['Registered nurses', 'Hospital cleaners', 'Ward boys', 'Lab technicians', 'Patient care assistants']::text[], 4),
  ('Textiles and support roles', 'textiles-and-support-roles', array['Sewing and machine operators', 'Quality controllers', 'Leather technicians', 'Ironing workers', 'Office assistants', 'Security guards', 'Receptionists', 'Data entry operators']::text[], 5)
on conflict (slug) do update set
  name          = excluded.name,
  roles         = excluded.roles,
  display_order = excluded.display_order;

-- Seychelles is a target market, not a destination with vacancies. The public
-- pages read is_target and keep it out of the active list; leave it true until
-- the company confirms operations there.
