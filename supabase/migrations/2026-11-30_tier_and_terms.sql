-- Batch 2 (founder spec 26 Nov 2026, item 4): launch tier tagging + IP & Terms acceptance.
-- Additive and idempotent. Safe to run more than once.

alter table public.profiles
  add column if not exists tier text not null default 'launch_complimentary',
  add column if not exists accepted_terms_ip boolean not null default false,
  add column if not exists accepted_terms_ip_at timestamptz;

-- Every new signup is tagged launch_complimentary by the database itself (never taken
-- from the browser). Terms acceptance comes from the signup form; the timestamp is
-- the server's clock, not the client's.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
declare
  accepted boolean := coalesce(new.raw_user_meta_data->>'accepted_terms_ip', '') = 'true';
begin
  insert into public.profiles (id, email, full_name, tier, accepted_terms_ip, accepted_terms_ip_at)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data->>'full_name',
    'launch_complimentary',
    accepted,
    case when accepted then now() else null end
  );
  return new;
end; $$;

-- Users may still edit their own name, but not their tier or acceptance record.
revoke update on public.profiles from authenticated, anon;
grant update (full_name) on public.profiles to authenticated;
