-- Supabase schema for new_event
-- Run this in Supabase SQL Editor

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
create policy "Allow public insert" on public.inscriptions
  for insert
  to anon
  with check (true);

-- (Optional) do NOT allow public select/update/delete.
-- If you want to read registrations from an admin app, use the service role key server-side.
