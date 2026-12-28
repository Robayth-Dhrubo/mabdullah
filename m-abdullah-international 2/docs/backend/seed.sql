-- M Abdullah International — reference data
--
-- Run this after schema.sql. The forms submit slugs, so without these rows a
-- submission saves with no destination or trade attached instead of failing
-- loudly. The slugs here are exactly what src/lib/countries.ts and
-- src/lib/services.ts generate.
--
-- Safe to run twice: existing rows are updated, not duplicated.

-- The company's own list, in the order it gave. Keep the order.
insert into countries (name, slug, region, is_target, trades, display_order)
values
  ('Italy', 'italy', 'Schengen countries', false, array['Agriculture', 'Hospitality', 'Logistics']::text[], 0),
  ('Portugal', 'portugal', 'Schengen countries', false, '{}'::text[], 1),
  ('Spain', 'spain', 'Schengen countries', false, '{}'::text[], 2),
  ('Germany', 'germany', 'Schengen countries', false, '{}'::text[], 3),
  ('Finland', 'finland', 'Schengen countries', false, '{}'::text[], 4),
  ('Slovenia', 'slovenia', 'Schengen countries', false, '{}'::text[], 5),
  ('Slovakia', 'slovakia', 'Schengen countries', false, '{}'::text[], 6),
  ('Lithuania', 'lithuania', 'Schengen countries', false, array['Logistics', 'Manufacturing', 'Drivers']::text[], 7),
  ('Ireland', 'ireland', 'Non-Schengen European countries', false, '{}'::text[], 8),
  ('Moldova', 'moldova', 'Non-Schengen European countries', false, '{}'::text[], 9),
  ('Serbia', 'serbia', 'Non-Schengen European countries', false, array['Construction', 'Manufacturing']::text[], 10),
  ('Belarus', 'belarus', 'Non-Schengen European countries', false, '{}'::text[], 11),
  ('North Macedonia', 'north-macedonia', 'Non-Schengen European countries', false, '{}'::text[], 12),
  ('Armenia', 'armenia', 'Caucasus region', false, '{}'::text[], 13),
  ('Georgia', 'georgia', 'Caucasus region', false, '{}'::text[], 14),
  ('Japan', 'japan', 'East Asia', false, '{}'::text[], 15),
  ('South Korea', 'south-korea', 'East Asia', false, '{}'::text[], 16),
  ('Vietnam', 'vietnam', 'Southeast Asia', false, '{}'::text[], 17),
  ('Laos', 'laos', 'Southeast Asia', false, '{}'::text[], 18),
  ('Malaysia', 'malaysia', 'Southeast Asia', false, array['Manufacturing', 'Plantation', 'Construction']::text[], 19),
  ('Indonesia', 'indonesia', 'Southeast Asia', false, '{}'::text[], 20),
  ('Maldives', 'maldives', 'South Asia', false, '{}'::text[], 21),
  ('Saudi Arabia', 'saudi-arabia', 'Middle East', false, array['Construction', 'Drivers', 'Cleaning', 'Hospitality']::text[], 22),
  ('United Arab Emirates', 'united-arab-emirates', 'Middle East', false, array['Construction', 'Drivers', 'Maintenance', 'Hospitality']::text[], 23),
  ('Qatar', 'qatar', 'Middle East', false, array['Hospitality', 'Construction', 'Facility services']::text[], 24),
  ('Kuwait', 'kuwait', 'Middle East', false, array['Machinery operators', 'Construction', 'Cleaning']::text[], 25),
  ('Bahrain', 'bahrain', 'Middle East', false, array['Construction', 'Electricians', 'Plumbers']::text[], 26),
  ('Oman', 'oman', 'Middle East', false, array['Healthcare support', 'Construction', 'Agriculture']::text[], 27),
  ('Algeria', 'algeria', 'Africa', false, '{}'::text[], 28),
  ('Morocco', 'morocco', 'Africa', false, '{}'::text[], 29),
  ('Seychelles', 'seychelles', 'Africa', false, '{}'::text[], 30),
  ('Mauritius', 'mauritius', 'Africa', false, '{}'::text[], 31),
  ('Canada', 'canada', 'North America', false, '{}'::text[], 32),
  ('United States of America', 'united-states-of-america', 'North America', false, '{}'::text[], 33),
  ('Brazil', 'brazil', 'South America', false, '{}'::text[], 34),
  ('Guyana', 'guyana', 'South America', false, '{}'::text[], 35)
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
  ('Transport and cleaning', 'transport-and-cleaning', array['Light and heavy vehicle drivers', 'Truck and bus drivers', 'Delivery and trailer drivers', 'Indoor, outdoor and industrial cleaners', 'Pressure washer technicians', 'Sanitation workers']::text[], 2),
  ('Hospitality', 'hospitality', array['Cooks', 'Pastry chefs', 'Waiters', 'Housekeepers', 'Laundry workers']::text[], 3),
  ('Healthcare support', 'healthcare-support', array['Registered nurses', 'Hospital cleaners', 'Ward boys', 'Lab technicians', 'Patient care assistants']::text[], 4),
  ('Textiles and support roles', 'textiles-and-support-roles', array['Sewing and machine operators', 'Quality controllers', 'Leather technicians', 'Ironing workers', 'Office assistants', 'Security guards', 'Receptionists', 'Data entry operators', 'Tea staff']::text[], 5)
on conflict (slug) do update set
  name          = excluded.name,
  roles         = excluded.roles,
  display_order = excluded.display_order;

-- Seychelles is a target market, not a destination with vacancies. The public
-- pages read is_target and keep it out of the active list; leave it true until
-- the company confirms operations there.
