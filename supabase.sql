-- Supabase schema for new_event
-- Run this in Supabase SQL Editor (project: tifuuepbaxfiksixkijw)

create table if not exists public.inscriptions (
  id bigint generated always as identity primary key,
  nom text not null,
  prenom text not null,
  full_name_norm text not null,
  email text not null,
  phone text not null,
  phone_norm text not null,
  type_participation text not null check (type_participation in ('presentiel', 'enligne', 'lesdeux')),
  niveau text,
  created_at timestamptz not null default now(),
  constraint inscriptions_email_unique unique (email),
  constraint inscriptions_phone_unique unique (phone_norm),
  constraint inscriptions_fullname_unique unique (full_name_norm),
  constraint inscriptions_email_gmail check (lower(email) like '%@gmail.com')
);

-- Enable Row Level Security
alter table public.inscriptions enable row level security;

-- Allow anonymous inserts (public registration form)
drop policy if exists "Allow public insert" on public.inscriptions;
create policy "Allow public insert" on public.inscriptions
  for insert
  to anon
  with check (true);

-- Required privileges for the anon role (fixes "permission denied for table inscriptions")
grant usage on schema public to anon;
grant insert on table public.inscriptions to anon;
grant usage, select on all sequences in schema public to anon;

-- (Optional) do NOT grant select/update/delete to anon.
-- To read registrations, use the service_role key server-side or the Supabase dashboard.
