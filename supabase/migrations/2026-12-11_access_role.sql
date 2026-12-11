-- Two access levels (Khurshid's voice notes, 4 Dec 2026).
--   core   = Khurshid, Taiyab, Asif (full platform)
--   member = everyone else (launch subscribers)
-- New signups are always 'member': the column default applies and handle_new_user()
-- does not set it. Users cannot change it themselves (authenticated may only update
-- full_name, per 2026-11-30_tier_and_terms.sql).

alter table public.profiles
  add column if not exists role text not null default 'member'
  check (role in ('core', 'member'));

-- Promote the three core accounts by sign-in email (run separately, by an admin):
-- update public.profiles set role = 'core' where lower(email) in ('...', '...', '...');
