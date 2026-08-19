-- ============================================
-- Jessica's 23rd Birthday - Supabase Schema
-- Run this SQL in your Supabase SQL Editor
-- ============================================

-- Create greetings table
create table public.greetings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  sender_name text not null,
  message text not null,
  favorite_memory text,
  avatar_color text default 'rose'
);

-- Enable RLS
alter table public.greetings enable row level security;

-- Public Policy: Allow anyone (anonymous) to insert/submit a message
create policy "Anyone can submit a greeting"
  on public.greetings
  for insert
  to anon
  with check (true);

-- Explicitly grant insert permission to anon role
grant insert on public.greetings to anon;

-- Deny public reading (Only server action with Service Role Key will read)
create policy "No public direct reads"
  on public.greetings
  for select
  using (false);
