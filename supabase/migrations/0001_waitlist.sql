-- Waitlist capture for the landing page.
-- Requires pgcrypto for gen_random_uuid().
create extension if not exists "pgcrypto";

create table if not exists public.waitlist (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  source text default 'landing',
  created_at timestamptz default now()
);

alter table public.waitlist enable row level security;

-- Anonymous landing-page visitors may insert their own email.
-- No select / update / delete policy, so reads stay locked down.
drop policy if exists "waitlist_anon_insert" on public.waitlist;
create policy "waitlist_anon_insert"
  on public.waitlist
  for insert
  to anon
  with check (true);
